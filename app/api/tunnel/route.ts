import { NextRequest, NextResponse } from 'next/server';
import { tunnelmole } from 'tunnelmole';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Extract port from URL, e.g., http://localhost:3000 -> 3000
    const urlObj = new URL(url);
    const port = parseInt(urlObj.port || (urlObj.protocol === 'https:' ? '443' : '80'));

    if (isNaN(port)) {
      return NextResponse.json({ error: 'Invalid port' }, { status: 400 });
    }

    // Create tunnelmole tunnel
    const tunnelUrl = await tunnelmole({ port });

    return NextResponse.json({ tunnelUrl });
  } catch (error) {
    console.error('Error creating tunnel:', error);
    return NextResponse.json({ error: 'Failed to create tunnel' }, { status: 500 });
  }
}
