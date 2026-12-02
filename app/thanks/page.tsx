"use client";

import Link from "next/link";
import { Check, LogIn, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ThanksContent() {
  const searchParams = useSearchParams();
  const emailParam = searchParams ? searchParams.get("email") : null;
  // Default to the provided example if no email is found, or leave empty based on preference.
  const email = emailParam ? emailParam : "";

  const accessLink = `https://amz-rewards.lovable.app/auth?email=${encodeURIComponent(email)}`;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 bg-gradient-to-b from-sky-100 via-white to-gray-50 relative overflow-hidden font-sans">
      {/* Subtle cloud background effect */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1534088568595-a066f410cbda?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" 
        style={{ mixBlendMode: 'multiply' }}
      />
      
      <div className="z-10 flex flex-col items-center w-full max-w-[480px] text-center bg-white/60 sm:bg-white/80 backdrop-blur-xl sm:shadow-2xl rounded-[2.5rem] p-6 sm:p-12 md:border border-white/60 transition-all">
        {/* Checkmark Icon */}
        <div className="flex items-center justify-center w-24 h-24 bg-[#23aa3a] rounded-full shadow-[0_0_40px_rgba(35,170,58,0.4)] mb-6">
          <Check className="w-12 h-12 text-white" strokeWidth={4} />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-black text-[#23aa3a] tracking-tight mb-8">
          THANK YOU!
        </h1>

        {/* Subtitle */}
        <div className="text-[#1a1a1a] text-lg mb-8 space-y-1.5">
          <p className="font-medium">Your order has been confirmed.</p>
          <p className="font-extrabold">Heaven has reserved your access.</p>
        </div>

        <div className="text-[#4a4a4a] text-[15px] font-medium leading-relaxed mb-10 w-full px-4">
          <p>Choose one of the options below to access your content</p>
          <p>or get in touch with our support team.</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col w-full gap-4">
          <Link
            href={accessLink}
            className="flex items-center justify-center w-full gap-2 px-6 py-4 text-[17px] font-bold text-white transition-transform bg-[#23aa3a] rounded-xl hover:bg-[#1e9632] hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
          >
            <LogIn className="w-5 h-5 -scale-x-100" />
            Access My Content
          </Link>

          <Link
            href="mailto:fac.seveninfo@gmail.com"
            className="flex items-center justify-center w-full gap-2 px-6 py-4 text-[17px] font-bold text-[#23aa3a] transition-transform bg-white border-2 border-[#23aa3a] rounded-xl hover:bg-green-50 hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
          >
            <Mail className="w-5 h-5" />
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ThanksPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sky-50" />}>
      <ThanksContent />
    </Suspense>
  );
}