import test from 'node:test';
import assert from 'node:assert/strict';
import { origin, project, fromPoint, summary, countText } from '../src/shared/reach/geometry.js';

test('map projection matches the editor at the corners and the company location', () => {
  for (const point of [origin, { lat: -60, lng: 180 }, { lat: 86, lng: -180 }, { lat: 0, lng: 0 }]) {
    const [x, y] = project(point);
    assert.deepEqual(fromPoint(x / 100, y / 100), { lat: point.lat, lng: point.lng });
  }
  assert.deepEqual(fromPoint(-1, 1.1), { lng: -180, lat: -60 });
});

test('multiple regions count as one country and an incomplete count never becomes a total', () => {
  const points = [
    { country: 'IND', users: 33 },
    { country: 'IND', users: 1000 },
    { country: 'GBR', users: 1 },
  ];
  assert.deepEqual(summary([]), { countries: 0, people: null });
  assert.deepEqual(summary(points), { countries: 2, people: 1034 });
  assert.deepEqual(summary([...points, { country: 'CAN', users: null }]), {
    countries: 3,
    people: null,
  });
  assert.equal(countText(1), '1 user');
  assert.equal(countText(1034), '1,034 users');
});
