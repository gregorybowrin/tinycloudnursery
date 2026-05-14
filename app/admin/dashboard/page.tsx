"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Settings, ImageIcon, MessageSquare, Package, LogOut, UserCheck, ImagePlus } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";

export default function AdminDashboard() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!(session?.user as any)?.role || (session?.user as any)?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
          <Button onClick={() => router.push("/")} variant="outline">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const menuItems = [
    {
      title: "Content Management",
      description: "Edit page text and content",
      icon: FileText,
      href: "/admin/content",
      color: "from-blue-400 to-blue-600",
    },
    {
      title: "Settings",
      description: "Update contact info and hours",
      icon: Settings,
      href: "/admin/settings",
      color: "from-purple-400 to-purple-600",
    },
    {
      title: "Services",
      description: "Manage age group programs",
      icon: Package,
      href: "/admin/services",
      color: "from-green-400 to-green-600",
    },
    {
      title: "Images",
      description: "Upload and manage images",
      icon: ImageIcon,
      href: "/admin/images",
      color: "from-pink-400 to-pink-600",
    },
    {
      title: "Hero Carousel",
      description: "Manage homepage slideshow",
      icon: ImagePlus,
      href: "/admin/carousel",
      color: "from-indigo-400 to-indigo-600",
    },
    {
      title: "Inquiries",
      description: "View parent inquiries",
      icon: MessageSquare,
      href: "/admin/inquiries",
      color: "from-orange-400 to-orange-600",
    },
    {
      title: "Registrations",
      description: "Manage child registrations",
      icon: UserCheck,
      href: "/admin/registrations",
      color: "from-teal-400 to-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back, {session?.user?.name}</p>
          </div>
          <Button
            onClick={() => signOut({ callbackUrl: "/" })}
            variant="outline"
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full">
                      Manage →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
            <CardDescription>Useful links for managing your nursery website</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/" target="_blank">
              <Button variant="outline" className="w-full justify-start">
                View Live Website →
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
