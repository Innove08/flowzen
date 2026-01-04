import { useFormStore } from "@/store/formStore";

export const useForms = () => {
  const {
    forms,
    currentForm,
    isLoading,
    error,
    fetchForms,
    fetchFormById,
    createForm,
    updateForm,
    deleteForm,
  } = useFormStore();
  
  return {
    forms,
    currentForm,
    isLoading,
    error,
    fetchForms,
    fetchFormById,
    createForm,
    updateForm,
    deleteForm,
  };
};
