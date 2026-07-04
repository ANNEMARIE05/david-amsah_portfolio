import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Simulate contact message handling (e.g. databases, email alerts)
    console.log('Nouveau message de contact reçu :', data);
    
    return NextResponse.json({ success: true, message: 'Message reçu' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
