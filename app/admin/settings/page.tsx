"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface Setting {
  id: string;
  key: string;
  value: string;
  type: string;
}

export default function SettingsManagementPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [settings, setSettings] = useState<Setting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/admin/settings");
      const data = await response.json();
      setSettings(data.settings);
    } catch (error) {
      toast.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (setting: Setting) => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(setting),
      });

      if (response.ok) {
        toast.success("Setting saved successfully");
        fetchSettings();
      } else {
        toast.error("Failed to save setting");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setSettings((prev) =>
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
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600">Manage site-wide settings and contact information</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Site Settings</CardTitle>
            <CardDescription>Update contact details, hours, and general information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {settings.map((setting) => (
              <div key={setting.key} className="space-y-2">
                <Label htmlFor={setting.key} className="text-sm font-medium">
                  {setting.key.replace(/_/g, " ").replace(/^[a-z]/, (c) => c.toUpperCase())}
                </Label>
                {setting.type === "boolean" ? (
                  <div className="flex items-center gap-3">
                    <Switch
                      id={setting.key}
                      checked={setting.value === "true"}
                      onCheckedChange={(checked) =>
                        handleChange(setting.key, checked.toString())
                      }
                    />
                    <span className="text-sm text-gray-600">
                      {setting.value === "true" ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                ) : (
                  <Input
                    id={setting.key}
                    value={setting.value}
                    onChange={(e) => handleChange(setting.key, e.target.value)}
                    type={setting.type === "number" ? "number" : "text"}
                    className="w-full"
                  />
                )}
                <Button
                  onClick={() => handleSave(setting)}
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
      </div>
    </div>
  );
}
