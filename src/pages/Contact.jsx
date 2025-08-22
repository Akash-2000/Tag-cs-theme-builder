import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-12 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* Title Section */}
        <h1 className="font-display text-4xl md:text-5xl font-bold text-center mb-4">
          Contact Us
        </h1>
        <p className="font-display text-lg text-muted-foreground text-center mb-8">
          Have questions or feedback? Fill out the form below and we’ll get back
          to you as soon as possible.
        </p>

        {/* Formik Form */}
        <Formik
          initialValues={{ name: "", email: "", message: "" }}
          validationSchema={Yup.object({
            name: Yup.string().required("Name is required"),
            email: Yup.string()
              .email("Invalid email address")
              .required("Email is required"),
            message: Yup.string()
              .min(10, "Message must be at least 10 characters")
              .required("Message is required"),
          })}
          onSubmit={(values, { resetForm }) => {
            console.log("Form Data:", values);
            alert("Message sent successfully!");
            resetForm();
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  className="block font-display text-sm mb-1"
                  htmlFor="name"
                >
                  Name
                </label>
                <Field
                  name="name"
                  type="text"
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your name"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  className="block font-display text-sm mb-1"
                  htmlFor="email"
                >
                  Email
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your email"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  className="block font-display text-sm mb-1"
                  htmlFor="message"
                >
                  Message
                </label>
                <Field
                  as="textarea"
                  name="message"
                  rows="4"
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Write your message..."
                />
                <ErrorMessage
                  name="message"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white font-display py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Contact;
