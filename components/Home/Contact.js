"use client";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
const ContactForm = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_jaup7uq",
        "template_egwh5hx",
        form.current,
        "7Va1DlosJoyyhoRRK"
      )
      .then(
        (result) => {
          console.log(result.text);
          console.log("message sent");
          toast.success("Successfully submitted form");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <form
      ref={form}
      onSubmit={sendEmail}
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700">
          Name
        </label>
        <input
          type="text"
          name="user_name"
          id="name"
          className="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">
          Email
        </label>
        <input
          type="email"
          name="user_email"
          id="email"
          className="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="message" className="block text-gray-700">
          Message
        </label>
        <textarea
          name="message"
          id="message"
          className="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="5"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-[#0b4e9d] via-[#1266cb] to-[#0f85df]   text-white py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Send Message
      </button>
      <Toaster
        position="bottom-center" // Positions the toast at the bottom-center
        reverseOrder={false}
      />
    </form>
  );
};

export default ContactForm;
