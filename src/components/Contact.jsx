
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../services/api";

function Field({
  as: Tag = "input",
  label,
  name,
  formik,
  className = "",
  ...props
}) {
  return (
    <div className="min-w-0">
      <div className="relative">
        <Tag
          {...props}
          {...formik.getFieldProps(name)}
          placeholder=" "
          aria-label={label}
          aria-required="true"
          className={`peer block w-full border-1 border-[#D5B9A9] rounded-xl px-2 py-2 bg-transparent outline-none focus:border-[#70282B] ${className}`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 hidden text-gray-500 peer-placeholder-shown:block"
        >
          {label} <span className="text-[#7A1F2B]">*</span>
        </span>
      </div>

      {formik.touched[name] && formik.errors[name] && (
        <p className="text-red-600 text-sm mt-1">
          {formik.errors[name]}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .required("Name is required"),

      email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),

      subject: Yup.string()
        .required("Subject is required"),

      message: Yup.string()
        .trim()
        .min(10, "Message must be at least 10 characters")
        .required("Message is required"),
    }),

    onSubmit: async (values, { resetForm, setSubmitting }) => {
      setStatus({
        type: "",
        message: "",
      });

      try {
        const response = await api.post("/leads", values);

        setStatus({
          type: "success",
          message:
            response.data.message ||
            "Your enquiry has been submitted successfully!",
        });

        resetForm();
      } catch (error) {
        console.error("Contact form error:", error);

        setStatus({
          type: "error",
          message:
            error.response?.data?.message ||
            "Unable to submit your enquiry. Please try again.",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="mx-auto w-full max-w-[450px] md:max-w-[560px] lg:max-w-[450px]">
      <form
        onSubmit={formik.handleSubmit}
        noValidate
        className="border-2 border-[#6B2529]/40 rounded-3xl md:rounded-[35px] p-4 sm:p-6 md:p-9 lg:p-6 xl:p-9 shadow-sm"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2 mb-2">
          <Field
            formik={formik}
            name="name"
            label="Your Name"
            type="text"
          />

          <Field
            formik={formik}
            name="email"
            label="Your Email"
            type="email"
          />
        </div>

        <div className="mb-2">
          <Field
            formik={formik}
            name="subject"
            label="Subject"
            type="text"
          />
        </div>

        <div className="mb-2">
          <Field
            formik={formik}
            name="message"
            label="Your Message"
            as="textarea"
            rows={5}
            className="resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="w-full bg-[#70282B] text-white py-2 rounded-full text-lg hover:bg-[#541C20] transition duration-300 disabled:opacity-60"
        >
          {formik.isSubmitting
            ? "Sending..."
            : "Send Message →"}
        </button>

        {status.message && (
          <p
            role="status"
            className={`mt-3 text-center text-sm ${
              status.type === "success"
                ? "text-green-700"
                : "text-red-600"
            }`}
          >
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
}
