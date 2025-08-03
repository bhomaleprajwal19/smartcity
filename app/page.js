import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="bg-green-500 min-h-screen relative w-screen">
        {/* Welcome Text */}
        <div className="text flex text-3xl font-extrabold justify-center pt-48 md:pt-60 text-white">
          Welcome to Smart City
        </div>

        {/* Arrow Button */}
        <Link href="/login" >
          <div className="arrow flex justify-center mt-36 border rounded-full w-fit p-3 hover:border-black cursor-pointer absolute left-[50%] translate-x-[-50%]">
            <Image
              src="/right-arrow.png"
              alt="Let's go"
              width={40}
              height={40}
            />
          </div>
        </Link>
      </div>
    </>
  );
}
