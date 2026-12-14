import { NextResponse } from 'next/server';
import { handleRouteError } from '@/src/lib/apiResponse';
import { getCitiesWithWeather } from '@/src/lib/citiesService';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(await getCitiesWithWeather());
  } catch (e) {
    return handleRouteError(e);
  }
}
