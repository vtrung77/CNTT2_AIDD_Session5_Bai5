import useRooms from './useRooms.js';

export default function Rooms({onBookRoom}) {
  const {rooms, loading, error, reload} = useRooms();

  return (
    <section aria-label="Danh sách phòng họp" aria-busy={loading}>
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      {loading && <p className="status-text" role="status">Đang tải phòng họp…</p>}
      {error && <div role="alert"><p className="error-text">{error}</p><button type="button" className="btn-secondary" onClick={reload}>Thử lại</button></div>}
      {!loading && !error && rooms.length === 0 && <p className="empty-state" role="status">Chưa có phòng họp.</p>}
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
