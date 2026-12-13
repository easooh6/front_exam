import { NextResponse } from 'next/server';
import { z } from 'zod';
import { errorResponse, handleRouteError } from '@/src/lib/apiResponse';
import { getWeatherByCity, getWeatherByCoords } from '@/src/lib/weatherService';

export const dynamic = 'force-dynamic';

const CoordsSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180),
});

const CitySchema = z.object({
  city: z.string().trim().min(2).max(100),
  country: z
    .string()
    .trim()
    .length(2, 'Country code must be exactly 2 letters')
    .regex(/^[A-Za-z]+$/, 'Only Latin letters allowed')
    .toUpperCase(),
});

export async function GET(request) {
  const q = Object.fromEntries(request.nextUrl.searchParams);

  try {
    if (q.lat && q.lon) {
      const parsed = CoordsSchema.safeParse(q);
      if (!parsed.success) return errorResponse('Invalid coordinates', 400);
      return NextResponse.json(
        await getWeatherByCoords(parsed.data.lat, parsed.data.lon)
      );
    }

    if (q.city && q.country) {
      const parsed = CitySchema.safeParse(q);
      if (!parsed.success) return errorResponse('Invalid city/country', 400);
      return NextResponse.json(
        await getWeatherByCity(parsed.data.city, parsed.data.country)
      );
    }

    return errorResponse('Pass lat & lon or city & country', 400);
  } catch (e) {
    return handleRouteError(e);
  }
}
