import {useEffect, useState} from 'react';

export default function useRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setRooms([]);

    async function load() {
      try {
        const response = await fetch('/api/rooms', {signal: controller.signal});
        if (!response.ok) throw new Error('rooms');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('rooms');
        if (!controller.signal.aborted) setRooms(data);
      } catch {
        if (!controller.signal.aborted) setError('Không thể tải danh sách phòng họp. Vui lòng thử lại.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  return {rooms, loading, error, reload: () => setAttempt((value) => value + 1)};
}
