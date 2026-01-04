"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useFormStore } from "@/store/formStore";
import { MainLayout } from "@/components/layout/MainLayout";
import { FormCard } from "@/components/forms/FormCard";
import { Button } from "@/components/ui/Button";

export default function FormsPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { forms, fetchForms, isLoading, deleteForm } = useFormStore();
  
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
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Your Forms</h1>
            <p className="text-secondary">
              Manage and create conversational forms
            </p>
          </div>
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
        
        {!isLoading && forms.length === 0 && (
          <div className="bg-surface border border-border rounded-lg p-12 text-center">
            <h2 className="text-xl font-semibold text-primary mb-2">
              No forms yet
            </h2>
            <p className="text-secondary mb-6">
              Get started by creating your first conversational form
            </p>
            <Link href="/forms/create">
              <Button variant="primary" size="lg">
                Create Your First Form
              </Button>
            </Link>
          </div>
        )}
        
        {!isLoading && forms.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <FormCard key={form.id} form={form} onDelete={deleteForm} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
