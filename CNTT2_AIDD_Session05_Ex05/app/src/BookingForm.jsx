import {useEffect, useState} from 'react';
import useRooms from './useRooms.js';

const empty = {roomId: '', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId}) {
  const {rooms, loading, error, reload} = useRooms();
  const [form, setForm] = useState({...empty});
  const [message, setMessage] = useState('');
  const [submitError, setSubmitError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (loading || error) return;
    const selected = initialRoomId == null ? rooms[0] : rooms.find((room) => String(room.id) === String(initialRoomId));
    setForm((current) => ({...current, roomId: selected ? String(selected.id) : ''}));
  }, [rooms, loading, error, initialRoomId]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm((current) => ({...current, [name]: event.target.value}))});
  const validRoom = rooms.some((room) => String(room.id) === form.roomId);

  const submit = async (event) => {
    event.preventDefault();
    if (submitting || loading || error || !validRoom) return;
    setSubmitting(true);
    setMessage('');
    setSubmitError(false);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : 'Không thể đặt phòng. Vui lòng thử lại.');
      setMessage('Đã đặt phòng');
    } catch (err) {
      setSubmitError(true);
      setMessage(err instanceof TypeError || err instanceof SyntaxError ? 'Không thể gửi đặt phòng. Vui lòng kiểm tra kết nối và thử lại.' : err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} aria-busy={loading || submitting}>
      {loading && <p className="status-text" role="status">Đang tải phòng họp…</p>}
      {error && <div role="alert"><p className="error-text">{error}</p><button type="button" className="btn-secondary" onClick={reload}>Thử lại</button></div>}
      {!loading && !error && rooms.length === 0 && <p role="status">Chưa có phòng họp để đặt.</p>}
      {!loading && !error && rooms.length > 0 && initialRoomId != null && !rooms.some((room) => String(room.id) === String(initialRoomId)) && <p className="error-text" role="alert">Phòng đã chọn không còn tồn tại. Vui lòng chọn phòng khác.</p>}
      <label>Phòng <select {...field('roomId')} disabled={loading || !!error || rooms.length === 0 || submitting} required><option value="" disabled>Chọn phòng</option>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} disabled={submitting} /></label>
      <label>Ngày <input type="date" {...field('date')} disabled={submitting} /></label>
      <label>Từ <input type="time" {...field('startTime')} disabled={submitting} /></label>
      <label>Đến <input type="time" {...field('endTime')} disabled={submitting} /></label>
      <button disabled={loading || !!error || !validRoom || submitting}>{submitting ? 'Đang đặt phòng…' : 'Đặt phòng'}</button>
      {message && <p className={submitError ? 'error-text' : 'status-text'} role={submitError ? 'alert' : 'status'}>{message}</p>}
    </form>
  );
}
