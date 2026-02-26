import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Check, ChevronLeft } from "lucide-react";

interface WeightInputProps {
  date: string; // YYYY-MM-DD
  initialWeight?: string;
  isEdit?: boolean;
  isHistorical?: boolean;
  onSubmit: (date: string, weight: number) => void;
  onBack?: () => void;
}

function formatDateCN(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const weekDays = ["日", "一", "二", "三", "四", "五", "六"];
  const weekDay = weekDays[d.getDay()];
  return `${year}年${month}月${day}日 星期${weekDay}`;
}

function getPromptText(isEdit: boolean, isHistorical: boolean) {
  if (isEdit) return "请输入体重";
  if (isHistorical) return "请录入体重";
  return "今天体重还没录入哦";
}

export function WeightInput({
  date,
  initialWeight,
  isEdit,
  isHistorical,
  onSubmit,
  onBack,
}: WeightInputProps) {
  const [weight, setWeight] = useState(initialWeight || "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setWeight(initialWeight || "");
  }, [initialWeight, date]);

  const handleSubmit = () => {
    const val = parseFloat(weight);
    if (val > 0 && val < 999) {
      onSubmit(date, val);
    }
  };

  const handleLineClick = () => {
    inputRef.current?.focus();
  };

  const showBack = isEdit || isHistorical;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f2f2f7] flex flex-col items-center justify-center px-6">
      {/* Aurora / flowing glow background - light version */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(99,102,241,0) 70%)",
            filter: "blur(80px)",
            top: "-20%",
            left: "-30%",
          }}
          animate={{
            x: [0, 200, 100, 0],
            y: [0, 100, 250, 0],
            scale: [1, 1.3, 0.9, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.12) 0%, rgba(168,85,247,0) 70%)",
            filter: "blur(80px)",
            top: "30%",
            right: "-20%",
          }}
          animate={{
            x: [0, -150, -50, 0],
            y: [0, -80, 100, 0],
            scale: [1, 0.8, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 70%)",
            filter: "blur(60px)",
            bottom: "-10%",
            left: "10%",
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -120, -50, 0],
            scale: [1, 1.1, 0.85, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.08) 0%, rgba(236,72,153,0) 70%)",
            filter: "blur(70px)",
            top: "50%",
            left: "40%",
          }}
          animate={{
            x: [0, -80, 60, 0],
            y: [0, 60, -40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-indigo-400/15"
          style={{
            top: `${20 + i * 12}%`,
            left: `${10 + i * 15}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Back button */}
      {showBack && onBack && (
        <motion.button
          className="absolute top-14 left-5 z-20 w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
          whileTap={{ scale: 0.85 }}
          onClick={onBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </motion.button>
      )}

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-sm flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Date */}
        <motion.div
          className="text-gray-400 tracking-widest mb-2"
          style={{ fontSize: "0.75rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {formatDateCN(date)}
        </motion.div>

        {/* Prompt */}
        <motion.div
          className="text-gray-600 mb-16 tracking-wide"
          style={{ fontSize: "0.9rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {getPromptText(!!isEdit, !!isHistorical)}
        </motion.div>

        {/* Weight input area */}
        <motion.div
          className="w-full flex flex-col items-center cursor-text"
          onClick={handleLineClick}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div className="relative flex items-baseline gap-2 mb-3">
            <input
              ref={inputRef}
              type="number"
              inputMode="decimal"
              pattern="[0-9]*\.?[0-9]*"
              value={weight}
              onChange={(e) => {
                const v = e.target.value;
                if (v === "" || /^\d{0,3}\.?\d{0,1}$/.test(v)) {
                  setWeight(v);
                }
              }}
              placeholder="0.0"
              className="bg-transparent border-none outline-none text-center text-gray-800 w-32 caret-indigo-400 placeholder:text-gray-300"
              style={{
                fontSize: "3rem",
                fontWeight: 200,
                letterSpacing: "0.05em",
              }}
              autoFocus
            />
            <span className="text-gray-400" style={{ fontSize: "1rem" }}>
              斤
            </span>
          </div>

          {/* The line */}
          <div className="relative w-48 h-[1px]">
            <div className="absolute inset-0 bg-gray-300/50" />
            <motion.div
              className="absolute inset-0 h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(99,102,241,0.6), transparent)",
              }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>

        {/* Submit button */}
        <motion.button
          className="mt-16 w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: weight
              ? "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(129,140,248,0.9))"
              : "rgba(99,102,241,0.1)",
            backdropFilter: "blur(20px)",
            border: weight
              ? "1px solid rgba(99,102,241,0.3)"
              : "1px solid rgba(99,102,241,0.15)",
            boxShadow: weight
              ? "0 4px 20px rgba(99,102,241,0.3)"
              : "none",
          }}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: weight ? 1 : 0.4, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Check
            className="w-6 h-6"
            style={{ color: weight ? "#fff" : "rgba(99,102,241,0.4)" }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
}
