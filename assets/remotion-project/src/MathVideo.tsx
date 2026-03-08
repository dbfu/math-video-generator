import {
  AbsoluteFill,
  Html5Audio,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import Audio1 from "./audio/step_1.mp3";
import Audio2 from "./audio/step_2.mp3";
import Audio3 from "./audio/step_3.mp3";
import Audio4 from "./audio/step_4.mp3";
import Audio5 from "./audio/step_5.mp3";

// ============ Constants ============
const COLORS = {
  background: "#E8F4FD",
  primary: "#2D7DD2",
  secondary: "#45B7D1",
  accent: "#F7B32B",
  text: "#1A1A2E",
  boat: "#8B4513",
  person: "#FF6B6B",
  personAlt: "#4ECDC4",
  success: "#2ECC71",
};

const FONT_FAMILY = "PingFang SC, Microsoft YaHei, sans-serif";

// ============ Helper Components ============

// Small person icon
const Person: React.FC<{ x: number; y: number; color?: string; scale?: number }> = ({
  x,
  y,
  color = COLORS.person,
  scale = 1,
}) => (
  <svg x={x} y={y} width={24 * scale} height={32 * scale} viewBox="0 0 24 32">
    <circle cx={12} cy={8} r={6} fill={color} />
    <ellipse cx={12} cy={28} rx={8} ry={6} fill={color} />
  </svg>
);

// Boat icon
const Boat: React.FC<{ x: number; y: number; scale?: number; opacity?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <svg
    x={x}
    y={y}
    width={80 * scale}
    height={40 * scale}
    viewBox="0 0 80 40"
    style={{ opacity }}
  >
    <path
      d="M5 25 Q40 45 75 25 L70 35 Q40 50 10 35 Z"
      fill={COLORS.boat}
    />
    <rect x={35} y={5} width={4} height={25} fill={COLORS.boat} />
    <path d="M37 5 L55 15 L37 18 Z" fill={COLORS.boat} />
  </svg>
);

// ============ Scene 1: Introduction ============
const Introduction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ fps, frame, config: { damping: 15 } });
  const peopleOpacity = spring({ fps, frame: frame - 20, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${(1 - titleOpacity) * 30}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 42,
            fontWeight: "bold",
            color: COLORS.text,
            lineHeight: 1.6,
          }}
        >
          三年级有198人，每条船最多坐8人，
          <br />
          所有同学一起划船，至少需要多少条船？
        </div>
      </div>

      {/* Visual representation */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          opacity: peopleOpacity,
        }}
      >
        {/* 198 students representation */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              color: COLORS.text,
              marginBottom: 20,
            }}
          >
            198名同学
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: 300,
              justifyContent: "center",
              gap: 4,
            }}
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} style={{ display: "flex", gap: 2, marginBottom: 2 }}>
                {Array.from({ length: 8 }).map((_, j) => (
                  <Person
                    key={i * 8 + j}
                    x={0}
                    y={0}
                    color={j < 4 ? COLORS.person : COLORS.personAlt}
                    scale={0.6}
                  />
                ))}
              </div>
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <Person key={192 + i} x={0} y={0} color={COLORS.person} scale={0.6} />
            ))}
          </div>
        </div>

        {/* Arrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 40,
            color: COLORS.primary,
          }}
        >
          →
        </div>

        {/* Boat representation */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              color: COLORS.text,
              marginBottom: 20,
            }}
          >
            每船8人
          </div>
          <Boat x={0} y={0} scale={1.5} />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 4,
              marginTop: 10,
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <Person
                key={i}
                x={0}
                y={0}
                color={i < 4 ? COLORS.person : COLORS.personAlt}
                scale={0.7}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Scene 2: Division Calculation ============
