const FORECAST_DAYS = 5;
const SECONDS_PER_DAY = 86_400;
const LOCAL_NOON_SECONDS = 12 * 60 * 60;

function secondsFromNoon(localSeconds) {
  return Math.abs((localSeconds % SECONDS_PER_DAY) - LOCAL_NOON_SECONDS);
}

export function pickDailyPoints(points, timezoneOffset) {
  const closestByDay = new Map();

  points.forEach((point) => {
    const localSeconds = point.dt + timezoneOffset;
    const day = Math.floor(localSeconds / SECONDS_PER_DAY);
    const distance = secondsFromNoon(localSeconds);
    const closest = closestByDay.get(day);
    if (closest && closest.distance <= distance) return;
    closestByDay.set(day, { point, distance });
  });

  return [...closestByDay.values()]
    .slice(0, FORECAST_DAYS)
    .map(({ point }) => point);
}
