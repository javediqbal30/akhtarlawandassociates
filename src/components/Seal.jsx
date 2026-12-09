import { motion } from "framer-motion";

export default function Seal({ label = "FILED", size = 150, className = "" }) {
  return (
    <motion.div
      initial={{ scale: 2.4, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: -8 }}
      transition={{ duration: 0.9, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <circle
          cx="100"
          cy="100"
          r="94"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3"
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeDasharray="2 6"
        />
        <path
          id="sealCircle"
          fill="none"
          d="M 100,100 m -68,0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
        />
        <text
          fontSize="12.5"
          fontFamily="'Inter Tight', sans-serif"
          fontWeight="600"
          letterSpacing="3"
          fill="#D4AF37"
        >
          <textPath href="#sealCircle" startOffset="2%">
            AKHTAR LAW &amp; ASSOCIATE{" "}
          </textPath>
        </text>
        <text
          x="100"
          y="94"
          textAnchor="middle"
          fontSize="30"
          fontFamily="'Inter Tight', sans-serif"
          fontWeight="800"
          fill="#D4AF37"
        >
          {label}
        </text>
        <text
          x="100"
          y="118"
          textAnchor="middle"
          fontSize="11"
          fontFamily="'Inter Tight', sans-serif"
          fontStyle="italic"
          fontWeight="500"
          letterSpacing="2"
          fill="#D4AF37"
        >
          WE DEFEND WHAT YOU EARN
        </text>
      </svg>
    </motion.div>
  );
}
