import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { getFileUrl, deleteFile } from '@/lib/s3';
import { z } from 'zod';

const imageSchema = z.object({
  key: z.string(),
  alt: z.string(),
  cloudStoragePath: z.string(),
  isPublic: z.boolean().optional().default(true),
});

export async function GET() {
  try {
    const images = await db.siteImage.findMany({
      orderBy: { uploadedAt: 'desc' },
    });

    // Generate URLs for each image
    const imagesWithUrls = await Promise.all(
      images.map(async (image) => ({
        ...image,
        url: await getFileUrl(image.cloudStoragePath, image.isPublic),
      }))
    );

    return NextResponse.json({ images: imagesWithUrls });
  } catch (error) {
    console.error('Error fetching images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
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
    const { key, alt, cloudStoragePath, isPublic } = imageSchema.parse(body);

    const image = await db.siteImage.upsert({
      where: { key },
      update: { alt, cloudStoragePath, isPublic },
      create: { key, alt, cloudStoragePath, isPublic },
    });

    const url = await getFileUrl(image.cloudStoragePath, image.isPublic);

    return NextResponse.json({ image: { ...image, url } }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Error saving image:', error);
    return NextResponse.json(
      { error: 'Failed to save image' },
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
      return NextResponse.json({ error: 'Image ID required' }, { status: 400 });
    }

    const image = await db.siteImage.findUnique({ where: { id } });
    if (!image) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    // Delete from S3
    await deleteFile(image.cloudStoragePath);

    // Delete from database
    await db.siteImage.delete({ where: { id } });

    return NextResponse.json({ message: 'Image deleted' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting image:', error);
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
