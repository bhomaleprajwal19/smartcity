"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Footer from "@/components/Footer";
import Link from "next/link";
export default function History() {
  const { data: session } = useSession();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!session) return;

    async function fetchForms() {
      try {
        const response = await fetch("/api/usercomplaint", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: session.user.email }), // Pass session email here
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch forms: ${response.statusText}`);
        }

        const data = await response.json();
        setForms(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchForms();
  }, [session]);

  if (!session) return <div>Please log in to view your forms.</div>;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="w-full h-screen md:w-[50%] md:mx-auto bg-slate-50">
     <div className="h-[88vh] ">
     <div className="flex items-center">
            <Link href="/community">
              <img
                src="https://cdn-icons-png.freepik.com/256/5467/5467806.png?semt=ais_hybrid"
                alt="back to community"
                className="h-10 w-10"
              />
            </Link>
            <h1 className="text-2xl font-bold ml-14">Your Complaints</h1>
          </div>

     {forms.length > 0 ? (
        forms.map((form) => (
          <div className="bg-slate-300 m-2 rounded-xl p-2" key={form._id}>
            <p><span className="text-base mx-2 font-bold">Category:</span>{form.category}</p>
            <p><span className="text-base mx-2 font-bold">Problem:</span>{form.problem}</p>
            <p><span className="text-base mx-2 font-bold">Area:</span>{form.area}</p>
            <p><span className="text-base mx-2 font-bold">Sector:</span>{form.sector}</p>
            <p><span className="text-base mx-2 font-bold">Description</span>{form.description}</p>
            <p><span className="text-base mx-2 font-bold">Votes for this problem:</span>{form.upvotes}</p>
            <small className="text-green-500" > <span className=" mx-2 font-bold">Submitted on:</span> {new Date(form.date).toLocaleDateString()}</small>
          </div>
        ))
      ) : (
        <div>No forms found.</div>
      )}
    </div>
    <div className="footer">
   <Footer />
    </div>
    </div> 
  );
}
