import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

// Validation schema
const registrationSchema = z.object({
  // Child Information
  childName: z.string().min(1, 'Child name is required'),
  childDateOfBirth: z.string().min(1, 'Date of birth is required'),
  childAddress: z.string().min(1, 'Address is required'),
  childGender: z.string().optional(),
  hoursRequired: z.string().min(1, 'Hours required is required'),
  
  // Parent Information
  motherName: z.string().optional(),
  fatherName: z.string().optional(),
  parentRelationship: z.string().optional(),
  parentPhone1: z.string().min(1, 'Primary phone is required'),
  parentPhone2: z.string().optional(),
  parentEmail1: z.string().email('Valid email is required'),
  parentEmail2: z.string().email().optional().or(z.literal('')),
  parentWorkplace: z.string().optional(),
  
  // Emergency Contact
  emergencyName1: z.string().min(1, 'Emergency contact name is required'),
  emergencyRelationship1: z.string().min(1, 'Emergency contact relationship is required'),
  emergencyPhone1: z.string().min(1, 'Emergency contact phone is required'),
  emergencyEmail1: z.string().email().optional().or(z.literal('')),
  emergencyWorkplace1: z.string().optional(),
  emergencyWorkNumber1: z.string().optional(),
  
  // Authorized Pickup
  authorizedName: z.string().optional(),
  authorizedRelationship: z.string().optional(),
  authorizedPhone: z.string().optional(),
  authorizedEmail: z.string().email().optional().or(z.literal('')),
  authorizedWorkplace: z.string().optional(),
  authorizedWorkNumber: z.string().optional(),
  
  // Medical Information
  doctorName: z.string().optional(),
  doctorPhone: z.string().optional(),
  medicalInfo: z.string().optional(),
});

// GET - Fetch all registrations (for admin)
export async function GET(request: NextRequest) {
  try {
    const registrations = await db.registration.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(registrations);
  } catch (error) {
    console.error('Error fetching registrations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch registrations' },
      { status: 500 }
    );
  }
}

