import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const carouselImageSchema = z.object({
  id: z.string().optional(),
  src: z.string().min(1),
  alt: z.string().min(1),
  order: z.number().default(0),
  active: z.boolean().default(true),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const images = await db.carouselImage.findMany({
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error fetching carousel images:', error);
    return NextResponse.json({ error: 'Failed to fetch carousel images' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const data = carouselImageSchema.parse(body);

    if (data.id) {
      // Update existing image
      const updated = await db.carouselImage.update({
        where: { id: data.id },
        data: {
          src: data.src,
          alt: data.alt,
          order: data.order,
          active: data.active,
        },
      });
      return NextResponse.json(updated);
    } else {
      // Create new image
      const created = await db.carouselImage.create({
        data: {
          src: data.src,
          alt: data.alt,
          order: data.order,
          active: data.active,
        },
      });
      return NextResponse.json(created);
    }
  } catch (error) {
    console.error('Error saving carousel image:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to save carousel image' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await db.carouselImage.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting carousel image:', error);
    return NextResponse.json({ error: 'Failed to delete carousel image' }, { status: 500 });
  }
}
