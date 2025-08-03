"use client";
import React, { useState, useEffect } from 'react';
import Footer from '@/components/Footer';
import Link from 'next/link';
const Community = () => {
  const [forms, setForms] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Get the list of forms user has already voted for (stored in local storage)
  const getUserVotes = () => {
    const votes = localStorage.getItem('userVotes');
    return votes ? JSON.parse(votes) : [];
  };

  // Store the list of forms user has voted for (in local storage)
  const storeUserVotes = (votes) => {
    localStorage.setItem('userVotes', JSON.stringify(votes));
  };

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const response = await fetch('/api/forms');
        if (!response.ok) {
          throw new Error('Failed to fetch forms');
        }
        const data = await response.json();
        setForms(data.map(form => ({ ...form, upvoted: false }))); // Initialize upvoted state for each form
      } catch (err) {
        setError(err.message);
      }
    };

    fetchForms();
  }, []); // This will only run once, on component mount

  // Filter forms based on the search term
  const filteredForms = forms.filter(form =>
    form.problem.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const sortedForms = filteredForms.sort((a, b) => b.upvotes - a.upvotes);

  const upvotedImage = "upvote1.png"; // Image when the user has voted
  const notUpvotedImage = "upvote2.png"; // Image when the user hasn't voted

  const handleToggle = async (id) => {
    // Get the list of forms the user has already voted for
    const userVotes = getUserVotes();

    // Check if the user has already voted on this form
    if (userVotes.includes(id)) {
      setError('You have already voted on this form.');
      return; // Don't allow voting again
    }

    // Optimistically update the state
    setForms((prevForms) =>
      prevForms.map((form) =>
        form._id === id ? { ...form, upvoted: true } : form
      )
    );

    try {
      const form = forms.find(f => f._id === id); // Find the form to update
      const newUpvotes = form.upvoted ? form.upvotes - 1 : form.upvotes + 1;

      const response = await fetch(`/api/forms/${id}/upvote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ upvotes: newUpvotes }),
      });

      if (!response.ok) {
        throw new Error('Failed to update upvote count');
      }

      const data = await response.json();

      // Update the local state with the new upvote count
      setForms((prevForms) =>
        prevForms.map((form) =>
          form._id === id
            ? { ...form, upvotes: data.upvotes, upvoted: true }
            : form
        )
      );

      // Store the form ID in the user's votes list
      const updatedVotes = [...userVotes, id];
      storeUserVotes(updatedVotes);

    } catch (error) {
      setError('Something went wrong. Please try again.');
      console.error(error.message);
    }
  };

  return (
    <div className="w-full md:w-[50%] mx-auto bg-slate-50">
      <div className="h-screen flex flex-col">
        <h1 className="text-2xl font-bold mx-auto mt-5 text-green-600">Community</h1>
        <button className="bg-slate-300 text-green-600 rounded-3xl p-2 mt-5 font-bold hover:underline hover:scale-105">
          <Link href="/chat">Chat</Link>
        </button>
        <div className="search flex relative mt-8 mb-4 mx-5">
          <input
            type="text"
            placeholder="Search.."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-300 pr-16 pl-2 rounded-3xl h-10"
          />
          <button className="search-button absolute right-0 mt-1.5 pr-2" type="submit">
            Search
          </button>
        </div>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <div className="complaints bg-slate-50 overflow-scroll overflow-y-auto overflow-x-hidden h-full">
          <ul>
            {sortedForms.map((form) => (
              <li key={form._id || form.id}>
                <div className="complaint bg-slate-300 m-2 mx-5 p-5 rounded-3xl flex">
                  <div className="info w-[90%]">
                    <h2 className="text-xl font-bold">{form.problem}</h2>
                    <p>Category: {form.category}</p>
                    <p>Sector No. {form.sector}</p>
                    <p>Complaint Date: {form.date}</p>
                    <p>Status:{form.status}</p>
                    <div className="flex items-center">
                      <img
                        onClick={() => handleToggle(form._id)}
                        src={form.upvoted ? upvotedImage : notUpvotedImage}
                        alt={form.upvoted ? "Upvoted" : "Not Upvoted"}
                        className="h-5 w-5 hover:scale-110 hover:cursor-pointer mt-2 mx-1"
                      />
                      <span className="ml-2 mt-2.5">{form.upvotes}</span>
                    </div>
                  </div>
                  <div className="btn">
                    <Link href={`view/${form._id}`}>
                    <button  className="bg-slate-300 text-green-600 rounded-3xl p-2 mt-7 font-bold hover:underline hover:scale-105">
                      View
                    </button></Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer bottom-0 w-full sticky m-0">
        <Footer />
      </div>
    </div>
  );
};

export default Community;
