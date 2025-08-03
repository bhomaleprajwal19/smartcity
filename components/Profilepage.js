"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const ProfilePage = ({ username }) => {
  
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.push('/login');
    }
  }, [session]);

  return (
    <div className="w-full h-screen md:w-1/2 mx-auto bg-slate-100 pb-2">
      <div className="relative h-screen">
        {/* Header Section */}
        <div
          className="bg-cover bg-center px-12 justify-around bg-green-600 h-1/3 rounded-b-3xl flex items-center text-white font-bold text-lg"
          style={{ backgroundImage: "url('bg-green.jpg')" }}
        > 
          <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" className="w-20 h-20 rounded-full mr-2" />
          <span className="text-2xl">{session?.user?.name || username}</span>
        </div>

        {/* Popup Section */}
        <div className="popup bg-gray-300 pb-10 h-3/5 w-5/6 absolute z-10 left-1/2 top-56 transform -translate-x-1/2 -translate-y-16 rounded-xl mt-5 shadow-lg">
          <div className="top flex justify-around m-2 border-b pb-2 border-b-black">
            <Link href="/home">
              <img src="back-to-home.png" alt="" className="back h-8 w-8 hover:scale-110 hover:cursor-pointer" />
            </Link>
           <Link href="/history"> <img src="history.png" alt="" className="history h-8 w-8 hover:scale-110 hover:cursor-pointer" /> </Link>
            <img src="alarm.png" alt="" className="notification h-8 w-8 transition-opacity hover:scale-110 hover:cursor-pointer" />
            <img
              src="logout.png"
              alt=""
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="logout h-8 w-8 hover:scale-110 hover:cursor-pointer"
            />
          </div>
          <div className="resolved items-center flex flex-col gap-2 justify-center">
            <h2 className="text-lg font-bold">Resolved Issues</h2>
          </div>
        </div>

        {/* Footer Section */}
        <div className="down h-[66%] bg-slate-100 flex  justify-center items-end pb-5 relative">
          <Link href="/info" className="bg-green-500 hover:bg-green-600 absolute bottom-2 md:bottom-0 font-bold px-8 py-3 rounded-xl border text-white">
          <button>
            Edit Profile
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
