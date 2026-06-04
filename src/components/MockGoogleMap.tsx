import React, { useState } from "react";
import { MapPin, Navigation, Compass, Layers, Minimize2, ZoomIn, ZoomOut, Search, Check } from "lucide-react";

interface MockGoogleMapProps {
  shopId: string;
  shopName: string;
  shopLocation: string;
  onUpdateCoords?: (lat: number, lng: number) => void;
}

export function MockGoogleMap({
  shopId,
  shopName,
  shopLocation,
  onUpdateCoords,
}: MockGoogleMapProps) {
  const [zoom, setZoom] = useState(14);
  const [mapType, setMapType] = useState<"terrain" | "satellite" | "hybrid">("terrain");
  const [showTraffic, setShowTraffic] = useState(false);
  const [customPin, setCustomPin] = useState<{ lat: number; lng: number } | null>(null);
  
  // Seed territory coordinates based on shopId or fallback
  const getBaseCoords = (sid: string) => {
    switch (sid) {
      case "RET-94452": // Velu Mobiles / Hosur Bazaar
        return { lat: 12.7409, lng: 77.8253, landmark: "Hosur Hub Road" };
      case "RET-88421": // Sarah Stores / Denkanikottai
        return { lat: 12.5284, lng: 77.7951, landmark: "Denkanikottai Market" };
      case "RET-72101": // Royal Communications / Bagalur
        return { lat: 12.7915, lng: 77.8762, landmark: "Bagalur Highway Junction" };
      default:
        // Hash ID to stable coordinates near Hosur
        const num = Array.from(sid).reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const randomLat = 12.72 + (num % 20) * 0.01;
        const randomLng = 77.80 + (num % 30) * 0.01;
        return { lat: parseFloat(randomLat.toFixed(4)), lng: parseFloat(randomLng.toFixed(4)), landmark: "Hosur Territory Circle" };
    }
  };

  const base = getBaseCoords(shopId);
  const curLat = customPin ? customPin.lat : base.lat;
  const curLng = customPin ? customPin.lng : base.lng;

  // Handle map click to drop interactive pins
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Scale delta from map click
    const deltaLat = ((y / rect.height) - 0.5) * -0.015 * (15 / zoom);
    const deltaLng = ((x / rect.width) - 0.5) * 0.015 * (15 / zoom);
    
    const newLat = parseFloat((base.lat + deltaLat).toFixed(5));
    const newLng = parseFloat((base.lng + deltaLng).toFixed(5));
    
    setCustomPin({ lat: newLat, lng: newLng });
    if (onUpdateCoords) {
      onUpdateCoords(newLat, newLng);
    }
  };

  return (
    <div className="bg-slate-900 rounded-2.5xl overflow-hidden border border-slate-150 relative shadow-inner animate-in zoom-in-95 duration-200">
      {/* Map Header Controls */}
      <div className="bg-slate-950 p-2 text-white flex justify-between items-center text-[10px] border-b border-slate-800">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
          <span className="font-extrabold text-slate-350 tracking-wider font-mono">
            LIVE GPS: {curLat}°N, {curLng}°E
          </span>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMapType(mapType === "terrain" ? "satellite" : mapType === "satellite" ? "hybrid" : "terrain")}
            className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-705 border-0 rounded text-[9px] font-black uppercase text-slate-300 hover:text-white cursor-pointer transition flex items-center gap-1"
          >
            <Layers className="w-2.5 h-2.5" />
            <span>{mapType}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowTraffic(!showTraffic)}
            className={`px-1.5 py-0.5 border-0 rounded text-[9px] font-black uppercase cursor-pointer transition ${
              showTraffic ? "bg-emerald-650 text-white bg-emerald-600 font-black" : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Traffic
          </button>
        </div>
      </div>

      {/* Main Map Background Stage */}
      <div 
        onClick={handleMapClick}
        className="relative h-44 w-full cursor-crosshair overflow-hidden select-none transition-all duration-300"
      >
        {/* Render satellite vs terrain map layout using nested SVG grid and canvas simulation */}
        {mapType === "terrain" ? (
          <div className="absolute inset-0 bg-[#E8ECE9] flex flex-col justify-between p-2">
            {/* Custom high-fidelity vector street patterns to simulate Map layers */}
            <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
              {/* Rivers/waterways */}
              <path d="M 0 50 Q 80 40 120 110 T 300 130 T 450 120" fill="none" stroke="#A5C9EB" strokeWidth="24" strokeLinecap="round" />
              
              {/* Park grid */}
              <rect x="20" y="80" width="80" height="60" fill="#D1EADE" rx="10" />
              <rect x="280" y="20" width="110" height="70" fill="#D1EADE" rx="15" />

              {/* Major Roads Grid */}
              <line x1="0" y1="100" x2="500" y2="100" stroke="#FFF" strokeWidth="8" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#FBDD93" strokeWidth="4" />
              
              <line x1="150" y1="0" x2="150" y2="250" stroke="#FFF" strokeWidth="8" />
              <line x1="150" y1="0" x2="150" y2="250" stroke="#FBDD93" strokeWidth="4" />

              <line x1="320" y1="0" x2="120" y2="250" stroke="#FFF" strokeWidth="5" />
              <line x1="320" y1="0" x2="120" y2="250" stroke="#E1E4E2" strokeWidth="2" />

              <circle cx="150" cy="100" r="14" fill="#F8E5D4" stroke="#EECEB1" strokeWidth="2" />
            </svg>
            <div className="absolute top-2 left-2 text-[8px] font-sans font-extrabold text-slate-500 bg-white/70 px-1 py-0.2 rounded shadow-sm">
              Terrain View (Hosur District)
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-2">
            {/* Satellite Grid with Dark Imagery Simulation */}
            <svg className="absolute inset-0 w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
              {/* Simulated Forest Patch */}
              <rect x="10" y="20" width="120" height="90" fill="#152B1E" rx="8" />
              <rect x="250" y="40" width="140" height="110" fill="#0E2316" rx="12" />
              
              {/* Asphalt roads */}
              <line x1="0" y1="100" x2="500" y2="100" stroke="#334155" strokeWidth="6" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />

              <line x1="150" y1="0" x2="150" y2="250" stroke="#334155" strokeWidth="6" />
              <line x1="150" y1="0" x2="150" y2="250" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
            <div className="absolute top-2 left-2 text-[8px] font-sans font-extrabold text-white bg-slate-900/80 px-1 py-0.2 rounded shadow-sm">
              Satellite Imagery
            </div>
          </div>
        )}

        {/* Traffic Density overlay layer */}
        {showTraffic && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 animate-pulse" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0 100 Q 150 100 500 100" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
            <path d="M 150 0 L 150 250" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <path d="M 320 0 L 120 250" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}

        {/* Dynamic Map Scale Grid Layer */}
        <div className="absolute inset-0 border border-[#FFF]/10 pointer-events-none grid grid-cols-6 grid-rows-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border-r border-b border-black/5"></div>
          ))}
        </div>

        {/* Map Center & Static Local pins drops labels */}
        <div className="absolute left-[30px] top-[140px] pointer-events-none bg-white/95 px-1.5 py-0.5 rounded shadow-md text-[7px] text-slate-800 font-extrabold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          <span>DTH Tower</span>
        </div>

        <div className="absolute right-[40px] top-[40px] pointer-events-none bg-white/95 px-1.5 py-0.5 rounded shadow-md text-[7px] text-slate-800 font-extrabold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          <span>Circle Hub</span>
        </div>

        {/* ACTIVE DROP LOCATION TARGETED PIN */}
        <div 
          className="absolute left-1/2 top-1/2 -ml-3 -mt-6 flex flex-col items-center pointer-events-none transition-transform duration-300"
          style={{ transform: `scale(${zoom / 14})` }}
        >
          <div className="h-6 w-6 rounded-full bg-red-650 bg-red-600/20 absolute -top-1.5 flex items-center justify-center animate-ping"></div>
          <MapPin className="w-6 h-6 text-red-600 drop-shadow-md fill-red-200" />
          <div className="bg-slate-950 text-white rounded-lg px-2 py-0.6 text-[8px] font-extrabold uppercase mt-1 tracking-wider border border-slate-800 shadow-xl whitespace-nowrap">
            {shopId}: {shopName}
          </div>
        </div>

        {/* SECOND INTERACTIVE NEW PIN NOTIFIER IF PRESENT */}
        {customPin && (
          <div className="absolute left-1/4 top-1/3 flex flex-col items-center pointer-events-none animate-bounce">
            <div className="bg-amber-500 text-white rounded px-1.5 py-0.5 text-[7px] font-black uppercase shadow-md mb-0.5">
              custom Pin
            </div>
            <MapPin className="w-4 h-4 text-amber-500 drop-shadow-sm fill-amber-100" />
          </div>
        )}

        {/* Mini compass rose overlay */}
        <div className="absolute bottom-2 left-2 bg-slate-950/80 p-1 rounded-full text-slate-450 z-20 hover:scale-115 transition">
          <Compass className="w-4 h-4 text-[#E40000] rotate-45" />
        </div>

        {/* Map Instructions Footer Tips */}
        <div className="absolute bottom-1 right-2 pointer-events-none bg-slate-950/50 text-white text-[7.5px] px-1.5 py-0.2 rounded font-sans tracking-wide">
          Click map to adjust coordinate location
        </div>
      </div>

      {/* Map Control Utilities Footer */}
      <div className="bg-slate-950 p-2 text-slate-400 text-[9px] flex justify-between items-center border-t border-slate-800">
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-red-500 shrink-0" />
          <span className="font-extrabold text-slate-350">{shopLocation}</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400 font-semibold">{base.landmark}</span>
        </div>
        
        {/* Zoom Button Controls info */}
        <div className="flex items-center gap-1 shadow-sm">
          <button
            type="button"
            onClick={() => setZoom(prev => Math.max(12, prev - 1))}
            className="p-1 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded text-slate-400 hover:text-white cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-2.5 h-2.5" />
          </button>
          <span className="px-1 text-[8px] font-bold font-mono text-slate-500 uppercase">Zoom ×{zoom - 11}</span>
          <button
            type="button"
            onClick={() => setZoom(prev => Math.min(18, prev + 1))}
            className="p-1 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded text-slate-400 hover:text-white cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-2.5 h-2.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
