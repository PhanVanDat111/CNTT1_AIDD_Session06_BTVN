import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import {api, DateField, formatDate} from './shared.jsx';
import './styles.css';

const pages = {book: 'Đặt phòng', rooms: 'Phòng họp', mine: 'Lịch của tôi'};
const currentPage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'book';

function Rooms({rooms, date, setDate, selectRoom}) {
  return <>
    <DateField value={date} onChange={event => setDate(event.target.value)} />
    <div className="cards">
      {rooms.map(room => <article key={room.id}>
        <h2>{room.name}</h2>
        <p>Sức chứa: {room.capacity} người</p>
        {room.busy.length ? room.busy.map(slot =>
          <p key={slot.start_time}>{slot.start_time}–{slot.end_time} đã đặt</p>
        ) : <p>Còn trống cả ngày</p>}
        <button onClick={() => selectRoom(room.id)}>Đặt phòng này</button>
      </article>)}
    </div>
  </>;
}

function MyBookings({bookings, setBookings}) {
  const [message, setMessage] = useState('');
  async function cancel(booking) {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch “${booking.title}” ngày ${formatDate(booking.date)} không?`)) return;
    try {
      await api(`/api/bookings/${booking.id}/cancel`, {method: 'POST'});
      setBookings(list => list.map(item => item.id === booking.id ? {...item, status: 'cancelled'} : item));
      setMessage('Đã hủy lịch thành công.');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return <>
    {message && <p role="status">{message}</p>}
    {!bookings.length && <p>Bạn chưa có lịch đặt phòng.</p>}
    <div className="cards">
      {bookings.map(booking => <article key={booking.id}>
        <h2>{booking.title}</h2>
        <p>{booking.room}</p>
        <p>{formatDate(booking.date)} · {booking.start_time}–{booking.end_time}</p>
        {booking.status === 'booked' ? <>
          <span className="badge booked">Đã đặt</span>
          <button className="cancel" onClick={() => cancel(booking)}>Hủy lịch</button>
        </> : <span className="badge">Đã hủy</span>}
      </article>)}
    </div>
  </>;
}

function Page({page, date, setDate, roomId, selectRoom}) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const path = page === 'mine' ? '/api/bookings' : page === 'rooms' ? '/api/rooms?date=' + date : '/api/rooms';

  useEffect(() => {
    let active = true;
    api(path).then(data => { if (active) setItems(data); })
      .catch(error => { if (active) setError(error.message); });
    return () => { active = false; };
  }, [path]);

  if (error) return <p role="alert">{error}</p>;
  if (!items) return <p>Đang tải…</p>;
  if (page === 'mine') return <MyBookings bookings={items} setBookings={setItems} />;
  if (page === 'rooms') return <Rooms rooms={items} date={date} setDate={setDate} selectRoom={selectRoom} />;
  return <BookingForm rooms={items} roomId={roomId ?? '1'} date={roomId ? date : '2026-12-16'} />;
}

function App() {
  const [page, setPage] = useState(currentPage);
  const [date, setDate] = useState('2026-12-14');
  const [roomId, setRoomId] = useState(null);

  useEffect(() => {
    const navigate = () => setPage(currentPage());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  function selectRoom(id) {
    setRoomId(String(id));
    location.hash = 'book';
  }

  return <>
    <header><div className="bar">
      <strong>Đặt phòng họp</strong>
      <nav>{Object.entries(pages).map(([id, title]) =>
        <a key={id} href={'#' + id} aria-current={page === id ? 'page' : undefined}>{title}</a>
      )}</nav>
    </div></header>
    <main>
      <h1>{pages[page]}</h1>
      <Page key={page + date} {...{page, date, setDate, roomId, selectRoom}} />
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
