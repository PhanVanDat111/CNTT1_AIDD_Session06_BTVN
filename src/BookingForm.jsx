import {useState} from 'react';
import {api, DateField} from './shared.jsx';

export default function BookingForm({rooms, roomId, date}) {
  const [form, setForm] = useState({roomId, title: '', date, startTime: '09:00', endTime: '10:00'});
  const [message, setMessage] = useState('');

  const field = (name) => ({value: form[name], onChange: (event) => {
    setMessage('');
    setForm({...form, [name]: event.target.value});
  }});

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
      setMessage('Đã đặt phòng');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <DateField {...field('date')} />
      <label className="time">Từ <input type="time" {...field('startTime')} /></label>
      <label className="time">Đến <input type="time" {...field('endTime')} /></label>
      <button>Đặt phòng</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
