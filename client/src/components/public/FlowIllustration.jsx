import React from 'react';

// Original vector artwork: four different shapes making room for one another.
export function FlowIllustration({ variant = 'community', className = '' }) {
  return (
    <svg
      className={`cf-illustration cf-art-${variant} ${className}`}
      viewBox="0 0 900 390"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M70 354C250 337 598 337 833 354" stroke="#D4C9BE" strokeWidth="2" />
      <g className="cf-float cf-float-one">
        <path
          d="M143 277C92 245 101 168 145 151C116 104 171 60 212 94C238 38 312 59 311 108C374 91 401 152 363 189C419 228 378 289 331 280C321 341 248 349 222 302C189 332 144 319 143 277Z"
          fill="#B9A0DC"
        />
        <path d="M225 178v12m37-12v12" stroke="#2D2C2B" strokeWidth="7" strokeLinecap="round" />
        <path d="M226 209q18 17 36-1" stroke="#2D2C2B" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M166 264q-33 5-54-23m215 23q29 8 45-16"
          stroke="#2D2C2B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="m208 308-12 39h-23m100-39 12 39h23"
          stroke="#2D2C2B"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <g className="cf-float cf-float-two">
        <path d="M332 333V169a109 109 0 0 1 218 0v164Z" fill="#FF8A3D" />
        <path d="M414 167v13m44-13v13" stroke="#2D2C2B" strokeWidth="8" strokeLinecap="round" />
        <path d="M416 204q21 18 42 0" stroke="#2D2C2B" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M354 251q-34-6-49-33m224 33q30-2 49-30"
          stroke="#2D2C2B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="m397 333-5 17h-23m110-17 5 17h23"
          stroke="#2D2C2B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="m389 91 15-23m-42 33-23-9"
          stroke="#F9F4F2"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <g className="cf-float cf-float-three">
        <rect
          x="557"
          y="201"
          width="142"
          height="132"
          rx="48"
          fill="#88B8DE"
          transform="rotate(9 628 267)"
        />
        <path
          d="m603 251-2 10m32-6-2 10m-29 18q12 14 26 2"
          stroke="#2D2C2B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="m570 273-32-14m146 30 28-8m-120 50-10 22h-20m84-16 1 19h21"
          stroke="#2D2C2B"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <g className="cf-float cf-float-four">
        <circle cx="717" cy="140" r="78" fill="#FFCE00" />
        <path
          d="m697 132 1 10m32-10 1 10m-31 18q17 15 33-2"
          stroke="#2D2C2B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="m711 214-12 27m52-37 22 24m-128-94-26-10m173 1 23-15"
          stroke="#2D2C2B"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <path d="m88 70 7 16 17 7-17 7-7 17-7-17-17-7 17-7Z" fill="#FF8A3D" />
      <path d="m557 62 5 13 14 5-14 6-5 13-6-13-13-6 13-5Z" fill="#88B8DE" />
      <path
        d="M807 275q18-26 29-18m-26 27q22-11 29-2"
        stroke="#6D8152"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function JourneyIllustration({ step }) {
  return (
    <svg
      className="cf-journey-art"
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {step === 1 && (
        <>
          <path d="M65 178V85a75 75 0 0 1 150 0v93Z" fill="#FF8A3D" />
          <path
            d="M119 90v9m34-9v9m-34 20q17 14 34 0"
            stroke="#2D2C2B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="194" cy="133" r="38" fill="#F9F4F2" stroke="#2D2C2B" strokeWidth="5" />
          <path d="m221 161 28 28" stroke="#2D2C2B" strokeWidth="9" strokeLinecap="round" />
          <path d="m183 132 8 8 15-18" stroke="#2D2C2B" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {step === 2 && (
        <>
          <rect
            x="66"
            y="29"
            width="134"
            height="156"
            rx="12"
            fill="#F9F4F2"
            transform="rotate(-8 133 107)"
          />
          <path
            d="m95 73 68-9m-64 34 47-6m-44 31 63-9"
            stroke="#2D2C2B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="m178 110 28 3-54 61-27 8 4-27Z" fill="#FF8A3D" />
          <circle cx="66" cy="156" r="29" fill="#FFCE00" />
          <path
            d="m56 151 1 4m15-5v4m-15 11q9 7 16-2"
            stroke="#2D2C2B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
      {step === 3 && (
        <>
          <path
            d="m137 15 20 39 44-12 1 45 43 17-28 35 19 39-44 8-12 41-39-22-37 23-15-41-44-6 18-41-28-33 42-19-2-44 44 10Z"
            fill="#FFCE00"
          />
          <path
            d="M114 99v10m39-10v10m-38 21q20 22 40-1"
            stroke="#2D2C2B"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="m228 40 9-12m-190 37-12-8m200 147 9 9"
            stroke="#2D2C2B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
