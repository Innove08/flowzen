"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useFormStore } from "@/store/formStore";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const { forms, fetchForms, isLoading } = useFormStore();
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    fetchForms();
  }, [isAuthenticated, router, fetchForms]);
  
  if (!isAuthenticated) {
    return null;
  }
  
  const publishedForms = forms.filter((f) => f.status === "published");
  const totalResponses = forms.reduce((sum, f) => sum + f.responseCount, 0);
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome back, {user?.name}
          </h1>
          <p className="text-secondary">
            Here's an overview of your conversational forms
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Total Forms</div>
            <div className="text-3xl font-bold text-primary">{forms.length}</div>
          </div>
          
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Published Forms</div>
            <div className="text-3xl font-bold text-primary">{publishedForms.length}</div>
          </div>
          
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Total Responses</div>
            <div className="text-3xl font-bold text-primary">{totalResponses}</div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold text-primary mb-2">
            Create Your First Conversational Form
          </h2>
          <p className="text-secondary mb-6">
            Build intelligent forms that feel like natural conversations
          </p>
          <Link href="/forms/create">
            <Button variant="primary" size="lg">
              Create New Form
            </Button>
          </Link>
        </div>
        
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
          </div>
        )}
        
        {!isLoading && forms.length > 0 && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">Recent Forms</h2>
              <Link href="/forms">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {forms.slice(0, 3).map((form) => (
                <Link key={form.id} href={`/forms/${form.id}`}>
                  <div className="bg-surface border border-border rounded-lg p-4 hover:border-accent transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-primary">{form.name}</h3>
                        <p className="text-sm text-secondary mt-1">{form.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-primary">
                          {form.responseCount} responses
                        </div>
                        <div className="text-xs text-secondary mt-1">
                          {form.status}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
