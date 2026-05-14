"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface Service {
  id?: string;
  title: string;
  ageRange: string;
  description: string;
  features: string[];
  icon: string;
  order: number;
  active: boolean;
}

export default function ServicesManagementPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch("/api/admin/services");
      const data = await response.json();
      setServices(data.services);
    } catch (error) {
      toast.error("Failed to load services");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (service: Service) => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(service),
      });

      if (response.ok) {
        toast.success("Service saved successfully");
        fetchServices();
      } else {
        toast.error("Failed to save service");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    try {
      const response = await fetch(`/api/admin/services?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Service deleted successfully");
        fetchServices();
      } else {
        toast.error("Failed to delete service");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  const handleFeatureChange = (serviceId: string, index: number, value: string) => {
    setServices((prev) =>
      prev.map((service) => {
        if (service.id === serviceId) {
          const newFeatures = [...service.features];
          newFeatures[index] = value;
          return { ...service, features: newFeatures };
        }
        return service;
      })
    );
  };

  const addFeature = (serviceId: string) => {
    setServices((prev) =>
      prev.map((service) => {
        if (service.id === serviceId) {
          return { ...service, features: [...service.features, ""] };
        }
        return service;
      })
    );
  };

  const removeFeature = (serviceId: string, index: number) => {
    setServices((prev) =>
      prev.map((service) => {
        if (service.id === serviceId) {
          const newFeatures = service.features.filter((_, i) => i !== index);
          return { ...service, features: newFeatures };
        }
        return service;
      })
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
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/dashboard">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Services Management</h1>
            <p className="text-gray-600">Manage age group programs and services</p>
          </div>
        </div>

        <div className="space-y-6">
          {services.map((service) => (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.ageRange}</CardDescription>
                  </div>
                  <Button
                    onClick={() => service.id && handleDelete(service.id)}
                    variant="destructive"
                    size="icon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={service.title}
                      onChange={(e) =>
                        setServices((prev) =>
                          prev.map((s) =>
                            s.id === service.id ? { ...s, title: e.target.value } : s
                          )
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Age Range</Label>
                    <Input
                      value={service.ageRange}
                      onChange={(e) =>
                        setServices((prev) =>
                          prev.map((s) =>
                            s.id === service.id ? { ...s, ageRange: e.target.value } : s
                          )
                        )
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={service.description}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === service.id ? { ...s, description: e.target.value } : s
                        )
                      )
                    }
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Features</Label>
                    <Button
                      onClick={() => service.id && addFeature(service.id)}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      <Plus className="w-3 h-3" />
                      Add Feature
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={feature}
                          onChange={(e) =>
                            service.id && handleFeatureChange(service.id, index, e.target.value)
                          }
                          placeholder={`Feature ${index + 1}`}
                        />
                        <Button
                          onClick={() => service.id && removeFeature(service.id, index)}
                          variant="outline"
                          size="icon"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => handleSave(service)}
                  disabled={isSaving}
                  className="gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Service
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
