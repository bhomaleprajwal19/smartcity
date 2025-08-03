"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

const FetchComplaint = ({ id }) => {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForm = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/forms/${id}`); // Fetch a single form by ID
        if (!response.ok) {
          throw new Error("Failed to fetch form");
        }
        const data = await response.json();
        setForm({ ...data, upvoted: false }); // Initialize upvoted state for the form
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <>
      <div className="complaint h-screen bg-slate-50 w-full md:w-[50%] md:mx-auto p-4">
        <div className="h-[88vh]">
          {form ? (
            <div>
              <div className="flex items-center">
                <Link href="/community">
                  <img
                    src="https://cdn-icons-png.freepik.com/256/5467/5467806.png?semt=ais_hybrid"
                    alt="back to community"
                    className="h-10 w-10"
                  />
                </Link>
                <h1 className="text-2xl font-bold ml-14">Complaint</h1>
              </div>
              <h2 className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Name:</span> {form.name || "N/A"}
              </h2>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Problem:</span> {form.problem || "N/A"}
              </p>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Status:</span> {form.status || "N/A"}
              </p>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Area:</span> {form.area || "N/A"}
              </p>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Sector:</span> {form.sector || "N/A"}
              </p>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Description:</span> {form.description || "N/A"}
              </p>
              <p className="bg-slate-300 m-2 p-2 rounded-xl">
                <span className="font-bold">Date of Complaint:</span>{" "}
                {form.date || "Not available"}
              </p>
            </div>
          ) : (
            <p>No form found</p>
          )}
        </div>
      </div>
     
    </>
  );
};

export default FetchComplaint;

