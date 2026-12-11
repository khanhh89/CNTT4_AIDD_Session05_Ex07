import {useEffect, useState} from 'react';
import {formatDate} from './dateFormat.js';

/** Read-only reception view showing non-cancelled bookings for a selected room. */
export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch('/api/rooms').then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      }),
      fetch('/api/bookings').then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData);
        if (roomsData.length > 0) {
          setSelectedRoomId(String(roomsData[0].id));
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  const selectedRoom = rooms.find((room) => String(room.id) === selectedRoomId) || rooms[0];
  const roomBookings = bookings
    .filter((booking) => String(booking.roomId) === String(selectedRoom.id))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section aria-label="Lịch theo phòng">
      <div className="room-selector">
        <label htmlFor="room-schedule-select">
          Chọn phòng họp
          <select
            id="room-schedule-select"
            value={String(selectedRoom.id)}
            onChange={(event) => setSelectedRoomId(event.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} ({room.capacity} người)
              </option>
            ))}
          </select>
        </label>
      </div>

      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>{selectedRoom.name} hiện chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
