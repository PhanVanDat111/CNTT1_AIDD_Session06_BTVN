import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const rooms = db.prepare('SELECT * FROM rooms').all();
    const date = url.searchParams.get('date');
    if (date) {
      const busy = db.prepare(`SELECT room_id, start_time, end_time FROM bookings
        WHERE date = ? AND status = 'booked' ORDER BY start_time`).all(date);
      for (const room of rooms) room.busy = busy.filter(slot => slot.room_id === room.id);
    }
    return send(response, 200, rooms);
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const bookings = db.prepare(`SELECT b.*, r.name AS room FROM bookings b JOIN rooms r ON r.id = b.room_id
      WHERE b.owner = 'Nam' ORDER BY b.date, b.start_time, b.id`).all();
    return send(response, 200, bookings);
  }
  const cancel = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (request.method === 'POST' && cancel) {
    const result = db.prepare(`UPDATE bookings SET status = 'cancelled'
      WHERE id = ? AND owner = 'Nam' AND status = 'booked'`).run(cancel[1]);
    if (!result.changes) return send(response, 404, {error: 'Không tìm thấy lịch có thể hủy'});
    return send(response, 200, {ok: true});
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    request.setEncoding('utf8');
    for await (const chunk of request) raw += chunk;
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const {roomId, title, date, startTime, endTime} = data ?? {};
    if (typeof title !== 'string' || !title.trim()) {
      return send(response, 400, {error: 'Vui lòng nhập nội dung cuộc họp.'});
    }
    const validTime = value => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
    if (!['number', 'string'].includes(typeof roomId) || !db.prepare('SELECT id FROM rooms WHERE id = ?').get(roomId)
        || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date))
        || new Date(date).toISOString().slice(0, 10) !== date
        || !validTime(startTime) || !validTime(endTime) || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE status = 'booked' AND room_id = ? AND date = ? AND start_time < ? AND end_time > ?")
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, 'Nam', title.trim(), date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
