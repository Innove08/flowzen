"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useFormStore } from "@/store/formStore";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function FormDetailPage() {
  const params = useParams();
  const router = useRouter();
  const formId = params?.id as string;
  const { isAuthenticated } = useAuthStore();
  const { currentForm, fetchFormById, updateForm, deleteForm, isLoading } = useFormStore();
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (formId) {
      fetchFormById(formId);
    }
  }, [isAuthenticated, formId, router, fetchFormById]);
  
  if (!isAuthenticated) {
    return null;
  }
  
  if (isLoading || !currentForm) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
          </div>
        </div>
      </MainLayout>
    );
  }
  
  const handlePublish = async () => {
    await updateForm(formId, { status: "published" });
  };
  
  const handleUnpublish = async () => {
    await updateForm(formId, { status: "draft" });
  };
  
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this form? This action cannot be undone.")) {
      setIsDeleting(true);
      await deleteForm(formId);
      router.push("/forms");
    }
  };
  
  const statusVariant = {
    published: "success" as const,
    draft: "warning" as const,
    archived: "default" as const,
  };
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-3xl font-bold text-primary">{currentForm.name}</h1>
            <Badge variant={statusVariant[currentForm.status]}>
              {currentForm.status}
            </Badge>
          </div>
          <p className="text-secondary">{currentForm.description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Status</div>
            <div className="text-xl font-semibold text-primary capitalize">
              {currentForm.status}
            </div>
          </div>
          
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Responses</div>
            <div className="text-xl font-semibold text-primary">
              {currentForm.responseCount}
            </div>
          </div>
          
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="text-secondary text-sm mb-2">Questions</div>
            <div className="text-xl font-semibold text-primary">
              {currentForm.schema.fields.length}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-primary mb-4">Form Schema</h2>
            <div className="space-y-3">
              {currentForm.schema.fields.map((field, index) => (
                <div
                  key={field.id}
                  className="p-3 bg-bg rounded border border-border"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-medium text-primary">
                        {index + 1}. {field.label}
                      </div>
                      <div className="text-xs text-secondary mt-1">
                        Type: {field.type} • {field.required ? "Required" : "Optional"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-primary mb-4">AI Behavior</h2>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-secondary">Tone:</span>
                <span className="text-sm text-primary ml-2 capitalize">
                  {currentForm.aiBehavior.tone}
                </span>
              </div>
              <div>
                <span className="text-sm text-secondary">Max Questions:</span>
                <span className="text-sm text-primary ml-2">
                  {currentForm.aiBehavior.maxQuestions}
                </span>
              </div>
              <div>
                <span className="text-sm text-secondary">Greeting:</span>
                <p className="text-sm text-primary mt-1">
                  "{currentForm.aiBehavior.greeting}"
                </p>
              </div>
              <div>
                <span className="text-sm text-secondary">Thank You Message:</span>
                <p className="text-sm text-primary mt-1">
                  "{currentForm.aiBehavior.thanksMessage}"
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-primary mb-4">Public Link</h2>
          {currentForm.status === "published" ? (
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={`${typeof window !== "undefined" ? window.location.origin : ""}/f/${currentForm.publicId}`}
                readOnly
                className="flex-1 px-4 py-2 bg-bg border border-border rounded-lg text-primary text-sm"
              />
              <Link href={`/f/${currentForm.publicId}`} target="_blank">
                <Button variant="secondary">View Form</Button>
              </Link>
            </div>
          ) : (
            <p className="text-secondary text-sm">
              Publish this form to get a public link
            </p>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <Button variant="danger" onClick={handleDelete} isLoading={isDeleting}>
            Delete Form
          </Button>
          
          <div className="flex space-x-3">
            <Link href={`/forms/${formId}/responses`}>
              <Button variant="ghost">View Responses</Button>
            </Link>
            
            {currentForm.status === "published" ? (
              <Button variant="secondary" onClick={handleUnpublish}>
                Unpublish
              </Button>
            ) : (
              <Button variant="primary" onClick={handlePublish}>
                Publish Form
              </Button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
