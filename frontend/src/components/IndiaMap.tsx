/**
 * India Map Component
 * Interactive SVG map of India with state borders and hover tooltips
 * Also dispatches a window event to zoom the 3D Earth when the map
 * is centered in the viewport.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { indiaStatesData, StateInfo } from '../data/indiaStates';

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  state: StateInfo | null;
}

export default function IndiaMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    state: null
  });

  // Observe when the map is centered and dispatch zoom events for the globe
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const handleEntries = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        const rect = (entry.target as HTMLElement).getBoundingClientRect();
        const viewportCenterY = window.innerHeight / 2;
        const elementCenterY = rect.top + rect.height / 2;
        const distanceFromCenter = Math.abs(elementCenterY - viewportCenterY);

        const isCentered = distanceFromCenter < window.innerHeight * 0.3; // within 30% of center (more generous)
        const isMostlyVisible = entry.isIntersecting && entry.intersectionRatio > 0.3; // trigger earlier

        console.log('🗺️ INDIA MAP Observer:', {
          isIntersecting: entry.isIntersecting,
          intersectionRatio: entry.intersectionRatio.toFixed(2),
          distanceFromCenter: Math.round(distanceFromCenter),
          isCentered,
          isMostlyVisible
        });

        if (isCentered && isMostlyVisible) {
          console.log('🔥 INDIA MAP: Dispatching earth:zoom event (map is centered)');
          window.dispatchEvent(new Event('earth:zoom'));
        } else {
          console.log('⬅️ INDIA MAP: Dispatching earth:zoomOut event (map not centered)');
          window.dispatchEvent(new Event('earth:zoomOut'));
        }
      }
    };

    const observer = new IntersectionObserver(handleEntries, {
      threshold: [0, 0.25, 0.5, 0.75, 1]
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateShapes = useMemo(
    () =>
      [
        {
          name: 'Jammu and Kashmir',
          points: [
            [170, 150],
            [230, 125],
            [300, 140],
            [300, 200],
            [250, 230],
            [190, 220]
          ],
          color: '#f97316',
          label: [245, 185]
        },
        {
          name: 'Ladakh',
          points: [
            [300, 135],
            [395, 120],
            [450, 150],
            [430, 210],
            [360, 210],
            [315, 195]
          ],
          color: '#fde047',
          label: [375, 170]
        },
        {
          name: 'Himachal Pradesh',
          points: [
            [250, 230],
            [295, 220],
            [330, 240],
            [320, 280],
            [270, 290],
            [240, 270]
          ],
          color: '#10b981',
          label: [285, 260]
        },
        {
          name: 'Punjab',
          points: [
            [210, 250],
            [240, 240],
            [265, 270],
            [250, 305],
            [210, 300],
            [195, 275]
          ],
          color: '#facc15',
          label: [235, 280]
        },
        {
          name: 'Chandigarh',
          points: [
            [255, 305],
            [265, 305],
            [265, 315],
            [255, 315]
          ],
          color: '#60a5fa',
          label: [260, 312]
        },
        {
          name: 'Uttarakhand',
          points: [
            [300, 240],
            [350, 230],
            [370, 255],
            [355, 285],
            [315, 285],
            [295, 263]
          ],
          color: '#34d399',
          label: [335, 262]
        },
        {
          name: 'Haryana',
          points: [
            [230, 305],
            [275, 300],
            [310, 330],
            [300, 370],
            [255, 365],
            [225, 340]
          ],
          color: '#fb923c',
          label: [275, 338]
        },
        {
          name: 'Delhi',
          points: [
            [285, 325],
            [295, 325],
            [295, 335],
            [285, 335]
          ],
          color: '#ef4444',
          label: [290, 333]
        },
        {
          name: 'Rajasthan',
          points: [
            [140, 280],
            [220, 230],
            [300, 260],
            [305, 330],
            [280, 390],
            [220, 420],
            [150, 370]
          ],
          color: '#f472b6',
          label: [235, 330]
        },
        {
          name: 'Uttar Pradesh',
          points: [
            [280, 300],
            [365, 285],
            [430, 300],
            [460, 340],
            [460, 380],
            [430, 410],
            [360, 400],
            [300, 380],
            [270, 340]
          ],
          color: '#818cf8',
          label: [370, 350]
        },
        {
          name: 'Bihar',
          points: [
            [460, 340],
            [510, 330],
            [535, 355],
            [535, 385],
            [505, 400],
            [465, 385]
          ],
          color: '#4ade80',
          label: [500, 365]
        },
        {
          name: 'Jharkhand',
          points: [
            [450, 400],
            [505, 405],
            [520, 430],
            [505, 460],
            [460, 460],
            [435, 430]
          ],
          color: '#fde047',
          label: [485, 435]
        },
        {
          name: 'West Bengal',
          points: [
            [520, 385],
            [565, 380],
            [590, 410],
            [590, 450],
            [560, 470],
            [530, 455],
            [520, 430]
          ],
          color: '#f87171',
          label: [560, 430]
        },
        {
          name: 'Sikkim',
          points: [
            [560, 365],
            [575, 360],
            [580, 370],
            [565, 375]
          ],
          color: '#a855f7',
          label: [572, 368]
        },
        {
          name: 'Meghalaya',
          points: [
            [535, 430],
            [565, 425],
            [575, 440],
            [550, 460],
            [530, 450]
          ],
          color: '#2dd4bf',
          label: [555, 445]
        },
        {
          name: 'Assam',
          points: [
            [580, 360],
            [650, 345],
            [680, 360],
            [670, 380],
            [610, 395],
            [585, 380]
          ],
          color: '#38bdf8',
          label: [635, 370]
        },
        {
          name: 'Arunachal Pradesh',
          points: [
            [610, 300],
            [700, 285],
            [740, 315],
            [730, 345],
            [665, 350],
            [620, 325]
          ],
          color: '#60a5fa',
          label: [680, 320]
        },
        {
          name: 'Nagaland',
          points: [
            [640, 375],
            [660, 372],
            [670, 390],
            [650, 395]
          ],
          color: '#fde68a',
          label: [655, 388]
        },
        {
          name: 'Manipur',
          points: [
            [640, 400],
            [660, 398],
            [662, 420],
            [642, 420]
          ],
          color: '#fb7185',
          label: [650, 410]
        },
        {
          name: 'Mizoram',
          points: [
            [630, 420],
            [648, 420],
            [648, 450],
            [630, 445]
          ],
          color: '#c084fc',
          label: [640, 438]
        },
        {
          name: 'Tripura',
          points: [
            [610, 410],
            [625, 410],
            [625, 435],
            [610, 430]
          ],
          color: '#38bdf8',
          label: [618, 425]
        },
        {
          name: 'Gujarat',
          points: [
            [110, 320],
            [170, 285],
            [210, 320],
            [220, 370],
            [210, 410],
            [170, 420],
            [120, 390]
          ],
          color: '#22d3ee',
          label: [170, 350]
        },
        {
          name: 'Madhya Pradesh',
          points: [
            [250, 360],
            [320, 345],
            [380, 360],
            [410, 400],
            [395, 450],
            [340, 470],
            [270, 460],
            [240, 410]
          ],
          color: '#f472b6',
          label: [330, 410]
        },
        {
          name: 'Chhattisgarh',
          points: [
            [380, 410],
            [430, 405],
            [460, 430],
            [455, 480],
            [420, 520],
            [380, 495]
          ],
          color: '#facc15',
          label: [420, 455]
        },
        {
          name: 'Odisha',
          points: [
            [460, 435],
            [500, 430],
            [530, 455],
            [530, 505],
            [500, 530],
            [460, 515]
          ],
          color: '#fda4af',
          label: [500, 485]
        },
        {
          name: 'Maharashtra',
          points: [
            [210, 420],
            [280, 450],
            [340, 460],
            [360, 500],
            [340, 555],
            [280, 565],
            [220, 540],
            [200, 480]
          ],
          color: '#93c5fd',
          label: [290, 500]
        },
        {
          name: 'Goa',
          points: [
            [230, 540],
            [245, 540],
            [245, 560],
            [230, 560]
          ],
          color: '#d8b4fe',
          label: [238, 555]
        },
        {
          name: 'Telangana',
          points: [
            [340, 470],
            [390, 470],
            [410, 500],
            [395, 540],
            [350, 535],
            [330, 500]
          ],
          color: '#c4b5fd',
          label: [370, 510]
        },
        {
          name: 'Andhra Pradesh',
          points: [
            [360, 540],
            [415, 540],
            [450, 560],
            [455, 600],
            [430, 640],
            [380, 650],
            [350, 600]
          ],
          color: '#5eead4',
          label: [410, 600]
        },
        {
          name: 'Karnataka',
          points: [
            [240, 560],
            [300, 560],
            [330, 600],
            [320, 650],
            [280, 700],
            [235, 690],
            [220, 630]
          ],
          color: '#fef08a',
          label: [280, 630]
        },
        {
          name: 'Kerala',
          points: [
            [220, 630],
            [240, 690],
            [230, 760],
            [205, 780],
            [190, 750],
            [195, 680]
          ],
          color: '#6ee7b7',
          label: [215, 715]
        },
        {
          name: 'Tamil Nadu',
          points: [
            [250, 660],
            [310, 660],
            [350, 700],
            [350, 760],
            [320, 810],
            [270, 820],
            [240, 780]
          ],
          color: '#fcd34d',
          label: [305, 740]
        },
        {
          name: 'Puducherry',
          points: [
            [320, 700],
            [330, 700],
            [330, 715],
            [320, 715]
          ],
          color: '#fbbf24',
          label: [325, 710]
        },
        {
          name: 'Andaman and Nicobar Islands',
          points: [
            [520, 680],
            [535, 685],
            [530, 720],
            [515, 715]
          ],
          color: '#38bdf8',
          label: [525, 705]
        },
        {
          name: 'Lakshadweep',
          points: [
            [120, 610],
            [130, 610],
            [130, 630],
            [120, 630]
          ],
          color: '#60a5fa',
          label: [125, 622]
        },
        {
          name: 'Dadra and Nagar Haveli and Daman and Diu',
          points: [
            [200, 365],
            [210, 365],
            [210, 380],
            [200, 380]
          ],
          color: '#f97316',
          label: [205, 374]
        }
      ] as Array<{
        name: string;
        points: [number, number][];
        color: string;
        label: [number, number];
      }>,
    []
  );

  const buildPath = (points: [number, number][]) =>
    points
      .map((point, index) => `${index === 0 ? 'M' : 'L'}${point[0]},${point[1]}`)
      .join(' ') + ' Z';

  const handleStateEnter = (stateName: string, event: React.MouseEvent<SVGPathElement>) => {
    const stateInfo = indiaStatesData[stateName];
    if (!stateInfo) return;
    setTooltip({
      visible: true,
      x: event.clientX,
      y: event.clientY,
      state: stateInfo
    });
  };

  const handleStateMove = (event: React.MouseEvent<SVGPathElement>) => {
    setTooltip((prev) =>
      prev.visible
        ? {
            ...prev,
            x: event.clientX,
            y: event.clientY
          }
        : prev
    );
  };

  const handleStateLeave = () => {
    setTooltip({
      visible: false,
      x: 0,
      y: 0,
      state: null
    });
  };

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="60 80 720 760"
        className="w-full h-full max-w-4xl"
        role="img"
        aria-label="Map of India with states"
      >
        <defs>
          <radialGradient id="india-map-glow" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.3" />
          </radialGradient>
        </defs>
        <rect
          x="40"
          y="60"
          width="760"
          height="820"
          rx="28"
          fill="url(#india-map-glow)"
        />
        {stateShapes.map((state) => (
          <g key={state.name}>
            <path
              d={buildPath(state.points)}
              fill={tooltip.state?.name === state.name ? '#fbbf24' : state.color}
              stroke="#0f172a"
              strokeWidth={tooltip.state?.name === state.name ? 3 : 2}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={(event) => handleStateEnter(state.name, event)}
              onMouseMove={handleStateMove}
              onMouseLeave={handleStateLeave}
            />
            <text
              x={state.label[0]}
              y={state.label[1]}
              textAnchor="middle"
              className="fill-white text-xs font-semibold pointer-events-none select-none"
              style={{
                fontSize: '13px',
                filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45))'
              }}
            >
              {state.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip.visible && tooltip.state && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: `${tooltip.x + 15}px`,
            top: `${tooltip.y + 15}px`,
            transform: 'translate(0, -50%)'
          }}
        >
          <div className="bg-gray-900/95 backdrop-blur-sm text-white rounded-xl shadow-2xl p-4 border border-gray-700 min-w-[280px] animate-scale-in">
            <h3 className="text-lg font-bold mb-2 text-yellow-400 border-b border-gray-700 pb-2">
              {tooltip.state.name}
            </h3>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Capital:</span>
                <span className="font-semibold">{tooltip.state.capital}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Population:</span>
                <span className="font-semibold">{tooltip.state.population}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Area:</span>
                <span className="font-semibold">{tooltip.state.area}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Literacy:</span>
                <span className="font-semibold text-green-400">{tooltip.state.literacyRate}</span>
              </div>
              <div className="pt-2 border-t border-gray-700">
                <span className="text-gray-400 text-xs">Languages:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {tooltip.state.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full text-xs"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



