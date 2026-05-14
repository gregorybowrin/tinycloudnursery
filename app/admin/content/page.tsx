"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface ContentItem {
  id: string;
  key: string;
  value: string;
  type: string;
}

export default function ContentManagementPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [content, setContent] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await fetch("/api/admin/content");
      const data = await response.json();
      setContent(data.content);
    } catch (error) {
      toast.error("Failed to load content");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (item: ContentItem) => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });

      if (response.ok) {
        toast.success("Content saved successfully");
        fetchContent();
      } else {
        toast.error("Failed to save content");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setContent((prev) =>
      prev.map((item) => (item.key === key ? { ...item, value } : item))
    );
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

  const groupedContent = content.reduce((acc, item) => {
    const page = item.key.split("_")[0];
    if (!acc[page]) acc[page] = [];
    acc[page].push(item);
    return acc;
  }, {} as Record<string, ContentItem[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/dashboard">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
            <p className="text-gray-600">Edit text content across all pages</p>
          </div>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedContent).map(([page, items]) => {
            const pageTitle = page === 'caregiver' ? 'Principal Caregiver' : `${page} Page`;
            const pageDescription = page === 'caregiver' 
              ? 'Manage the Principal Caregiver profile on the About page' 
              : `Manage content for the ${page} page`;
            return (
            <Card key={page}>
              <CardHeader>
                <CardTitle className="capitalize">{pageTitle}</CardTitle>
                <CardDescription>{pageDescription}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.key} className="space-y-2">
                    <Label htmlFor={item.key} className="text-sm font-medium">
                      {item.key.replace(/_/g, " ").replace(/^[a-z]/, (c) => c.toUpperCase())}
                    </Label>
                    {item.type === "textarea" ? (
                      <Textarea
                        id={item.key}
                        value={item.value}
                        onChange={(e) => handleChange(item.key, e.target.value)}
                        rows={4}
                        className="w-full"
                      />
                    ) : (
                      <Input
                        id={item.key}
                        value={item.value}
                        onChange={(e) => handleChange(item.key, e.target.value)}
                        className="w-full"
                      />
                    )}
                    <Button
                      onClick={() => handleSave(item)}
                      disabled={isSaving}
                      size="sm"
                      className="gap-2"
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
          })}
        </div>
      </div>
    </div>
  );
}
