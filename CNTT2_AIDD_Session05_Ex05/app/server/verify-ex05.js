import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';

const base = 'http://localhost:5191';
const results = [];
async function check(name, path, options, expected) {
  const response = await fetch(base + path, options);
  const body = await response.json();
  assert.equal(response.status, expected, name);
  results.push({name, method: options?.method || 'GET', path, status: response.status, body});
  return body;
}
const rooms = await check('Nguồn phòng thật', '/api/rooms', undefined, 200);
assert.deepEqual(rooms.map(({id, name, capacity}) => ({id, name, capacity})), [
  {id: 1, name: 'Phòng Sen', capacity: 6},
  {id: 2, name: 'Phòng Trúc', capacity: 10},
  {id: 3, name: 'Phòng Mai', capacity: 20},
]);
const booking = {roomId: '4', owner: 'Nam', title: 'EX05 invalid', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};
const post = (body) => ({method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
await check('Phòng mockup ID 4 bị chặn', '/api/bookings', post(booking), 400);
await check('API còn sống sau ID sai', '/api/rooms', undefined, 200);
await check('JSON lỗi trả 400', '/api/bookings', {method: 'POST', body: '{'}, 400);
await check('Giờ kết thúc không hợp lệ', '/api/bookings', post({...booking, roomId: '1', endTime: '08:00'}), 400);
const bookings = await check('Đọc lại các lịch đặt từ UI', '/api/bookings?owner=Nam', undefined, 200);
for (const [id, title] of [[1, 'EX05 UI Sen'], [2, 'EX05 UI Truc'], [3, 'EX05 UI Mai']]) {
  const saved = bookings.find((item) => item.title === title && item.roomId === id);
  assert.ok(saved, `Thiếu lịch UI đúng phòng ${id}`);
  assert.equal(saved.roomName, rooms.find((room) => room.id === id).name);
}
await check('Trùng lịch Mai trả 409', '/api/bookings', post({...booking, roomId: '3'}), 409);
await check('API tiếp tục hoạt động', '/api/rooms', undefined, 200);
const report = {date: '2026-12-11', timezone: 'Asia/Bangkok', result: 'PASS', checks: results};
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
