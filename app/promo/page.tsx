"use client";

import { useState, useEffect } from "react";
import JSConfetti from "js-confetti";
import { Trophy, Gift, PartyPopper, AlertTriangle } from "lucide-react";
import Logo from "@/components/logo";
import { useLayer } from "@/context/layer-provider";

export default function PromoPage() {
  const { promoLink } = useLayer();
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    if (hasSpun && timeLeft > 0) {
      const timerId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timerId);
    }
  }, [hasSpun, timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSpin = async () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);

    // Random rotations between 5 and 10 full circles + random offset
    const randomRotations = 5 + Math.random() * 5;
    const finalRotation = rotation + (randomRotations * 360) + Math.random() * 360;

    setRotation(finalRotation);

    // Wait for animation to finish (3s)
    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      const jsConfetti = new JSConfetti();
      jsConfetti.addConfetti();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Particles (Simulated with simple dots) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-blue-500 rounded-full opacity-50"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-red-500 rounded-sm opacity-50"></div>
        <div className="absolute bottom-10 left-1/4 w-2 h-2 bg-green-500 rounded-full opacity-50"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-yellow-500 rounded-full opacity-50"></div>
        <div className="absolute top-1/3 left-10 w-1.5 h-1.5 bg-purple-500 opacity-40"></div>
        <div className="absolute bottom-1/3 right-5 w-2 h-2 bg-pink-500 rounded-sm opacity-60"></div>
      </div>

      {/* Top Badge */}
      <div className="z-10 bg-yellow-400 text-black font-extrabold px-6 py-2 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.5)] mb-8 flex items-center gap-2 animate-bounce">
        <Trophy className="size-5" />
        <span>CUSTOMER #1000!</span>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-[2rem] p-8 w-full max-w-sm text-center shadow-2xl relative z-10 transition-all duration-500">

        {/* Amazon Logo */}
        <div className="flex flex-col items-center mb-6">
          <Logo width={150} height={50} />
        </div>

        {/* Text Content */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
          <span>🎉</span> Congratulations!
        </h1>
        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
          You are our <strong className="text-green-600">customer number 1000</strong> and have won the opportunity to spin the exclusive discount wheel.
        </p>

        {!hasSpun ? (
          /* Wheel View */
          <div className="animate-in fade-in zoom-in duration-500">
            {/* Wheel Container */}
            <div
              onClick={handleSpin}
              className="relative w-64 h-64 mx-auto mb-8 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            >
              {/* Pointer */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-red-600 drop-shadow-md"></div>

              {/* Wheel */}
              <div
                className="w-full h-full rounded-full border-4 border-yellow-400 shadow-xl overflow-hidden relative transition-transform duration-[3000ms] cubic-bezier(0.25, 0.1, 0.25, 1)"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  background: `conic-gradient(
                    #3b82f6 0% 14.28%, 
                    #ef4444 14.28% 28.56%, 
                    #22c55e 28.56% 42.84%, 
                    #a855f7 42.84% 57.12%, 
                    #eab308 57.12% 71.4%, 
                    #06b6d4 71.4% 85.68%, 
                    #64748b 85.68% 100%
                  )`
                }}
              >
              </div>

              {/* Center Button */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100 z-10">
                <span className="text-[10px] font-black pointer-events-none">SPIN</span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleSpin}
              disabled={isSpinning}
              className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transform transition-all active:scale-95 shadow-lg bg-yellow-400 hover:bg-yellow-500 text-gray-900 shadow-yellow-400/30"
            >
              <Gift className="size-5" />
              <span>SPIN THE WHEEL!</span>
            </button>
          </div>
        ) : (
          /* Result View - Replaces Wheel */
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Green Win Card */}
            <div className="bg-green-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-bl-full -mr-4 -mt-4"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/10 rounded-tr-full -ml-4 -mb-4"></div>

              <div className="flex items-center justify-center gap-2 mb-2">
                <PartyPopper className="size-5" />
                <span className="font-semibold text-sm">Incredible! You Won:</span>
              </div>
              <div className="text-5xl font-black mb-2 tracking-tighter">50% OFF</div>
              <div className="text-sm font-medium opacity-90">Exclusive platform discount</div>
            </div>

            {/* Blue Action Button */}
            <a href={promoLink} className="w-full">
              <button className="pulse w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transform transition-all hover:scale-[1.02] active:scale-95 shadow-lg bg-[#3b82f6] hover:bg-blue-600 text-white shadow-blue-500/30">
                <Gift className="size-5" />
                <span>I WANT MY 50% DISCOUNT!</span>
              </button>
            </a>

            {/* Timer Warning */}
            <div className="bg-amber-100 border border-amber-200 rounded-lg p-3 flex items-center justify-center gap-2 text-amber-800 text-sm font-medium">
              <AlertTriangle className="size-4 text-amber-600" />
              <span>This discount expires in <span className="text-red-600 font-bold tabular-nums">{formatTime(timeLeft)}</span> minutes</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
