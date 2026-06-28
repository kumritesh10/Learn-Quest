import React from "react";
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Polygon,
  Rect,
} from "react-native-svg";

type Mood = "neutral" | "happy" | "sad";

interface GeniussOwlProps {
  mood?: Mood;
  size?: number;
}

export function GeniussOwl({ mood = "neutral", size = 120 }: GeniussOwlProps) {
  const scale = size / 120;
  const isSad = mood === "sad";
  const isHappy = mood === "happy";

  return (
    <Svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 120 144"
    >
      {/* Wings */}
      <Ellipse
        cx="16"
        cy="90"
        rx="16"
        ry="28"
        fill="#46a302"
        transform="rotate(-20, 16, 90)"
      />
      <Ellipse
        cx="104"
        cy="90"
        rx="16"
        ry="28"
        fill="#46a302"
        transform="rotate(20, 104, 90)"
      />

      {/* Body */}
      <Ellipse cx="60" cy="95" rx="38" ry="42" fill="#58CC02" />

      {/* Belly */}
      <Ellipse cx="60" cy="100" rx="24" ry="30" fill="#e8f7d4" />

      {/* Head */}
      <Circle cx="60" cy="52" r="38" fill="#58CC02" />

      {/* Ear tufts */}
      <Polygon points="42,20 35,6 48,16" fill="#46a302" />
      <Polygon points="78,20 85,6 72,16" fill="#46a302" />

      {/* Eyes - white sclera */}
      <Circle
        cx="44"
        cy="50"
        r={isSad ? 12 : isHappy ? 14 : 13}
        fill="white"
      />
      <Circle
        cx="76"
        cy="50"
        r={isSad ? 12 : isHappy ? 14 : 13}
        fill="white"
      />

      {/* Pupils */}
      <Circle
        cx={isSad ? 43 : isHappy ? 45 : 44}
        cy={isSad ? 52 : isHappy ? 49 : 50}
        r={isSad ? 5 : isHappy ? 7 : 6}
        fill="#1a1a1a"
      />
      <Circle
        cx={isSad ? 75 : isHappy ? 77 : 76}
        cy={isSad ? 52 : isHappy ? 49 : 50}
        r={isSad ? 5 : isHappy ? 7 : 6}
        fill="#1a1a1a"
      />

      {/* Eye shine */}
      {!isSad && (
        <>
          <Circle
            cx={isHappy ? 47 : 46}
            cy={isHappy ? 46 : 47}
            r={isHappy ? 3 : 2}
            fill="white"
          />
          <Circle
            cx={isHappy ? 79 : 78}
            cy={isHappy ? 46 : 47}
            r={isHappy ? 3 : 2}
            fill="white"
          />
        </>
      )}

      {/* Eyebrows */}
      {isSad && (
        <>
          <Line
            x1="35"
            y1="36"
            x2="52"
            y2="40"
            stroke="#46a302"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Line
            x1="68"
            y1="40"
            x2="85"
            y2="36"
            stroke="#46a302"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
      {isHappy && (
        <>
          <Line
            x1="35"
            y1="38"
            x2="50"
            y2="34"
            stroke="#46a302"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Line
            x1="70"
            y1="34"
            x2="85"
            y2="38"
            stroke="#46a302"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Beak */}
      <Polygon
        points={isSad ? "52,63 68,63 60,72" : "52,62 68,62 60,70"}
        fill="#F5A623"
      />

      {/* Smile line for happy */}
      {isHappy && (
        <G>
          <Line
            x1="48"
            y1="74"
            x2="52"
            y2="78"
            stroke="#46a302"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <Line
            x1="68"
            y1="74"
            x2="72"
            y2="78"
            stroke="#46a302"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </G>
      )}

      {/* Feet */}
      <Ellipse cx="44" cy="134" rx="12" ry="6" fill="#F5A623" />
      <Ellipse cx="76" cy="134" rx="12" ry="6" fill="#F5A623" />

      {/* Graduation cap - board */}
      <Rect x="28" y="14" width="64" height="9" rx="3" fill="#111827" />

      {/* Cap top dome */}
      <Ellipse cx="60" cy="14" rx="22" ry="6" fill="#1a2a1a" />

      {/* Tassel */}
      <Line
        x1="82"
        y1="14"
        x2="90"
        y2="24"
        stroke="#FFD700"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Circle cx="90" cy="27" r="3.5" fill="#FFD700" />
    </Svg>
  );
}

export default GeniussOwl;
