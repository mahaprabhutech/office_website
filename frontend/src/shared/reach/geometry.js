// Matches the equirectangular extent of public/art/world-land.svg.
export const origin = { lat: 20.27, lng: 86.55, region: 'Odisha', country_name: 'India' };
export const project = ({ lat, lng }) => [
  ((Number(lng) + 180) / 360) * 100,
  ((86 - Number(lat)) / 146) * 100,
];
export function fromPoint(x, y) {
  return {
    lng: +(Math.min(1, Math.max(0, x)) * 360 - 180).toFixed(3),
    lat: +(86 - Math.min(1, Math.max(0, y)) * 146).toFixed(3),
  };
}
export const place = (point) => [point.region, point.country_name].filter(Boolean).join(', ');
export const summary = (points) => ({
  countries: new Set(points.map((p) => p.country)).size,
  people:
    points.length && points.every((p) => Number(p.users) > 0)
      ? points.reduce((n, p) => n + Number(p.users), 0)
      : null,
});
export const countText = (count) =>
  Number(count).toLocaleString('en-IN') + (Number(count) === 1 ? ' user' : ' users');
