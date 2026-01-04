"use client";

import React from "react";
import Link from "next/link";
import { Form } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface FormCardProps {
  form: Form;
  onDelete?: (id: string) => void;
}

export const FormCard: React.FC<FormCardProps> = ({ form, onDelete }) => {
  const statusVariant = {
    published: "success" as const,
    draft: "warning" as const,
    archived: "default" as const,
  };
  
  return (
    <div className="bg-surface border border-border rounded-lg p-6 hover:border-accent transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Link href={`/forms/${form.id}`}>
            <h3 className="text-lg font-semibold text-primary hover:text-accent transition-colors">
              {form.name}
            </h3>
          </Link>
          <p className="text-sm text-secondary mt-1 line-clamp-2">
            {form.description}
          </p>
        </div>
        <Badge variant={statusVariant[form.status]}>
          {form.status}
        </Badge>
      </div>
      
      <div className="flex items-center justify-between text-sm text-secondary mb-4">
        <div className="flex items-center space-x-4">
          <span>{form.responseCount} responses</span>
          <span>•</span>
          <span>{new Date(form.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Link href={`/forms/${form.id}`} className="flex-1">
          <Button variant="secondary" size="sm" className="w-full">
            Edit
          </Button>
        </Link>
        <Link href={`/forms/${form.id}/responses`}>
          <Button variant="ghost" size="sm">
            Responses
          </Button>
        </Link>
        {form.status === "published" && (
          <Link href={`/f/${form.publicId}`} target="_blank">
            <Button variant="ghost" size="sm">
              View
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};
