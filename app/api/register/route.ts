import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, city } = body;

    // Validate required fields
    if (!name || !email || !city) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and city are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Get database connection
    const db = await getDb();
    const registrations = db.collection('registrations');

    // Check if email already exists
    const existingRegistration = await registrations.findOne({ email });
    if (existingRegistration) {
      return NextResponse.json(
        { error: 'This email is already registered' },
        { status: 409 }
      );
    }

    // Insert new registration
    const result = await registrations.insertOne({
      name,
      email,
      city,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'Registration successful',
        id: result.insertedId 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Failed to process registration. Please try again later.' },
      { status: 500 }
    );
  }
}

