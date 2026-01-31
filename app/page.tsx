"use client";
import Image from "next/image";

import { User, Key, LogIn, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-yellow-800 via-yellow-700 to-emerald-700 px-4">

<Image
  src="/logo.png"
  alt="Cricbet99"
  width={300}
  height={100}
  className="mx-auto my-4"
/>


      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-lg shadow-xl p-6 text-center">
        {/* Title */}
        <h1 className="text-2xl font-bold text-yellow-800 mb-6 flex items-center justify-center gap-2">
          LOGIN <span>👇</span>
        </h1>

        {/* Username */}
        <div className="mb-4 text-left">
          <div className="relative">
            <input
              type="text"
              placeholder="User Name"
              className="w-full border rounded-md px-10 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-700"
            />
            <User className="absolute right-3 top-2.5 h-5 w-5 text-black" />
          </div>
          <p className="text-red-500 text-xs mt-1">Required</p>
        </div>

        {/* Password */}
        <div className="mb-5 text-left">
          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-md px-10 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-700"
            />
            <Key className="absolute right-3 top-2.5 h-5 w-5 text-black" />
          </div>
          <p className="text-red-500 text-xs mt-1">Required</p>
        </div>

        {/* Login Button */}
<button
  type="button"
  onClick={() => {
    window.open(
      process.env.NEXT_PUBLIC_WPL_LINK,
      "_blank",
      "noopener,noreferrer"
    );
  }}
  className="w-full bg-yellow-800 text-white py-2 rounded-md flex items-center justify-center gap-2 hover:bg-yellow-900 transition"
>
  Login <LogIn size={18} />
</button>

        {/* Demo Login */}
        <button type="button"
  onClick={() => {
    window.open(
      process.env.NEXT_PUBLIC_WPL_LINK,
      "_blank",
      "noopener,noreferrer"
    );
  }}
        className="w-full mt-3 bg-yellow-800 text-white py-2 rounded-md flex items-center justify-center gap-2 hover:bg-yellow-900 transition">
          Login with Demo ID <ArrowRight size={18} />
        </button>

        {/* OR */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Info */}
        <p className="text-sm mb-3">
          Get Your Ready-Made ID From Whatsapp
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 mb-4">
          <div className="flex flex-col items-center">
            💎
            <span>Diamond Upgrade</span>
          </div>
          <div className="flex flex-col items-center">
            👤
            <span>1 to 1 Support</span>
          </div>
          <div className="flex flex-col items-center">
            ⚡
            <span>24/7 Instant Withdraw</span>
          </div>
        </div>

        {/* WhatsApp */}


<a
  href={process.env.NEXT_PUBLIC_WP_LINK}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center gap-3 bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 transition"
>
  <FaWhatsapp size={20} />
  WHATSAPP NOW
</a>



        {/* reCAPTCHA */}
        <p className="text-[11px] text-gray-500 mt-4">
          This site is protected by reCAPTCHA and the Google
          <br />
          <span className="text-blue-600 cursor-pointer">
            Privacy Policy
          </span>{" "}
          and{" "}
          <span className="text-blue-600 cursor-pointer">
            Terms of Service
          </span>{" "}
          apply.
        </p>


        {/* Socials */}
<div className="flex justify-center gap-6 mt-4">
  <a
    href={process.env.NEXT_PUBLIC_WP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-pink-600 font-semibold hover:underline"
  >
   <FaInstagram/>
    INSTAGRAM
  </a>

  <a
    href={process.env.NEXT_PUBLIC_WP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-blue-500 font-semibold hover:underline"
  >
       <FaTelegram />
    TELEGRAM
  </a>
</div>
      </div>
    </div>
  );
}
