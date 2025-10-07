import { NextResponse } from 'next/server';
import { getGoogleSheetsData } from '@/lib/google-sheets';

export async function GET() {
  try {
    const programs = await getGoogleSheetsData();
    return NextResponse.json(programs, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    });
  } catch (error) {
    console.error('Error fetching programs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch programs data' },
      { status: 500 }
    );
  }
}
