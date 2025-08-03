"use client";
import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Footer from '@/components/Footer';

const Page = () => {
  const { data: session } = useSession();
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errorMessage, setErrorMessage] = useState(null);  // State for error message
  const [successMessage, setSuccessMessage] = useState(null);  // State for success message

    useEffect(() => {
      if (session) {
        setForm({
          name: session.user.name,  
          email: session.user.email,  
          phone:"",  
        });
      }
    }, [session]);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('form:', form);
   
  };

  return (
    <div className="bg-slate-50 w-full md:w-[50%] mx-auto">
      <div className="h-[88vh] flex flex-col">
        <h1 className="text-2xl font-bold mx-auto mt-5 text-black">Register</h1>
        {errorMessage && (
          <div className="text-red-500">{errorMessage}</div>
        )}
        {successMessage && (
          <div className="text-green-500">{successMessage}</div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center">
          <input
            type="text"
            value={form.name}
            onChange={handleChange}
            name="name"
            id="name"
            placeholder="Name"
            className="bg-white justify-center flex h-12 w-full rounded-3xl p-5 mt-5"
          />
          <input
            type="text"
            value={form.email}
            onChange={handleChange}
            name="email"
            id="email"
            placeholder="Email"
            className="bg-white justify-center flex h-12 w-full rounded-3xl p-5 mt-5"
          />
          
          <button
            type="submit"
            className="bg-green-600 justify-center flex h-14 w-full rounded-3xl px-5 pt-4 font-bold text-xl mt-5 text-white"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
};

export default Page;
