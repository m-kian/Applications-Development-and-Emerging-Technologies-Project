import { useState } from "react";

export default function useForm(initialValues) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Reset form
  const resetForm = () => {
    setForm(initialValues);
    setError("");
  };

  return {
    form,
    setForm,
    error,
    setError,
    handleChange,
    resetForm,
  };
}