// POST - Create new registration
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = registrationSchema.parse(body);

    // Create registration in database
    const registration = await db.registration.create({
      data: {
        ...validatedData,
        status: 'pending',
      },
    });

    // Send email notification to admin
    try {
      const appUrl = process.env.NEXTAUTH_URL || 'https://tinycloudnursery.com';
      const appName = 'Tiny Cloud Nursery';
      
      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #10b981; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
            🎉 New Child Registration
          </h2>
          
          <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #166534; margin-top: 0;">Child Information</h3>
            <p style="margin: 8px 0;"><strong>Name:</strong> ${validatedData.childName}</p>
            <p style="margin: 8px 0;"><strong>Date of Birth:</strong> ${validatedData.childDateOfBirth}</p>
            <p style="margin: 8px 0;"><strong>Gender:</strong> ${validatedData.childGender || 'Not specified'}</p>
            <p style="margin: 8px 0;"><strong>Address:</strong> ${validatedData.childAddress}</p>
            <p style="margin: 8px 0;"><strong>Hours Required:</strong> ${validatedData.hoursRequired}</p>
          </div>
          
          <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Parent/Guardian Information</h3>
            ${validatedData.motherName ? `<p style="margin: 8px 0;"><strong>Mother's Name:</strong> ${validatedData.motherName}</p>` : ''}
            ${validatedData.fatherName ? `<p style="margin: 8px 0;"><strong>Father's Name:</strong> ${validatedData.fatherName}</p>` : ''}
            <p style="margin: 8px 0;"><strong>Primary Phone:</strong> <a href="tel:${validatedData.parentPhone1}">${validatedData.parentPhone1}</a></p>
            <p style="margin: 8px 0;"><strong>Primary Email:</strong> <a href="mailto:${validatedData.parentEmail1}">${validatedData.parentEmail1}</a></p>
            ${validatedData.parentWorkplace ? `<p style="margin: 8px 0;"><strong>Workplace:</strong> ${validatedData.parentWorkplace}</p>` : ''}
          </div>
          
          <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #92400e; margin-top: 0;">Emergency Contact</h3>
            <p style="margin: 8px 0;"><strong>Name:</strong> ${validatedData.emergencyName1}</p>
            <p style="margin: 8px 0;"><strong>Relationship:</strong> ${validatedData.emergencyRelationship1}</p>
            <p style="margin: 8px 0;"><strong>Phone:</strong> <a href="tel:${validatedData.emergencyPhone1}">${validatedData.emergencyPhone1}</a></p>
          </div>
          
          ${validatedData.medicalInfo ? `
          <div style="background: #fce7f3; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #9d174d; margin-top: 0;">Medical Information</h3>
            <p style="margin: 8px 0;">${validatedData.medicalInfo}</p>
          </div>
          ` : ''}
          
          <div style="margin-top: 20px; padding: 15px; background: #f3f4f6; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #374151;">
              <a href="${appUrl}/admin/registrations" style="color: #10b981; font-weight: bold;">
                View all registrations in admin panel →
              </a>
            </p>
          </div>
          
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            Submitted at: ${new Date().toLocaleString('en-US', { timeZone: 'America/St_Kitts' })}
          </p>
        </div>
      `;

      await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_NEW_REGISTRATION,
          subject: `New Registration: ${validatedData.childName}`,
          body: htmlBody,
          is_html: true,
          recipient_email: 'tinycloudnursery@gmail.com',
          sender_email: `noreply@tinycloudnursery.com`,
          sender_alias: appName,
        }),
      });

      // Send confirmation email to parent/registrant
      const confirmationHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; padding: 20px 0;">
            <h1 style="color: #10b981; margin: 0;">☁️ Tiny Cloud Nursery</h1>
          </div>
          
          <h2 style="color: #166534; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
            Registration Received!
          </h2>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Dear ${validatedData.motherName || validatedData.fatherName || 'Parent/Guardian'},
          </p>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Thank you for registering <strong>${validatedData.childName}</strong> with Tiny Cloud Nursery. We have received your application and are excited about the possibility of welcoming your little one to our family!
          </p>
          
          <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
            <h3 style="color: #166534; margin-top: 0;">Registration Summary</h3>
            <p style="margin: 8px 0;"><strong>Child's Name:</strong> ${validatedData.childName}</p>
            <p style="margin: 8px 0;"><strong>Date of Birth:</strong> ${validatedData.childDateOfBirth}</p>
            <p style="margin: 8px 0;"><strong>Program:</strong> ${validatedData.hoursRequired}</p>
          </div>
          
          <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">What Happens Next?</h3>
            <ol style="color: #374151; line-height: 1.8; padding-left: 20px;">
              <li>Our team will review your registration within 2-3 business days</li>
              <li>We will contact you to schedule a visit to our nursery</li>
              <li>You'll have the opportunity to meet our caregivers and see our facilities</li>
              <li>Once everything is confirmed, we'll finalize the enrollment</li>
            </ol>
          </div>
          
          <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #92400e; margin-top: 0;">Questions?</h3>
            <p style="margin: 8px 0;">Feel free to reach out to us:</p>
            <p style="margin: 8px 0;">📞 <a href="tel:869-660-5499" style="color: #92400e;">869-660-5499</a></p>
            <p style="margin: 8px 0;">✉️ <a href="mailto:tinycloudnursery@gmail.com" style="color: #92400e;">tinycloudnursery@gmail.com</a></p>
            <p style="margin: 8px 0;">📍 119 Gillard Meadows, St. Peters - St. Kitts</p>
          </div>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            We look forward to meeting you and ${validatedData.childName} soon!
          </p>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Warm regards,<br>
            <strong>The Tiny Cloud Nursery Team</strong>
          </p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          
          <p style="color: #9ca3af; font-size: 12px; text-align: center;">
            This is an automated confirmation email. Please do not reply directly to this message.
          </p>
        </div>
      `;

      await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_REGISTRATION_CONFIRMATION,
          subject: `Registration Received - ${validatedData.childName} | Tiny Cloud Nursery`,
          body: confirmationHtml,
          is_html: true,
          recipient_email: validatedData.parentEmail1,
          sender_email: `noreply@tinycloudnursery.com`,
          sender_alias: appName,
        }),
      });
    } catch (emailError) {
      // Log but don't fail the registration if email fails
      console.error('Failed to send notification email:', emailError);
    }

    return NextResponse.json({
      success: true,
      registration,
      message: 'Registration submitted successfully',
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to submit registration' },
      { status: 500 }
    );
  }
}

// PATCH - Update registration status (for admin)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: 'ID and status are required' },
        { status: 400 }
      );
    }

    const registration = await db.registration.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({
      success: true,
      registration,
    });
  } catch (error) {
    console.error('Error updating registration:', error);
    return NextResponse.json(
      { error: 'Failed to update registration' },
      { status: 500 }
    );
  }
}
