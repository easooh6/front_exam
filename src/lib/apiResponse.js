import { NextResponse } from 'next/server';
import { WeatherApiError } from './openWeather';

export function errorResponse(message, status) {
  return NextResponse.json({ message }, { status });
}

export function handleRouteError(e) {
  console.error(e);
  if (e instanceof WeatherApiError) return errorResponse(e.message, e.status);
  return errorResponse('Internal server error', 500);
}
