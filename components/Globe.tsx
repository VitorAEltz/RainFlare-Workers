'use client';

import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { useSpring } from 'react-spring';
import { User, Shield, Database, Code, Activity } from 'lucide-react';

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  
  const [{ r }, api] = useSpring(() => ({
    r: 0,
    config: {
      mass: 1,
      tension: 280,
      friction: 40,
      precision: 0.001,
    },
  }));

  useEffect(() => {
    let phi = 0;
    let width = 0;
    
    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 25000,
      mapBrightness: 12,
      baseColor: [243 / 255, 128 / 255, 32 / 255], // Orange dots
      markerColor: [255 / 255, 255 / 255, 255 / 255], // White markers
      glowColor: [243 / 255, 128 / 255, 32 / 255], // Orange glow
      markers: [
        { location: [37.7595, -122.4367], size: 0.05 }, // SF
        { location: [40.7128, -74.006], size: 0.05 }, // NY
        { location: [51.5074, -0.1278], size: 0.05 }, // London
        { location: [48.8566, 2.3522], size: 0.05 }, // Paris
        { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
        { location: [-33.8688, 151.2093], size: 0.05 }, // Sydney
        { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
      ],
      onRender: (state) => {
        // This prevents rotation while dragging
        if (!pointerInteracting.current) {
          // Called on every animation frame.
          phi -= 0.003;
        }
        state.phi = phi + r.get();
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [r]);

  return (
    <div className="relative w-full max-w-[800px] aspect-square mx-auto flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full overflow-hidden rounded-full pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(243, 128, 32, 0.05) 0%, transparent 70%)',
        filter: 'blur(40px)'
      }}></div>
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
        style={{
          contain: 'layout paint size',
          opacity: 1,
          transition: 'opacity 1s ease',
        }}
        onPointerDown={(e) => {
          pointerInteracting.current =
            e.clientX - pointerInteractionMovement.current;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grabbing';
          }
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grab';
          }
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grab';
          }
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            api.start({ r: delta / 200 });
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            api.start({ r: delta / 100 });
          }
        }}
      />
      
      {/* Overlay UI elements to match screenshot */}
      <div className="absolute top-[30%] left-[40%] z-20 pointer-events-none">
        <div className="bg-[#f38020] rounded-full p-2 shadow-[0_0_15px_rgba(243,128,32,0.5)]">
          <Database className="w-5 h-5 text-black" />
        </div>
      </div>
      
      <div className="absolute top-[35%] left-[45%] z-20 pointer-events-none">
        <div className="bg-[#f38020] rounded-full p-2 shadow-[0_0_15px_rgba(243,128,32,0.5)]">
          <Code className="w-5 h-5 text-black" />
        </div>
      </div>

      <div className="absolute top-[32%] right-[40%] z-20 pointer-events-none">
        <div className="bg-transparent border border-[#f38020] rounded-full p-2">
          <User className="w-5 h-5 text-[#f38020]" />
        </div>
      </div>

      <div className="absolute top-[48%] left-[38%] z-20 pointer-events-none">
        <div className="bg-transparent border border-[#f38020] rounded-full p-2">
          <User className="w-5 h-5 text-[#f38020]" />
        </div>
      </div>

      <div className="absolute top-[52%] left-[35%] z-20 pointer-events-none">
        <div className="bg-[#f38020] rounded-full p-2 shadow-[0_0_15px_rgba(243,128,32,0.5)]">
          <Shield className="w-5 h-5 text-black" />
        </div>
      </div>

      <div className="absolute top-[55%] right-[15%] z-20 pointer-events-none">
        <div className="bg-[#f38020] rounded-full p-2 shadow-[0_0_15px_rgba(243,128,32,0.5)]">
          <Code className="w-5 h-5 text-black" />
        </div>
      </div>

      <div className="absolute top-[65%] right-[18%] z-20 pointer-events-none">
        <div className="bg-transparent border border-[#f38020] rounded-full p-2">
          <User className="w-5 h-5 text-[#f38020]" />
        </div>
      </div>

      <div className="absolute top-[70%] right-[15%] z-20 pointer-events-none">
        <div className="bg-[#f38020] rounded-full p-2 shadow-[0_0_15px_rgba(243,128,32,0.5)]">
          <Code className="w-5 h-5 text-black" />
        </div>
      </div>

      {/* Info Card */}
      <div className="absolute bottom-[15%] left-[5%] md:left-[10%] z-20 pointer-events-none">
        <div className="border border-[#f38020] bg-[#050505]/80 backdrop-blur-md p-4 max-w-[250px] shadow-[0_0_30px_rgba(243,128,32,0.15)] relative">
          <div className="text-[#f38020] font-bold text-xl mb-1">190B</div>
          <p className="text-gray-400 text-sm leading-snug">
            Daily cyber threats are blocked every single day. A 21% increase year over year.
          </p>
          
          {/* Connecting line using SVG */}
          <svg className="absolute top-0 right-0 overflow-visible pointer-events-none" style={{ width: 0, height: 0 }}>
            <path 
              d="M 0 0 L 150 -120" 
              stroke="#f38020" 
              strokeWidth="1" 
              fill="none" 
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
