import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="w-full bg-white shadow-md">
      <div className="footer flex justify-between items-center px-4 py-3">
        <Link href="/home">
          <Image src="/hut.png" alt="Home" width={24} height={24} className="h-6 w-6" />
        </Link>

        <Link href="/map">
          <Image src="/map.png" alt="Map" width={24} height={24} className="h-6 w-6" />
        </Link>

        <Link href="/complaint">
          <div className="border border-black bg-black rounded-full p-2">
            <Image src="/pen.png" alt="Raise Complaint" width={28} height={28} className="h-7 w-7 invert" />
          </div>
        </Link>

        <Link href="/community">
          <Image src="/group.png" alt="Community" width={28} height={28} className="h-7 w-7" />
        </Link>

        <Link href="/profile">
          <Image src="/person.png" alt="Profile" width={24} height={24} className="h-6 w-6" />
        </Link>
      </div>
    </div>
  );
};

export default Footer;
