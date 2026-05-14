"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";

interface SiteImage {
  id: string;
  key: string;
  alt: string;
  cloudStoragePath: string;
  isPublic: boolean;
  url: string;
}

export default function ImagesManagementPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [images, setImages] = useState<SiteImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    key: "",
    alt: "",
    file: null as File | null,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await fetch("/api/admin/images");
      const data = await response.json();
      setImages(data.images);
    } catch (error) {
      toast.error("Failed to load images");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.file || !uploadForm.key || !uploadForm.alt) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsUploading(true);

    try {
      // Get presigned URL
      const presignedResponse = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: uploadForm.file.name,
          contentType: uploadForm.file.type,
          isPublic: true,
        }),
      });

      if (!presignedResponse.ok) {
        throw new Error("Failed to get upload URL");
      }

      const { uploadUrl, cloud_storage_path } = await presignedResponse.json();

      // Upload file to S3
      const uploadResponse = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": uploadForm.file.type,
        },
        body: uploadForm.file,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload file");
      }

      // Save image record to database
      const saveResponse = await fetch("/api/admin/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: uploadForm.key,
          alt: uploadForm.alt,
          cloudStoragePath: cloud_storage_path,
          isPublic: true,
        }),
      });

      if (saveResponse.ok) {
        toast.success("Image uploaded successfully");
        setUploadForm({ key: "", alt: "", file: null });
        fetchImages();
      } else {
        toast.error("Failed to save image record");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    try {
      const response = await fetch(`/api/admin/images?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Image deleted successfully");
        fetchImages();
      } else {
        toast.error("Failed to delete image");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/dashboard">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Images Management</h1>
            <p className="text-gray-600">Upload and manage website images</p>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Upload New Image</CardTitle>
            <CardDescription>Add images to your image library</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="key">Image Key</Label>
                  <Input
                    id="key"
                    value={uploadForm.key}
                    onChange={(e) => setUploadForm({ ...uploadForm, key: e.target.value })}
                    placeholder="hero_image"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alt">Alt Text</Label>
                  <Input
                    id="alt"
                    value={uploadForm.alt}
                    onChange={(e) => setUploadForm({ ...uploadForm, alt: e.target.value })}
                    placeholder="Description of the image"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="file">Select Image</Label>
                <Input
                  id="file"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })
                  }
                  required
                />
              </div>
              <Button type="submit" disabled={isUploading} className="gap-2">
                <Upload className="w-4 h-4" />
                {isUploading ? "Uploading..." : "Upload Image"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Image Library</CardTitle>
            <CardDescription>Manage your uploaded images</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((image) => (
                <div key={image.id} className="border rounded-lg p-4 space-y-3">
                  <div className="aspect-video relative bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">{image.key}</p>
                    <p className="text-xs text-gray-600">{image.alt}</p>
                  </div>
                  <Button
                    onClick={() => handleDelete(image.id)}
                    variant="destructive"
                    size="sm"
                    className="w-full gap-2"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </Button>
                </div>
              ))}
            </div>
            {images.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No images uploaded yet. Upload your first image above.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
