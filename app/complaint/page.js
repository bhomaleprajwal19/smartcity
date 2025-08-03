"use client";

import React, { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import axios from "axios";
import { useSession } from "next-auth/react";

const Complaint = () => {
  const { data: session, status } = useSession();
  const [imagePreview, setImagePreview] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "",
    img: "",
    problem: "",
    area: "",
    sector: "",
    description: "",
    date: "",
    upvotes: "0",
    email: "",
    status:"Pending" // Leave this empty initially
  });

  // Set the email field if it's empty (to avoid changes)
  useEffect(() => {
    if (session?.user?.email && !form.email) {
      setForm((prevForm) => ({
        ...prevForm,
        email: session.user.email,
      }));
    }
  }, [session, form.email]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('api/forms', form);
      console.log(response.data); // Debug log
    } catch (error) {
      console.error('Form submission failed:', error);
    }
    console.log('Form submission started', form); // Debug log
    setImagePreview(null);
    setForm({
      name: "",
      category: "",
      img: "",
      problem: "",
      area: "",
      sector: "",
      description: "",
      date: "",
      email: session?.user?.email || "",
      status:"Pending" // Retain email
    });
  };

  return (
    <div className="w-screen md:mx-auto md:w-1/2">
      <div className="bg-slate-50 min-h-screen text-black flex flex-col justify-center">
        <h2 className="heading font-bold text-2xl mx-2 text-green-600">
          Raise Your Complaint
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          {/* Name Input */}
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            placeholder="Enter your name"
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />

          {/* Category Select */}
          <label
            htmlFor="countries"
            className="block text-sm font-medium text-black mx-2"
          >
            Select a category
          </label>
          <select
            id="countries"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          >
            <option value="" disabled>
              Categories
            </option>
            <option value="Infrastructure Issues">Infrastructure Issues</option>
            <option value="Waste Management">Waste Management</option>
            <option value="Water and Sanitation">Water and Sanitation</option>
            <option value="Public Transportation">Public Transportation</option>
            <option value="Environment and Pollution">Environment and Pollution</option>
            <option value="Safety and Security">Safety and Security</option>
            <option value="Health and Hygiene">Health and Hygiene</option>
            <option value="Other Issues">Other Issues</option>
          </select>

          {/* Image Upload */}
          <input
            type="text" // Change to file in production to allow image upload
            name="img"  // Change to file in production to allow image upload    
            placeholder="Upload an image"
            value={form.img}
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />

          {/* Problem Details */}
          <input
            type="text"
            name="problem"
            placeholder="Problem"
            value={form.problem}
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />
          <input
            type="text"
            name="area"
            placeholder="Area"
            value={form.area}
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />
          <input
            type="text"
            name="sector"
            placeholder="Sector"
            value={form.sector}
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-20 w-full rounded-2xl px-2 my-2"
          ></textarea>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="rounded-xl h-12 text-gray-300 dark:bg-gray-700 dark:border-gray-600 px-2 dark:placeholder-gray-300 w-full"
          />
          
          {/* Email Input */}
          <input
            type="text"
            name="email"
            value={form.email}
            readOnly
            className="dark:bg-gray-700 text-gray-300 dark:border-gray-600 dark:placeholder-gray-300 h-12 w-full rounded-2xl px-2 my-2"
          />
          
          {/* Submit Button */}
          <button
            type="submit"
            className="bg-green-500 h-10 mx-auto w-32 text-lg font-bold hover:bg-green-600 rounded-2xl px-2 my-2"
          >
            Submit
          </button>
        </form>
      </div>

      <div className="footer bottom-0 w-full sticky m-0">
        <Footer />
      </div>
    </div>
  );
};

export default Complaint;
