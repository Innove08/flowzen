import { create } from "zustand";
import { FormState, Form, CreateFormData } from "@/types";
import {
  getFormsListAPI,
  getFormByIdAPI,
  createFormAPI,
  updateFormAPI,
  deleteFormAPI,
} from "@/services/mockApi";

export const useFormStore = create<FormState>((set) => ({
  forms: [],
  currentForm: null,
  isLoading: false,
  error: null,

  fetchForms: async () => {
    set({ isLoading: true, error: null });
    try {
      const forms = await getFormsListAPI();
      set({ forms, isLoading: false });
    } catch (error) {
      set({ error: "Failed to fetch forms", isLoading: false });
    }
  },

  fetchFormById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const form = await getFormByIdAPI(id);
      set({ currentForm: form, isLoading: false });
    } catch (error) {
      set({ error: "Failed to fetch form", isLoading: false });
    }
  },

  createForm: async (data: CreateFormData) => {
    set({ isLoading: true, error: null });
    try {
      const form = await createFormAPI(data);
      set((state) => ({
        forms: [...state.forms, form],
        currentForm: form,
        isLoading: false,
      }));
      return form;
    } catch (error) {
      set({ error: "Failed to create form", isLoading: false });
      throw error;
    }
  },

  updateForm: async (id: string, data: Partial<Form>) => {
    set({ isLoading: true, error: null });
    try {
      const updatedForm = await updateFormAPI(id, data);
      set((state) => ({
        forms: state.forms.map((f) => (f.id === id ? updatedForm! : f)),
        currentForm: state.currentForm?.id === id ? updatedForm : state.currentForm,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: "Failed to update form", isLoading: false });
    }
  },

  deleteForm: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await deleteFormAPI(id);
      set((state) => ({
        forms: state.forms.filter((f) => f.id !== id),
        currentForm: state.currentForm?.id === id ? null : state.currentForm,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: "Failed to delete form", isLoading: false });
    }
  },
}));
