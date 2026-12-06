"use client";

import { useState } from "react";
import Link from "next/link";
import { BD_MAP_PATHS, BD_MAP_VIEWBOX } from "@/data/bd-map-paths";
import { BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";

interface CityPin {
  id: string;
  label: string;
  x: number;
  y: number;
  href: string;
  eta: string;
  isHub?: boolean;
}

const CITY_PINS: CityPin[] = [
  {
    id: "bogra",
    label: "BOGRA",
    x: 262,
    y: 148,
    href: "/inter-district-ambulance-service",
    eta: "Dhaka ↔ Bogra · 24/7",
  },
  {
    id: "rajshahi",
    label: "RAJSHAHI",
    x: 204,
    y: 226,
    href: "/ambulance-service-rajshahi",
    eta: "Dhaka ↔ Rajshahi · 24/7",
  },
  {
    id: "sylhet",
    label: "SYLHET",
    x: 472,
    y: 198,
    href: "/inter-district-ambulance-service",
    eta: "Dhaka ↔ Sylhet · 24/7",
  },
  {
    id: "dhaka",
    label: "DHAKA",
    x: 338,
    y: 256,
    href: "/ambulance-service-maghbazar",
    eta: "Maghbazar Dispatch Base · ~10 min",
    isHub: true,
  },
  {
    id: "khulna",
    label: "KHULNA",
    x: 244,
    y: 344,
    href: "/ambulance-service-khulna",
    eta: "Dhaka ↔ Khulna · Via Padma Bridge",
  },
  {
    id: "barisal",
    label: "BARISAL",
    x: 348,
    y: 362,
    href: "/ambulance-service-barisal",
    eta: "Dhaka ↔ Barisal · 24/7",
  },
  {
    id: "chattogram",
    label: "CHATTOGRAM",
    x: 512,
    y: 350,
    href: "/ambulance-service-in-chittagong",
    eta: "Dhaka ↔ Chattogram · 24/7",
  },
];

// 14 stacked extrusion steps from deepest bottom to just below top surface
const EXTRUSION_LAYERS = [
  { dy: 15, fill: "#0e491e" },
  { dy: 14, fill: "#105021" },
  { dy: 13, fill: "#125724" },
  { dy: 12, fill: "#145e27" },
  { dy: 11, fill: "#15642a" },
  { dy: 10, fill: "#176b2d" },
  { dy: 9, fill: "#187130" },
  { dy: 8, fill: "#1a7733" },
  { dy: 7, fill: "#1c7e36" },
  { dy: 6, fill: "#1d8439" },
  { dy: 5, fill: "#1f8a3c" },
  { dy: 4, fill: "#20903f" },
  { dy: 3, fill: "#229642" },
  { dy: 2, fill: "#249c45" },
  { dy: 1, fill: "#26a248" },
];

export function Bangladesh3DMap() {
  const [hovered, setHovered] = useState<CityPin | null>(null);
  const { isBn } = useLanguage();

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* Subtle floating hover pill showing active hub/route */}
      <div className="pointer-events-none absolute left-5 top-4 z-20 hidden sm:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-sm backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#e8451e]" />
          <span>
            {hovered
              ? `${hovered.label} — ${hovered.eta}`
              : isBn
                ? BN_HOME.napLabels.mapBadgeDefault
                : "Maghbazar, Dhaka base · All 64 districts"}
          </span>
        </div>
      </div>

      <svg
        viewBox={BD_MAP_VIEWBOX}
        className="h-auto w-full max-w-[660px] select-none overflow-visible"
        role="img"
        aria-label="3D map of Bangladesh showing Ambulance Service BD 24 coverage in Dhaka, Bogra, Rajshahi, Sylhet, Khulna, Barisal, and Chattogram"
      >
        <defs>
          {/* Ambient ground shadow under 3D Bangladesh */}
          <filter id="bd-ground-shadow" x="-12%" y="-12%" width="128%" height="132%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="11" />
            <feOffset dx="4" dy="20" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.28" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft drop shadow for city text */}
          <filter id="city-text-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" floodColor="#06290f" floodOpacity="0.82" />
          </filter>

          {/* Soft drop shadow for 3D pins */}
          <filter id="pin-drop-shadow" x="-40%" y="-30%" width="180%" height="180%">
            <feDropShadow dx="1" dy="4" stdDeviation="3.2" floodColor="#072b11" floodOpacity="0.45" />
          </filter>

          {/* Rich emerald 3D top surface lighting */}
          <linearGradient id="bd-top-green" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#35bd55" />
            <stop offset="48%" stopColor="#26a344" />
            <stop offset="100%" stopColor="#1b8836" />
          </linearGradient>

          {/* Subtle glossy top bevel rim */}
          <linearGradient id="bd-top-rim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6be385" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#177830" stopOpacity="0.1" />
          </linearGradient>

          {/* Glossy 3D red-orange teardrop pin gradient */}
          <radialGradient id="pin-body-grad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ff944d" />
            <stop offset="35%" stopColor="#f24b1d" />
            <stop offset="78%" stopColor="#d42b10" />
            <stop offset="100%" stopColor="#9e1906" />
          </radialGradient>

          {/* Pin inner glossy cavity */}
          <radialGradient id="pin-hole-grad" cx="55%" cy="60%" r="65%">
            <stop offset="0%" stopColor="#ff7e3d" />
            <stop offset="55%" stopColor="#c9290e" />
            <stop offset="100%" stopColor="#7a1204" />
          </radialGradient>

          {/* Pin specular shine */}
          <linearGradient id="pin-gloss" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Ambient cast shadow base */}
        <g filter="url(#bd-ground-shadow)" transform="translate(0, 15)">
          {BD_MAP_PATHS.map((d, i) => (
            <path
              key={`shadow-${i}`}
              d={d}
              fill="#0c3c18"
              stroke="#0c3c18"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* 2. 3D Extruded Side Walls */}
        {EXTRUSION_LAYERS.map((layer) => (
          <g
            key={`ext-${layer.dy}`}
            transform={`translate(${(layer.dy * 0.14).toFixed(2)}, ${layer.dy})`}
          >
            {BD_MAP_PATHS.map((d, i) => (
              <path
                key={`e-${layer.dy}-${i}`}
                d={d}
                fill={layer.fill}
                stroke={layer.fill}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            ))}
          </g>
        ))}

        {/* 3. Sculpted Top Green Surface */}
        <g>
          {BD_MAP_PATHS.map((d, i) => (
            <path
              key={`top-${i}`}
              d={d}
              fill="url(#bd-top-green)"
              stroke="#28a846"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          ))}
          {/* Subtle highlight rim */}
          {BD_MAP_PATHS.map((d, i) => (
            <path
              key={`rim-${i}`}
              d={d}
              fill="none"
              stroke="url(#bd-top-rim)"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* 4. Glossy 3D Location Pins + Bold Uppercase Labels */}
        {CITY_PINS.map((city) => {
          const isHovered = hovered?.id === city.id;
          const pinScale = city.isHub ? 1.16 : 1.0;

          return (
            <Link
              key={city.id}
              href={city.href}
              aria-label={`${city.label} ambulance service`}
              onMouseEnter={() => setHovered(city)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer outline-none"
            >
              <g
                transform={`translate(${city.x}, ${city.y})`}
                className="transition-transform duration-200"
              >
                {/* Ground contact shadow under pin tip */}
                <ellipse
                  cx="1"
                  cy="2"
                  rx={city.isHub ? 10 : 8}
                  ry={city.isHub ? 4 : 3.2}
                  fill="#06290f"
                  fillOpacity="0.42"
                />

                {/* 3D Teardrop Pin */}
                <g
                  filter="url(#pin-drop-shadow)"
                  transform={`translate(0, ${isHovered ? -5 : 0}) scale(${pinScale})`}
                  style={{ transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  {/* Pin silhouette: tip at (0,0), bulbous head centered at (0, -34) */}
                  <path
                    d="M0,0 C-5,-12 -18,-23 -18,-35 C-18,-45.5 -10,-53.5 0,-53.5 C10,-53.5 18,-45.5 18,-35 C18,-23 5,-12 0,0 Z"
                    fill="url(#pin-body-grad)"
                    stroke="#a91d08"
                    strokeWidth="0.9"
                  />

                  {/* Glossy outer top-left arc reflection */}
                  <path
                    d="M-12.5,-36 C-12.5,-43.5 -7,-48.5 0,-49 C-4,-46 -8,-41.5 -9.5,-35.5 Z"
                    fill="url(#pin-gloss)"
                  />

                  {/* Recessed dark inner ring */}
                  <circle
                    cx="0"
                    cy="-35.5"
                    r="8.2"
                    fill="url(#pin-hole-grad)"
                    stroke="#ff9e66"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />

                  {/* Crisp specular dot inside hole */}
                  <ellipse
                    cx="-2.5"
                    cy="-38.5"
                    rx="2.6"
                    ry="1.7"
                    transform="rotate(-25 -2.5 -38.5)"
                    fill="#ffffff"
                    fillOpacity="0.72"
                  />
                </g>

                {/* City Label directly beneath pin */}
                <text
                  x="0"
                  y={city.isHub ? 24 : 20}
                  textAnchor="middle"
                  filter="url(#city-text-shadow)"
                  fill="#ffffff"
                  stroke="#0b3b17"
                  strokeWidth={city.isHub ? "3.8" : "3.2"}
                  strokeLinejoin="round"
                  style={{
                    paintOrder: "stroke fill",
                    fontFamily: "var(--font-archivo), system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: city.isHub ? "22px" : "15px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {city.label}
                </text>
              </g>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}
