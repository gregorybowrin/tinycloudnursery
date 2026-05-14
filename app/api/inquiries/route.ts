import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const inquirySchema = z.object({
  parentName: z.string().min(2, 'Parent name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(7, 'Phone number is required'),
  childName: z.string().optional(),
  childAge: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const validatedData = inquirySchema.parse(body);
    
    // Save to database
    const inquiry = await db.inquiry.create({
      data: {
        parentName: validatedData.parentName,
        email: validatedData.email,
        phone: validatedData.phone,
        childName: validatedData.childName ?? null,
        childAge: validatedData.childAge ?? null,
        message: validatedData.message ?? null,
        status: 'new',
      },
    });
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Inquiry submitted successfully',
        inquiryId: inquiry.id 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating inquiry:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Validation error', 
          errors: error.errors 
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit inquiry. Please try again.' 
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const inquiries = await db.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
    
    return NextResponse.json({ success: true, inquiries });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch inquiries' },
      { status: 500 }
    );
  }
}