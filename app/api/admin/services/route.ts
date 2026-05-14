import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  ageRange: z.string(),
  description: z.string(),
  features: z.array(z.string()),
  icon: z.string(),
  order: z.number().optional().default(0),
  active: z.boolean().optional().default(true),
});

export async function GET() {
  try {
    const services = await db.service.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    });
    return NextResponse.json({ services });
  } catch (error) {
    console.error('Error fetching services:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const data = serviceSchema.parse(body);

    let service;
    if (data.id) {
      // Update existing service
      const { id, ...updateData } = data;
      service = await db.service.update({
        where: { id },
        data: updateData,
      });
    } else {
      // Create new service
      const { id, ...createData } = data;
      service = await db.service.create({
        data: createData,
      });
    }

    return NextResponse.json({ service }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Error saving service:', error);
    return NextResponse.json(
      { error: 'Failed to save service' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Service ID required' }, { status: 400 });
    }

    await db.service.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Service deleted' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting service:', error);
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
