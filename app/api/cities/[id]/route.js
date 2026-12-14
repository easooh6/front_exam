import { NextResponse } from 'next/server';
import { errorResponse, handleRouteError } from '@/src/lib/apiResponse';
import { getCityDetails } from '@/src/lib/citiesService';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const city = await getCityDetails(params.id);
    if (!city) return errorResponse('City not found', 404);
    return NextResponse.json(city);
  } catch (e) {
    return handleRouteError(e);
  }
}
