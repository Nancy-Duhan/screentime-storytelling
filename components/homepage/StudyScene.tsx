'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChoiceButtons } from './ui/choice-buttons';
import { ChoiceInsightModal } from './ui/choice-insight-modal';

type UserChoice = 'ignore' | 'check' | null;

export function StudyScene() {
  const [phoneVibrating, setPhoneVibrating] = useState(false);
  const [boyLooking, setBoyLooking] = useState(false);
  const [phoneScreenLit, setPhoneScreenLit] = useState(false);
  const [showChoiceButtons, setShowChoiceButtons] = useState(false);
  const [userChoice, setUserChoice] = useState<UserChoice>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // After 5 seconds: phone buzzes and boy glances
    const timer = setTimeout(() => {
      setPhoneVibrating(true);
      setBoyLooking(true);
      setPhoneScreenLit(true); // Turn on phone screen
      
      // Stop phone vibration after animation completes
      setTimeout(() => {
        setPhoneVibrating(false);
      }, 600);
      
      // Show choice buttons after 1 second
      setTimeout(() => {
        setShowChoiceButtons(true);
      }, 1600);
      // Phone screen stays lit after buzz
    }, 5000); // Changed back to 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleIgnore = () => {
    setShowChoiceButtons(false);
    setUserChoice('ignore');

    setTimeout(() => {
      setShowModal(true);
    }, 500);
  };

  const handleCheck = () => {
    setShowChoiceButtons(false);
    setUserChoice('check');

    setTimeout(() => {
      setShowModal(true);
    }, 500);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#F5E6D3] to-[#E8D4C0]">
      {/* SVG Scene */}
      <svg
        viewBox="0 0 1920 1080"
        className="absolute inset-0 w-full h-full"
        style={{ maxHeight: '100vh' }}
      >
        {/* Window - starts at left edge */}
        <g id="window">
          {/* Window frame */}
          <rect
            x="0"
            y="120"
            width="420"
            height="480"
            fill="#87CEEB"
            stroke="#5D4E37"
            strokeWidth="8"
          />
          {/* Window cross bars */}
          <line x1="210" y1="120" x2="210" y2="600" stroke="#5D4E37" strokeWidth="6" />
          <line x1="0" y1="360" x2="420" y2="360" stroke="#5D4E37" strokeWidth="6" />
          {/* Simple clouds in window */}
          <ellipse cx="120" cy="250" rx="40" ry="25" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="150" cy="240" rx="35" ry="20" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="100" cy="240" rx="30" ry="18" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="270" cy="300" rx="45" ry="28" fill="#FFFFFF" opacity="0.7" />
          <ellipse cx="300" cy="290" rx="38" ry="22" fill="#FFFFFF" opacity="0.7" />
        </g>

        {/* Bookshelf - ends at right edge, bottom touching desk */}
        <g id="bookshelf">
          {/* Shelf frame */}
          <rect
            x="1500"
            y="120"
            width="420"
            height="600"
            fill="#8B7355"
            stroke="#5D4E37"
            strokeWidth="6"
          />
          {/* Shelves */}
          <line x1="1500" y1="240" x2="1920" y2="240" stroke="#5D4E37" strokeWidth="5" />
          <line x1="1500" y1="360" x2="1920" y2="360" stroke="#5D4E37" strokeWidth="5" />
          <line x1="1500" y1="480" x2="1920" y2="480" stroke="#5D4E37" strokeWidth="5" />
          <line x1="1500" y1="600" x2="1920" y2="600" stroke="#5D4E37" strokeWidth="5" />
          
          {/* Books on shelves */}
          {/* Top shelf */}
          <rect x="1520" y="150" width="50" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1575" y="150" width="45" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1625" y="150" width="55" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1685" y="150" width="48" height="80" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1738" y="150" width="52" height="80" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1795" y="150" width="50" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1850" y="150" width="55" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          
          {/* Second shelf */}
          <rect x="1520" y="270" width="48" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1573" y="270" width="55" height="80" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1633" y="270" width="50" height="80" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1688" y="270" width="52" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1745" y="270" width="48" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1798" y="270" width="54" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1857" y="270" width="48" height="80" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          
          {/* Third shelf */}
          <rect x="1520" y="390" width="52" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1577" y="390" width="50" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1632" y="390" width="48" height="80" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1685" y="390" width="55" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1745" y="390" width="50" height="80" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1800" y="390" width="52" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1857" y="390" width="48" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          
          {/* Bottom shelf */}
          <rect x="1520" y="510" width="50" height="80" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1575" y="510" width="54" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1634" y="510" width="48" height="80" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1687" y="510" width="52" height="80" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1744" y="510" width="50" height="80" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1799" y="510" width="48" height="80" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1852" y="510" width="53" height="80" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
        </g>

        {/* Fairy lights - from window to bookshelf */}
        <g id="fairy-lights">
          {/* Wire */}
          <path
            d="M 0 120 Q 960 80 1920 120"
            stroke="#3D3D3D"
            strokeWidth="2"
            fill="none"
          />
          {/* Lights with flicker animation */}
          {[
            { cx: 120, cy: 100 },
            { cx: 260, cy: 90 },
            { cx: 400, cy: 85 },
            { cx: 540, cy: 82 },
            { cx: 680, cy: 81 },
            { cx: 820, cy: 80 },
            { cx: 960, cy: 80 },
            { cx: 1100, cy: 80 },
            { cx: 1240, cy: 81 },
            { cx: 1380, cy: 82 },
            { cx: 1520, cy: 85 },
            { cx: 1660, cy: 90 },
            { cx: 1800, cy: 100 },
          ].map((light, i) => (
            <motion.circle
              key={i}
              cx={light.cx}
              cy={light.cy}
              r="6"
              fill="#FFD700"
              animate={{
                opacity: [1, 0.6, 1, 0.8, 1],
                scale: [1, 0.9, 1, 0.95, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </g>

        {/* Motivational Boards - three designer boards on the wall */}
        <g id="boards">
          {/* Left board - with accent color */}
          <rect
            x="480"
            y="200"
            width="320"
            height="140"
            fill="#FFF9F0"
            stroke="#5D4E37"
            strokeWidth="6"
            rx="8"
          />
          {/* Decorative accent bar */}
          <rect
            x="480"
            y="200"
            width="320"
            height="12"
            fill="#90C695"
            rx="8"
          />
          <text
            x="640"
            y="265"
            textAnchor="middle"
            fontSize="28"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            Believe in
          </text>
          <text
            x="640"
            y="305"
            textAnchor="middle"
            fontSize="28"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            Yourself
          </text>
          {/* Decorative corner elements */}
          <circle cx="495" cy="325" r="4" fill="#90C695" opacity="0.6" />
          <circle cx="785" cy="325" r="4" fill="#90C695" opacity="0.6" />
          
          {/* Center board - with gradient accent */}
          <rect
            x="840"
            y="180"
            width="400"
            height="160"
            fill="#FFF9F0"
            stroke="#5D4E37"
            strokeWidth="6"
            rx="8"
          />
          {/* Decorative top accent */}
          <rect
            x="840"
            y="180"
            width="400"
            height="16"
            fill="#E8A87C"
            rx="8"
          />
          <text
            x="1040"
            y="255"
            textAnchor="middle"
            fontSize="32"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            Progress is better
          </text>
          <text
            x="1040"
            y="300"
            textAnchor="middle"
            fontSize="32"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            than Perfection
          </text>
          {/* Decorative corner dots */}
          <circle cx="858" cy="322" r="5" fill="#E8A87C" opacity="0.6" />
          <circle cx="1222" cy="322" r="5" fill="#E8A87C" opacity="0.6" />
          
          {/* Right board - with side accent */}
          <rect
            x="1280"
            y="200"
            width="180"
            height="140"
            fill="#FFF9F0"
            stroke="#5D4E37"
            strokeWidth="6"
            rx="8"
          />
          {/* Decorative left bar */}
          <rect
            x="1280"
            y="200"
            width="12"
            height="140"
            fill="#87AECC"
            rx="8"
          />
          <text
            x="1380"
            y="260"
            textAnchor="middle"
            fontSize="24"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            Focus. Plan.
          </text>
          <text
            x="1380"
            y="300"
            textAnchor="middle"
            fontSize="24"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fill="#2C2416"
            fontWeight="600"
          >
            Execute.
          </text>
          {/* Decorative corner element */}
          <circle cx="1445" cy="325" r="4" fill="#87AECC" opacity="0.6" />
        </g>

        {/* Desk surface - continuous horizontal line */}
        <line
          x1="0"
          y1="720"
          x2="1920"
          y2="720"
          stroke="#5D4E37"
          strokeWidth="4"
        />
        <rect
          x="0"
          y="720"
          width="1920"
          height="360"
          fill="#A67C52"
        />

        {/* Stationery - left side */}
        <g id="stationery-left">
          {/* Stack of books */}
          <rect x="250" y="660" width="80" height="60" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          <rect x="255" y="645" width="80" height="15" fill="#4E7AC7" stroke="#5D4E37" strokeWidth="2" />
          <rect x="260" y="630" width="80" height="15" fill="#67B26F" stroke="#5D4E37" strokeWidth="2" />
          
          {/* Pen holder */}
          <rect x="360" y="680" width="40" height="40" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <line x1="370" y1="680" x2="370" y2="660" stroke="#2C2416" strokeWidth="3" />
          <line x1="380" y1="680" x2="380" y2="665" stroke="#C74E4E" strokeWidth="3" />
          <line x1="390" y1="680" x2="390" y2="655" stroke="#4E7AC7" strokeWidth="3" />
          
          {/* Small plant on left side */}
          <ellipse cx="480" cy="708" rx="30" ry="12" fill="#8B7355" stroke="#5D4E37" strokeWidth="2" />
          {/* Leaves */}
          <ellipse cx="470" cy="695" rx="12" ry="18" fill="#67B26F" />
          <ellipse cx="485" cy="690" rx="14" ry="20" fill="#67B26F" />
          <ellipse cx="475" cy="685" rx="10" ry="16" fill="#67B26F" />
          <ellipse cx="490" cy="698" rx="11" ry="17" fill="#67B26F" />
        </g>

        {/* Stationery - right side */}
        <g id="stationery-right">
          {/* Stack of books */}
          <rect x="1590" y="665" width="75" height="55" fill="#9B59B6" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1585" y="650" width="75" height="15" fill="#E8A05D" stroke="#5D4E37" strokeWidth="2" />
          <rect x="1580" y="635" width="75" height="15" fill="#C74E4E" stroke="#5D4E37" strokeWidth="2" />
          
          {/* Notebook/notepad */}
          <rect x="1700" y="680" width="70" height="40" fill="#FFE5B4" stroke="#5D4E37" strokeWidth="2" />
          <line x1="1705" y1="685" x2="1765" y2="685" stroke="#D3D3D3" strokeWidth="1" />
          <line x1="1705" y1="695" x2="1765" y2="695" stroke="#D3D3D3" strokeWidth="1" />
          <line x1="1705" y1="705" x2="1765" y2="705" stroke="#D3D3D3" strokeWidth="1" />
          <line x1="1705" y1="715" x2="1765" y2="715" stroke="#D3D3D3" strokeWidth="1" />
          
          {/* Small plant on right side */}
          <ellipse cx="1420" cy="708" rx="30" ry="12" fill="#8B7355" stroke="#5D4E37" strokeWidth="2" />
          {/* Leaves */}
          <ellipse cx="1410" cy="695" rx="12" ry="18" fill="#67B26F" />
          <ellipse cx="1425" cy="690" rx="14" ry="20" fill="#67B26F" />
          <ellipse cx="1415" cy="685" rx="10" ry="16" fill="#67B26F" />
          <ellipse cx="1430" cy="698" rx="11" ry="17" fill="#67B26F" />
        </g>

        {/* Boy character - larger size, upper body only, centered, with short hair */}
        <motion.g
          id="boy"
          animate={boyLooking ? { rotate: 8 } : { rotate: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ transformOrigin: "960px 580px" }}
        >
          {/* Neck */}
          <rect x="930" y="600" width="60" height="40" fill="#FCCFB3" />
          
          {/* Shoulders/Upper body - blue shirt */}
          <ellipse cx="960" cy="665" rx="140" ry="70" fill="#4A7BA7" />
          
          {/* Arms - blue shirt */}
          <ellipse cx="845" cy="680" rx="35" ry="60" fill="#4A7BA7" />
          <ellipse cx="1075" cy="680" rx="35" ry="60" fill="#4A7BA7" />
          
          {/* Hands on desk */}
          <ellipse cx="845" cy="715" rx="25" ry="16" fill="#FCCFB3" />
          <ellipse cx="1075" cy="715" rx="25" ry="16" fill="#FCCFB3" />
          
          {/* Head - larger */}
          <circle cx="960" cy="550" r="75" fill="#FCCFB3" />
          
          {/* Short boy's hair - modern styled cut */}
          {/* Base hair volume - fuller on top */}
          <ellipse cx="960" cy="490" rx="78" ry="55" fill="#3D2817" />
          
          {/* Top hair with volume and texture - modern quiff style */}
          <ellipse cx="960" cy="475" rx="70" ry="45" fill="#3D2817" />
          <ellipse cx="945" cy="470" rx="55" ry="38" fill="#3D2817" />
          <ellipse cx="975" cy="470" rx="55" ry="38" fill="#3D2817" />
          
          {/* Front volume - swept up/forward */}
          <path
            d="M 910 495 Q 930 465 960 460 Q 990 465 1010 495"
            fill="#3D2817"
          />
          
          {/* Side fade - shorter on sides */}
          <ellipse cx="890" cy="530" rx="18" ry="40" fill="#3D2817" />
          <ellipse cx="1030" cy="530" rx="18" ry="40" fill="#3D2817" />
          
          {/* Textured front pieces - modern messy style */}
          <path d="M 905 500 Q 912 485 920 495" fill="#3D2817" />
          <path d="M 920 495 Q 930 480 940 490" fill="#3D2817" />
          <path d="M 940 490 Q 950 475 960 485" fill="#3D2817" />
          <path d="M 960 485 Q 970 475 980 490" fill="#3D2817" />
          <path d="M 980 490 Q 990 480 1000 495" fill="#3D2817" />
          <path d="M 1000 495 Q 1008 485 1015 500" fill="#3D2817" />
          
          {/* Hair strands for texture and depth */}
          <path d="M 925 490 Q 932 478 940 488" stroke="#2A1F12" strokeWidth="2" fill="none" opacity="0.4" />
          <path d="M 945 485 Q 953 473 960 483" stroke="#2A1F12" strokeWidth="2" fill="none" opacity="0.4" />
          <path d="M 960 483 Q 968 473 975 483" stroke="#2A1F12" strokeWidth="2" fill="none" opacity="0.4" />
          <path d="M 980 488 Q 988 478 995 490" stroke="#2A1F12" strokeWidth="2" fill="none" opacity="0.4" />
          
          {/* Additional texture lines for realism */}
          <path d="M 935 492 Q 940 483 945 490" stroke="#2A1F12" strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M 965 488 Q 970 480 975 488" stroke="#2A1F12" strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M 950 487 Q 955 478 960 485" stroke="#2A1F12" strokeWidth="1.5" fill="none" opacity="0.3" />
          
          {/* Face on top of hair */}
          <ellipse cx="960" cy="550" rx="68" ry="75" fill="#FCCFB3" />
          
          {/* Eyes - larger */}
          <motion.g
            animate={boyLooking ? { x: 15 } : { x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <ellipse cx="930" cy="545" rx="11" ry="14" fill="#2C2416" />
            <ellipse cx="990" cy="545" rx="11" ry="14" fill="#2C2416" />
            <circle cx="933" cy="542" r="4" fill="#FFFFFF" />
            <circle cx="993" cy="542" r="4" fill="#FFFFFF" />
          </motion.g>
          
          {/* Eyebrows - slightly thicker for boy */}
          <path d="M 915 530 Q 930 527 945 530" stroke="#3D2817" strokeWidth="3.5" fill="none" />
          <path d="M 975 530 Q 990 527 1005 530" stroke="#3D2817" strokeWidth="3.5" fill="none" />
          
          {/* Nose - larger */}
          <line x1="960" y1="550" x2="960" y2="565" stroke="#E8B5A0" strokeWidth="2.5" />
          
          {/* Mouth - subtle smile, larger */}
          <path d="M 945 580 Q 960 588 975 580" stroke="#E8B5A0" strokeWidth="2.5" fill="none" />
        </motion.g>

        {/* Book - open on desk in front of girl */}
        <g id="book">
          {/* Left page */}
          <rect x="820" y="695" width="130" height="25" fill="#FFFFF0" stroke="#5D4E37" strokeWidth="2" />
          {/* Text lines on left page */}
          <line x1="828" y1="700" x2="935" y2="700" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="828" y1="705" x2="935" y2="705" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="828" y1="710" x2="935" y2="710" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="828" y1="715" x2="920" y2="715" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          
          {/* Right page */}
          <rect x="950" y="695" width="130" height="25" fill="#FFFFF0" stroke="#5D4E37" strokeWidth="2" />
          {/* Text lines on right page */}
          <line x1="958" y1="700" x2="1065" y2="700" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="958" y1="705" x2="1065" y2="705" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="958" y1="710" x2="1065" y2="710" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          <line x1="958" y1="715" x2="1050" y2="715" stroke="#2C2416" strokeWidth="1" opacity="0.6" />
          
          {/* Book spine/center binding */}
          <line x1="950" y1="695" x2="950" y2="720" stroke="#5D4E37" strokeWidth="3" />
        </g>

        {/* Phone - right side of boy, with vibration animation and screen light effect */}
        <motion.g
          id="phone"
          animate={phoneVibrating ? {
            x: [0, -3, 3, -3, 3, -2, 2, 0],
            rotate: [0, -2, 2, -2, 2, -1, 1, 0],
          } : {
            x: 0,
            rotate: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
        >
          <rect
            x="1100"
            y="690"
            width="60"
            height="30"
            rx="4"
            fill="#2C2416"
            stroke="#1A1A1A"
            strokeWidth="2"
          />
          {/* Screen with light-up animation that stays on */}
          <motion.rect
            x="1103"
            y="693"
            width="54"
            height="24"
            rx="2"
            animate={phoneScreenLit ? {
              fill: phoneVibrating 
                ? ["#87CEEB", "#FFFFFF", "#E0F6FF", "#FFFFFF", "#E8F7FF"]
                : "#E8F7FF",
              filter: phoneVibrating
                ? [
                    "brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))",
                    "brightness(1.8) drop-shadow(0 0 8px rgba(135,206,235,0.8))",
                    "brightness(1.5) drop-shadow(0 0 6px rgba(135,206,235,0.6))",
                    "brightness(1.3) drop-shadow(0 0 4px rgba(135,206,235,0.4))",
                    "brightness(1.2) drop-shadow(0 0 3px rgba(135,206,235,0.3))",
                  ]
                : "brightness(1.2) drop-shadow(0 0 3px rgba(135,206,235,0.3))",
            } : {
              fill: "#87CEEB",
              filter: "brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))",
            }}
            transition={{
              duration: phoneVibrating ? 0.6 : 0.3,
              ease: "easeInOut",
            }}
          />
          {/* Home button */}
          <circle cx="1130" cy="712" r="2" fill="#1A1A1A" />
        </motion.g>
      </svg>

      {/* Choice buttons */}
      <ChoiceButtons
        visible={showChoiceButtons}
        onIgnore={handleIgnore}
        onCheck={handleCheck}
      />

      {/* Choice insight modal */}
      <ChoiceInsightModal 
        visible={showModal}
        choice={userChoice}
      />
    </div>
  );
}
