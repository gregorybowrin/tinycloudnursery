'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, GripVertical, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import Image from 'next/image';

interface CarouselImage {
  id: string;
  src: string;
  alt: string;
  order: number;
  active: boolean;
}

export default function CarouselManagementPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/admin/carousel');
      if (res.ok) {
        const data = await res.json();
        setImages(data);
      }
    } catch (error) {
      console.error('Error fetching carousel images:', error);
      toast.error('Failed to load carousel images');
    } finally {
      setLoading(false);
    }
  };

  const addNewImage = () => {
    const newImage: CarouselImage = {
      id: `temp-${Date.now()}`,
      src: '',
      alt: '',
      order: images.length,
      active: true,
    };
    setImages([...images, newImage]);
  };

  const updateImage = (index: number, field: keyof CarouselImage, value: string | number | boolean) => {
    const updated = [...images];
    updated[index] = { ...updated[index], [field]: value };
    setImages(updated);
  };

  const removeImage = async (index: number) => {
    const image = images[index];
    
    if (!image.id.startsWith('temp-')) {
      try {
        const res = await fetch(`/api/admin/carousel?id=${image.id}`, {
          method: 'DELETE',
        });
        if (!res.ok) {
          toast.error('Failed to delete image');
          return;
        }
        toast.success('Image deleted');
      } catch (error) {
        console.error('Error deleting image:', error);
        toast.error('Failed to delete image');
        return;
      }
    }
    
    setImages(images.filter((_, i) => i !== index));
  };

  const saveImage = async (index: number) => {
    const image = images[index];
    
    if (!image.src || !image.alt) {
      toast.error('Please fill in all fields');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/carousel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: image.id.startsWith('temp-') ? undefined : image.id,
          src: image.src,
          alt: image.alt,
          order: image.order,
          active: image.active,
        }),
      });

      if (res.ok) {
        const savedImage = await res.json();
        const updated = [...images];
        updated[index] = savedImage;
        setImages(updated);
        toast.success('Image saved successfully');
      } else {
        toast.error('Failed to save image');
      }
    } catch (error) {
      console.error('Error saving image:', error);
      toast.error('Failed to save image');
    } finally {
      setSaving(false);
    }
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= images.length) return;
    
    const updated = [...images];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    updated.forEach((img, i) => (img.order = i));
    setImages(updated);
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/dashboard"
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Hero Carousel Images</h1>
              <p className="text-gray-600">Manage the images that appear in the homepage hero section</p>
            </div>
          </div>
          <button
            onClick={addNewImage}
            className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Image
          </button>
        </div>

        {images.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No carousel images yet</h3>
            <p className="text-gray-500 mb-4">Add images to display in the homepage hero section</p>
            <button
              onClick={addNewImage}
              className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
            >
              Add Your First Image
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {images.map((image, index) => (
              <div
                key={image.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => moveImage(index, 'up')}
                      disabled={index === 0}
                      className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                    >
                      <GripVertical className="w-5 h-5 text-gray-400" />
                    </button>
                    <span className="text-xs text-gray-400 text-center">{index + 1}</span>
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Image URL or Path
                      </label>
                      <input
                        type="text"
                        value={image.src}
                        onChange={(e) => updateImage(index, 'src', e.target.value)}
                        placeholder="/image.jpg or https://..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Use /filename.jpg for images in public folder
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alt Text (Description)
                      </label>
                      <input
                        type="text"
                        value={image.alt}
                        onChange={(e) => updateImage(index, 'alt', e.target.value)}
                        placeholder="Describe the image..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                      />
                    </div>

                    {image.src && (
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Preview
                        </label>
                        <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                          <Image
                            src={image.src}
                            alt={image.alt || 'Preview'}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={image.active}
                          onChange={(e) => updateImage(index, 'active', e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 text-sky-500 focus:ring-sky-500"
                        />
                        <span className="text-sm text-gray-700">Active</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => saveImage(index)}
                      disabled={saving}
                      className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
                      title="Save"
                    >
                      <Save className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => removeImage(index)}
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">Tips</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Images should be high resolution (at least 1920x1080) for best results</li>
            <li>• Use landscape images (16:9 aspect ratio) for optimal display</li>
            <li>• Images transition every 5 seconds with a smooth fade effect</li>
            <li>• Drag images to reorder them (lower numbers appear first)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
