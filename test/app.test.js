
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

// Test 1: Kiểm tra API trang chủ
test('GET / trả về thông tin máy chủ', async () => {
  const res = await request(app).get('/');
  assert.strictEqual(res.status, 200);
  assert.ok(res.body.message);
});

// Test 2: Không có token phải bị từ chối
test('GET /notes không có token bị từ chối', async () => {
  const res = await request(app).get('/notes');
  assert.strictEqual(res.status, 401);
});

// Test 3: Đăng nhập với dữ liệu sai kiểu
test('Đăng nhập với dữ liệu sai kiểu bị từ chối', async () => {
  const res = await request(app)
    .post('/auth/login')
    .send({
      email: { $gt: '' },
      password: 'x'
    });

  assert.strictEqual(res.status, 401);
});

// Test 4: Kiểm tra HTTP Security Headers
test('Phản hồi có header bảo mật của helmet', async () => {
  const res = await request(app).get('/');
  assert.ok(res.headers['x-content-type-options']);
});
