"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useFormStore } from "@/store/formStore";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormSchema, AIBehavior } from "@/types";

export default function CreateFormPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { createForm, isLoading } = useFormStore();
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [schemaJson, setSchemaJson] = useState(JSON.stringify({
    fields: [
      {
        id: "name",
        name: "name",
        type: "text",
        label: "What's your name?",
        required: true
      },
      {
        id: "email",
        name: "email",
        type: "email",
        label: "What's your email?",
        required: true
      }
    ]
  }, null, 2));
  const [schemaError, setSchemaError] = useState("");
  
  const [tone, setTone] = useState<"friendly" | "professional" | "casual" | "formal">("friendly");
  const [maxQuestions, setMaxQuestions] = useState(5);
  const [greeting, setGreeting] = useState("Hello! I have a few questions for you.");
  const [thanksMessage, setThanksMessage] = useState("Thank you! We've received your responses.");
  const [clarifyAmbiguous, setClarifyAmbiguous] = useState(true);
  const [allowSkipping, setAllowSkipping] = useState(true);
  const [collectEmail, setCollectEmail] = useState(true);
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);
  
  if (!isAuthenticated) {
    return null;
  }
  
  const validateSchema = (): boolean => {
    try {
      const parsed = JSON.parse(schemaJson);
      if (!parsed.fields || !Array.isArray(parsed.fields)) {
        setSchemaError("Schema must have a 'fields' array");
        return false;
      }
      setSchemaError("");
      return true;
    } catch (e) {
      setSchemaError("Invalid JSON format");
      return false;
    }
  };
  
  const handleNext = () => {
    if (currentStep === 1 && (!formName.trim() || !formDescription.trim())) {
      return;
    }
    if (currentStep === 2 && !validateSchema()) {
      return;
    }
    setCurrentStep(currentStep + 1);
  };
  
  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };
  
  const handleSubmit = async () => {
    try {
      const schema: FormSchema = JSON.parse(schemaJson);
      const aiBehavior: AIBehavior = {
        tone,
        maxQuestions,
        greeting,
        thanksMessage,
        clarifyAmbiguousAnswers: clarifyAmbiguous,
        allowSkipping,
        collectEmail,
      };
      
      const newForm = await createForm({
        name: formName,
        description: formDescription,
        schema,
        aiBehavior,
      });
      
      router.push(`/forms/${newForm.id}`);
    } catch (err) {
      console.error("Failed to create form:", err);
    }
  };
  
  const steps = [
    { number: 1, title: "Basic Info" },
    { number: 2, title: "Schema" },
    { number: 3, title: "AI Behavior" },
    { number: 4, title: "Test" },
  ];
  
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Create New Form</h1>
          <p className="text-secondary">
            Build your conversational form in a few simple steps
          </p>
        </div>
        
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step.number
                        ? "bg-accent text-white"
                        : "bg-surface text-secondary border border-border"
                    }`}
                  >
                    {step.number}
                  </div>
                  <span className={`text-sm mt-2 ${
                    currentStep >= step.number ? "text-primary" : "text-secondary"
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    currentStep > step.number ? "bg-accent" : "bg-border"
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-primary mb-4">
                Basic Information
              </h2>
              <Input
                label="Form Name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g., Customer Feedback Survey"
                required
              />
              <Textarea
                label="Form Description"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="What is this form for?"
                rows={4}
                required
              />
            </div>
          )}
          
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-primary mb-4">
                Form Schema (JSON)
              </h2>
              <Textarea
                label="Schema Definition"
                value={schemaJson}
                onChange={(e) => setSchemaJson(e.target.value)}
                error={schemaError}
                helperText="Define your form fields in JSON format"
                rows={15}
                className="font-mono text-sm"
              />
            </div>
          )}
          
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-primary mb-4">
                AI Behavior Configuration
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Conversation Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as any)}
                  className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="friendly">Friendly</option>
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="formal">Formal</option>
                </select>
              </div>
              
              <Input
                type="number"
                label="Maximum Questions"
                value={maxQuestions}
                onChange={(e) => setMaxQuestions(parseInt(e.target.value) || 5)}
                min={1}
                max={20}
              />
              
              <Input
                label="Greeting Message"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder="Hello! I have a few questions for you."
              />
              
              <Input
                label="Thank You Message"
                value={thanksMessage}
                onChange={(e) => setThanksMessage(e.target.value)}
                placeholder="Thank you! We've received your responses."
              />
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={clarifyAmbiguous}
                    onChange={(e) => setClarifyAmbiguous(e.target.checked)}
                    className="w-4 h-4 text-accent bg-surface border-border rounded focus:ring-accent"
                  />
                  <span className="text-sm text-primary">
                    Clarify ambiguous answers
                  </span>
                </label>
                
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={allowSkipping}
                    onChange={(e) => setAllowSkipping(e.target.checked)}
                    className="w-4 h-4 text-accent bg-surface border-border rounded focus:ring-accent"
                  />
                  <span className="text-sm text-primary">
                    Allow skipping questions
                  </span>
                </label>
                
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={collectEmail}
                    onChange={(e) => setCollectEmail(e.target.checked)}
                    className="w-4 h-4 text-accent bg-surface border-border rounded focus:ring-accent"
                  />
                  <span className="text-sm text-primary">
                    Collect email address
                  </span>
                </label>
              </div>
            </div>
          )}
          
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-primary mb-4">
                Review & Test
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-secondary mb-1">Form Name</h3>
                  <p className="text-primary">{formName}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-secondary mb-1">Description</h3>
                  <p className="text-primary">{formDescription}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-secondary mb-1">Tone</h3>
                  <p className="text-primary capitalize">{tone}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-secondary mb-1">Fields</h3>
                  <p className="text-primary">
                    {JSON.parse(schemaJson).fields.length} questions configured
                  </p>
                </div>
              </div>
              
              <div className="bg-bg border border-border rounded-lg p-4 mt-6">
                <p className="text-sm text-secondary">
                  Once created, you can test your conversational form and make adjustments before publishing.
                </p>
              </div>
            </div>
          )}
          
          <div className="flex justify-between mt-8">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              Previous
            </Button>
            
            <div className="flex space-x-3">
              <Button variant="secondary" onClick={() => router.push("/forms")}>
                Cancel
              </Button>
              
              {currentStep < 4 ? (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  disabled={
                    (currentStep === 1 && (!formName.trim() || !formDescription.trim())) ||
                    (currentStep === 2 && schemaError !== "")
                  }
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  isLoading={isLoading}
                >
                  Create Form
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
