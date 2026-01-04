"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/Button";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  
  const isPublicForm = pathname?.startsWith("/f/");
  
  if (isPublicForm) {
    return null;
  }
  
  const handleLogout = () => {
    logout();
    router.push("/login");
  };
  
  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <header className="border-b border-border bg-bg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="text-xl font-bold text-primary">
              FormAI
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link
                href="/dashboard"
                className={`text-sm font-medium transition-colors ${
                  pathname === "/dashboard"
                    ? "text-primary"
                    : "text-secondary hover:text-primary"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/forms"
                className={`text-sm font-medium transition-colors ${
                  pathname?.startsWith("/forms")
                    ? "text-primary"
                    : "text-secondary hover:text-primary"
                }`}
              >
                Forms
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-secondary hidden sm:inline">
              {user?.email}
            </span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
