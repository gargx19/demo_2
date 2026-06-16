import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useId, useState } from "react";

function validate(fields, values) {
  const errors = {};

  fields.forEach((field) => {
    const value = values[field.name]?.trim?.() ?? "";
    if (field.required && !value) errors[field.name] = `${field.label} is required`;
    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "Enter a valid email address";
    }
    if (field.kind === "phone" && value && value.replace(/\D/g, "").length < 10) {
      errors[field.name] = "Enter a valid phone number";
    }
  });

  return errors;
}

export default function ContactForm({
  title,
  description,
  fields,
  submitLabel = "Submit",
  successMessage = "Your request has been submitted.",
  compact = false,
  successModal = false,
}) {
  const initialValues = Object.fromEntries(fields.map((field) => [field.name, field.defaultValue || ""]));
  const formId = useId();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(fields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setValues(initialValues);
    }, 520);
  };

  return (
    <div className={`premium-card ${compact ? "p-5" : "p-6 sm:p-8"}`}>
      {(title || description) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-semibold text-white">{title}</h2>}
          {description && <p className="mt-2 text-sm leading-6 text-white/62">{description}</p>}
        </div>
      )}
      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        {fields.map((field) => {
          const inputId = `${formId}-${field.name}`;
          return (
          <label key={field.name} htmlFor={inputId} className={field.full ? "sm:col-span-2" : ""}>
            <span className="mb-2 block text-sm font-medium text-white/72">{field.label}</span>
            {field.type === "select" ? (
              <select
                id={inputId}
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                disabled={field.disabled}
                className="form-field"
                aria-invalid={Boolean(errors[field.name])}
              >
                <option value="">Select</option>
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={inputId}
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                disabled={field.disabled}
                rows={4}
                className="form-field resize-none"
                placeholder={field.placeholder}
                aria-invalid={Boolean(errors[field.name])}
              />
            ) : (
              <input
                id={inputId}
                type={field.type || "text"}
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                disabled={field.disabled}
                className="form-field"
                placeholder={field.placeholder}
                aria-invalid={Boolean(errors[field.name])}
              />
            )}
            {errors[field.name] && (
              <motion.span className="mt-1 block text-xs text-coral" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                {errors[field.name]}
              </motion.span>
            )}
          </label>
        );
        })}
        <button type="submit" className="btn-primary shine mt-2 w-full justify-center sm:col-span-2" disabled={submitting}>
          {submitting ? "Submitting..." : submitLabel}
        </button>
      </form>
      <AnimatePresence>
        {success && successModal && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/78 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="max-w-md rounded-[28px] border border-mint/25 bg-night p-8 text-center shadow-glow"
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, index) => (
                  <motion.span
                    key={index}
                    className="absolute h-1.5 w-1.5 rounded-full bg-aureate"
                    style={{ left: `${10 + index * 7}%`, top: "48%" }}
                    initial={{ opacity: 0, y: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 0], y: [-4, -48 - (index % 4) * 12], x: (index % 2 ? 1 : -1) * (18 + index * 2), scale: [0.8, 1.2, 0.5] }}
                    transition={{ duration: 1.4, delay: index * 0.035 }}
                  />
                ))}
              </div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-mint/35 bg-mint/12 text-mint">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-white">Thank you!</h3>
              <p className="mt-3 text-sm leading-7 text-white/68">{successMessage}</p>
              <button type="button" className="btn-primary shine mt-6 w-full justify-center" onClick={() => setSuccess(false)}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
        {success && !successModal && (
          <motion.div
            className="mt-5 flex items-center gap-3 rounded-2xl border border-mint/30 bg-mint/10 p-4 text-sm text-mint"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
          >
            <CheckCircle2 size={19} /> {successMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
