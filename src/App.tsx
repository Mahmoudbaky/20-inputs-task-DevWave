import React, { useState } from "react";
import { AlertCircle, CheckCircle, Send } from "lucide-react";
import { formFields } from "@/lib/constants";
import { validateField } from "@/lib/utils";
import type { FormData, FormErrors, TouchedFields } from "./types";

const DynamicForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(
    formFields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Generic handler for all inputs
  const handleChange = (fieldName: string, value: string): void => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    // Real-time validation
    const field = formFields.find((f) => f.name === fieldName);
    if (field) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleBlur = (fieldName: string): void => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
  };

  const handleSubmit = (): void => {
    const newErrors: FormErrors = {};
    formFields.forEach((field) => {
      const error = validateField(field, formData[field.name]);
      if (error) newErrors[field.name] = error;
    });

    setErrors(newErrors);
    setTouched(formFields.reduce((acc, f) => ({ ...acc, [f.name]: true }), {}));

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log("Form submitted:", formData);
    }
  };

  const resetForm = (): void => {
    setSubmitted(false);
    setFormData(
      formFields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
    );
    setErrors({});
    setTouched({});
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Success!</h2>
          <p className="text-gray-600 mb-6">
            Your form has been submitted successfully.
          </p>
          <button
            onClick={resetForm}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Dynamic Form Challenge
            </h1>
            <p className="text-gray-600">
              A smart, type-safe solution using arrays and one validation
              function for 20 fields! 🚀
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Map through fields array to generate all inputs dynamically */}
              {formFields.map((field) => {
                const hasError = touched[field.name] && errors[field.name];

                return (
                  <div
                    key={field.name}
                    className={field.type === "textarea" ? "md:col-span-2" : ""}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {field.label}
                      {field.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        value={formData[field.name]}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        onBlur={() => handleBlur(field.name)}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                          hasError ? "border-red-500" : "border-gray-300"
                        }`}
                        rows={4}
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={formData[field.name]}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        onBlur={() => handleBlur(field.name)}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                          hasError ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    )}

                    {hasError && (
                      <div className="flex items-center mt-2 text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors[field.name]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t">
              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Form
              </button>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">
              💡 The Smart Trick (TypeScript Edition):
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✅ All 20 fields defined in ONE typed array</li>
              <li>✅ ONE generic validation function with type safety</li>
              <li>✅ Fields generated dynamically with map()</li>
              <li>✅ Full TypeScript type checking and IntelliSense</li>
              <li>✅ Minimal, reusable, maintainable code</li>
              <li>✅ Catch errors at compile time, not runtime!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicForm;
