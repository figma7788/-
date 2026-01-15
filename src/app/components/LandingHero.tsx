import { useEffect, useState } from "react";
import Spline from '@splinetool/react-spline';

export function LandingHero() {
  const [scale, setScale] = useState(1);
  const [progress, setProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // 4. Interactive Micro-feedback: Fun loading messages
  const loadingMessages = [
    "Initializing neural networks...",
    "Aligning planetary systems...",
    "Synthesizing pixels...",
    "Charging quantum cores...",
    "Polishing the void..."
  ];

  const currentMessage = progress === 100 
    ? "Holy Moly, you're still here? We haven't finished building this yet!" 
    : loadingMessages[Math.min(Math.floor(progress / 20), 4)];

  useEffect(() => {
    // Progress Animation: 60 seconds
    const duration = 60000; 
    const intervalTime = 50; 
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(100, Math.round((currentStep / steps) * 100));
      setProgress(newProgress);
      
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      // 2. Mobile Adaptation Strategy
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      if (!mobile) {
        const scaleX = window.innerWidth / 1920;
        const scaleY = window.innerHeight / 1080;
        // Scale to fit the viewport
        setScale(Math.min(scaleX, scaleY)); 
      } else {
        setScale(1);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (window.innerWidth < 768) return; 
        
        // 4. Parallax Effect calculation
        // Calculate distance from center, capped at small amount
        const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.02;
        setMousePos({ x: moveX, y: moveY });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="bg-black relative w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Fullscreen Animation Layer (Spline) - Moved to Z-20 to be on TOP of text */}
        <div className="absolute inset-0 z-20 w-full h-full pointer-events-none">
             {/* Note: pointer-events-none ensures the Spline layer doesn't block text selection if needed, 
                 but if Spline interaction is required, remove it. 
                 Given text is select-none, we allow clicks to pass through just in case, 
                 or remove it if 3D interaction is key. 
                 Assuming 'Animation on top' is visual, but usually background interactions are desired.
                 Re-enabling pointer events for Spline itself if needed: 
             */}
             <div className="w-full h-full pointer-events-auto">
                <Spline scene="https://prod.spline.design/KW-AnD5QEyEtKhdD/scene.splinecode" />
             </div>
        </div>

        {isMobile ? (
           /* 2. Mobile Layout (Responsive) - Z-10 (Behind Spline) */
           <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 select-none">
              <h1 className="font-['Inter',_sans-serif] font-medium text-[15vw] leading-[0.9] tracking-tighter text-white text-center">
                <div>AIxC</div>
                <div>Foundation</div>
              </h1>
              
              <div className="mt-12 flex flex-col items-center gap-4 w-full">
                 <div className="font-['Inter',_sans-serif] text-white text-2xl tracking-widest opacity-80 font-light">
                   {progress}%
                 </div>
                 <div className="w-full max-w-[300px] h-1.5 bg-white/20 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-white transition-all duration-75 ease-linear"
                     style={{ width: `${progress}%` }}
                   />
                 </div>
                 <div className="text-white/60 font-['Inter',_sans-serif] text-sm font-light tracking-wide mt-2 text-center min-h-[20px] animate-pulse">
                   {currentMessage}
                 </div>
              </div>
           </div>
        ) : (
           /* Desktop Layout (Original 1920x1080 Scaled) - Z-10 (Behind Spline) */
           <div 
             className="relative w-[1920px] h-[1080px] shrink-0 origin-center transition-transform duration-200 ease-out z-10"
             style={{ transform: `scale(${scale})` }}
           >
              {/* 4. Parallax Wrapper */}
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center select-none"
                style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)`, transition: 'transform 0.1s ease-out' }} 
              >
                <h1 className="font-['Inter',_sans-serif] font-medium text-[300px] leading-[0.8] tracking-[-15.18px] text-white text-center -translate-y-[100px]">
                  <div>AIxC</div>
                  <div>Foundation</div>
                </h1>
                
                {/* Loading Indicator */}
                <div className="mt-12 flex flex-col items-center gap-4">
                   <div className="font-['Inter',_sans-serif] text-white text-4xl tracking-widest opacity-80 font-light">
                     {progress}%
                   </div>
                   <div className="w-[500px] h-1.5 bg-white/20 rounded-full overflow-hidden">
                     <div 
                       className="h-full bg-white transition-all duration-75 ease-linear"
                       style={{ width: `${progress}%` }}
                     />
                   </div>
                   
                   <div className="text-white/60 font-['Inter',_sans-serif] text-xl font-light tracking-wide mt-2 whitespace-nowrap min-h-[30px] animate-in fade-in slide-in-from-bottom-2 duration-500">
                     {currentMessage}
                   </div>
                </div>
              </div>

              {/* Blur Effect (Restored from original) - Z-0 (Behind Text) */}
              <div className="absolute bg-[#020103] blur-[75px] h-[582px] left-1/2 top-[1032px] translate-x-[-50%] w-[1920px] pointer-events-none z-0" />
           </div>
        )}
    </div>
  );
}
