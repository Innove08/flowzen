"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useFormStore } from "@/store/formStore";
import { getResponsesAPI } from "@/services/mockApi";
import { FormResponse } from "@/types";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/Button";

export default function ResponsesPage() {
  const params = useParams();
  const router = useRouter();
  const formId = params?.id as string;
  const { isAuthenticated } = useAuthStore();
  const { currentForm, fetchFormById } = useFormStore();
  const [responses, setResponses] = useState<FormResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    
    const loadData = async () => {
      setIsLoading(true);
      await fetchFormById(formId);
      const fetchedResponses = await getResponsesAPI(formId);
      setResponses(fetchedResponses);
      setIsLoading(false);
    };
    
    if (formId) {
      loadData();
    }
  }, [isAuthenticated, formId, router, fetchFormById]);
  
  if (!isAuthenticated) {
    return null;
  }
  
  if (isLoading) {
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
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href={`/forms/${formId}`}
                className="text-sm text-secondary hover:text-primary mb-2 inline-block"
              >
                ← Back to form
              </Link>
              <h1 className="text-3xl font-bold text-primary">
                {currentForm?.name} - Responses
              </h1>
              <p className="text-secondary mt-1">
                {responses.length} total responses
              </p>
            </div>
          </div>
        </div>
        
        {responses.length === 0 ? (
          <div className="bg-surface border border-border rounded-lg p-12 text-center">
            <h2 className="text-xl font-semibold text-primary mb-2">
              No responses yet
            </h2>
            <p className="text-secondary mb-6">
              Share your form to start collecting responses
            </p>
            {currentForm?.status === "published" && (
              <Link href={`/f/${currentForm.publicId}`} target="_blank">
                <Button variant="primary">View Public Form</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {responses.map((response) => (
              <div
                key={response.id}
                className="bg-surface border border-border rounded-lg p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-sm text-secondary">
                      {new Date(response.submittedAt).toLocaleString()}
                    </div>
                    <div className="text-xs text-secondary mt-1">
                      Duration: {Math.floor(response.duration / 60)}m {response.duration % 60}s
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(response.data).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-sm text-secondary mb-1 capitalize">
                        {key}
                      </div>
                      <div className="text-primary font-medium">
                        {String(value)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