const DivisionStep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({ fps, frame, config: { damping: 15 } });
  const blocksProgress = spring({ fps, frame: frame - 15, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Division expression */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity,
          transform: `translateY(${(1 - opacity) * 30}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 56,
            fontWeight: "bold",
            color: COLORS.text,
          }}
        >
          198 ÷ 8 = 24.75
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            color: COLORS.secondary,
            marginTop: 20,
          }}
        >
          24条船可以坐满，还剩下6个人
        </div>
      </div>

      {/* Block visualization */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {/* 24 groups of 8 */}
        <div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              color: COLORS.text,
              marginBottom: 15,
              textAlign: "center",
            }}
          >
            24个完整的8人小组
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: 400,
              gap: 8,
              opacity: blocksProgress,
            }}
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_FAMILY,
                  fontSize: 14,
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                8
              </div>
            ))}
          </div>
        </div>

        {/* Remaining 6 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 40,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              color: COLORS.text,
              marginBottom: 15,
            }}
          >
            剩余6人
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              opacity: blocksProgress,
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: COLORS.accent,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_FAMILY,
                  fontSize: 14,
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                1
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Scene 3: Full Boats ============
const FullBoatsStep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({ fps, frame, config: { damping: 15 } });
  const boatsProgress = spring({ fps, frame: frame - 10, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 36,
            fontWeight: "bold",
            color: COLORS.text,
          }}
        >
          24条船每条坐8人
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            color: COLORS.primary,
            marginTop: 10,
          }}
        >
          24 × 8 = 192人
        </div>
      </div>

      {/* Boats with people */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 0,
          right: 0,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 15,
          padding: "0 40px",
        }}
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: interpolate(boatsProgress, [i / 24, (i + 1) / 24], [0, 1]),
            }}
          >
            <div style={{ display: "flex", gap: 2, marginBottom: 5 }}>
              {Array.from({ length: 8 }).map((_, j) => (
                <Person
                  key={j}
                  x={0}
                  y={0}
                  color={j < 4 ? COLORS.person : COLORS.personAlt}
                  scale={0.5}
                />
              ))}
            </div>
            <Boat x={0} y={0} scale={0.8} />
          </div>
        ))}
      </div>

      {/* Remaining 6 people */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          right: 100,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 24,
            color: COLORS.text,
            marginBottom: 15,
          }}
        >
          剩余6人
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Person key={i} x={0} y={0} color={COLORS.accent} scale={0.8} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Scene 4: Handle Remaining ============
const HandleRemaining: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({ fps, frame, config: { damping: 15 } });
  const newBoatProgress = spring({ fps, frame: frame - 20, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Calculation */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 48,
            fontWeight: "bold",
            color: COLORS.text,
          }}
        >
          198 - 192 = 6（人）
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            color: COLORS.accent,
            marginTop: 20,
          }}
        >
          剩下的6名同学还需要再租一条船
        </div>
      </div>

      {/* Visual */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* Remaining 6 people */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Person key={i} x={0} y={0} color={COLORS.accent} scale={1} />
            ))}
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 20,
              color: COLORS.text,
            }}
          >
            6人
          </div>
        </div>

        {/* Arrow */}
        <div
          style={{
            fontSize: 40,
            color: COLORS.primary,
            opacity: newBoatProgress,
          }}
        >
          →
        </div>

        {/* New boat */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: newBoatProgress,
            transform: `translateX(${(1 - newBoatProgress) * -50}px)`,
          }}
        >
          <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Person key={i} x={0} y={0} color={COLORS.accent} scale={1} />
            ))}
          </div>
          <Boat x={0} y={0} scale={1.2} />
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 20,
              color: COLORS.text,
              marginTop: 10,
            }}
          >
            +1条船
          </div>
        </div>
      </div>

      {/* Plus sign */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: FONT_FAMILY,
          fontSize: 36,
          color: COLORS.primary,
          opacity: newBoatProgress,
        }}
      >
        24 + 1 = 25
      </div>
    </AbsoluteFill>
  );
};

// ============ Scene 5: Final Answer ============
const FinalAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({ fps, frame, config: { damping: 15 } });
  const answerScale = spring({ fps, frame: frame - 15, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Answer display */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 32,
            color: COLORS.text,
            marginBottom: 20,
          }}
        >
          24条船坐192人 + 1条船坐6人 =
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 72,
            fontWeight: "bold",
            color: COLORS.primary,
            transform: `scale(${answerScale})`,
            display: "inline-block",
          }}
        >
          至少需要25条船
        </div>
      </div>

      {/* All 25 boats */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          right: 0,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 10,
          padding: "0 30px",
        }}
      >
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: interpolate(answerScale, [i / 25, (i + 1) / 25], [0.3, 1]),
            }}
          >
            <div style={{ display: "flex", gap: 1, marginBottom: 3 }}>
              {Array.from({ length: Math.min(8, 192 - i * 8 + 6 || 8) }).map((_, j) => (
                <Person
                  key={j}
                  x={0}
                  y={0}
                  color={j < 4 ? COLORS.person : COLORS.personAlt}
                  scale={0.35}
                />
              ))}
            </div>
            <Boat x={0} y={0} scale={0.5} />
          </div>
        ))}
      </div>

      {/* Summary */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            color: COLORS.text,
          }}
        >
          24 × 8 = 192人，192 + 6 = 198人
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Main Component ============
const MathVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  // Calculate frame offsets for each scene (duration * fps)
  const scene1End = Math.ceil(15.936 * fps);
  const scene2End = scene1End + Math.ceil(13.176 * fps);
  const scene3End = scene2End + Math.ceil(10.776 * fps);
  const scene4End = scene3End + Math.ceil(10.536 * fps);
  const scene5End = scene4End + Math.ceil(13.728 * fps);
  const scene6End = scene5End + Math.ceil(13.848 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Sequence  durationInFrames={scene1End}>
        <Html5Audio src={Audio1} />
        <Introduction />
      </Sequence>
      <Sequence from={scene1End} durationInFrames={scene2End - scene1End}>
        <Html5Audio src={Audio2} />
        <DivisionStep />
      </Sequence>
      <Sequence from={scene2End} durationInFrames={scene3End - scene2End}>
        <Html5Audio src={Audio3} />
        <FullBoatsStep />
      </Sequence>
      <Sequence from={scene3End} durationInFrames={scene4End - scene3End}>
        <Html5Audio src={Audio4} />
        <HandleRemaining />
      </Sequence>
      <Sequence from={scene4End} durationInFrames={scene5End - scene4End}>
        <Html5Audio src={Audio5} />
        <FinalAnswer />
      </Sequence>
    </AbsoluteFill>
  );
};

export default MathVideo;