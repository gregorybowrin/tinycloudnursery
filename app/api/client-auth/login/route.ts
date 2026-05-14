import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // Get credentials from environment variables
    const validUsername = process.env.CLIENT_USERNAME || 'client';
    const validPassword = process.env.CLIENT_PASSWORD || 'preview123';

    // Check credentials
    if (username === validUsername && password === validPassword) {
      // Create a session token (simple version)
      const sessionToken = Buffer.from(`${username}:${Date.now()}`).toString('base64');

      // Create response with cookie
      const response = NextResponse.json({ success: true });
      
      // Set HTTP-only cookie in the response
      response.cookies.set('client_session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/'
      });

      return response;
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
