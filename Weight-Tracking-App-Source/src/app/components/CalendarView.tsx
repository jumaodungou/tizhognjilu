import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Pencil,
  Plus,
} from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
  isFuture,
} from "date-fns";
import { zhCN } from "date-fns/locale";

interface CalendarViewProps {
  weightData: Record<string, number>;
  onEdit: (date: string) => void;
  onAdd: (date: string) => void;
  onSwitchToTrend: () => void;
}

export function CalendarView({
  weightData,
  onEdit,
  onAdd,
  onSwitchToTrend,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const today = new Date();
  const todayStr = format(today, "yyyy-MM-dd");
  const todayWeight = weightData[todayStr];

  const weeks = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const rows: Date[][] = [];
    let day = calStart;
    while (day <= calEnd) {
      const week: Date[] = [];
      for (let i = 0; i < 7; i++) {
        week.push(day);
        day = addDays(day, 1);
      }
      rows.push(week);
    }
    return rows;
  }, [currentMonth]);

  const weekDays = ["一", "二", "三", "四", "五", "六", "日"];

  return (
    <div className="min-h-screen w-full bg-[#f2f2f7] flex flex-col">
      {/* Header */}
      <div className="pt-12 px-5 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1
              className="text-gray-800"
              style={{ fontSize: "1.5rem", fontWeight: 300 }}
            >
              体重记录
            </h1>
            {todayWeight && (
              <p
                className="text-gray-400 mt-1"
                style={{ fontSize: "0.8rem" }}
              >
                今日体重: {todayWeight} 斤
              </p>
            )}
          </div>
          <motion.button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
            whileTap={{ scale: 0.9 }}
            onClick={onSwitchToTrend}
          >
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </motion.button>
        </div>

        {/* Month navigation */}
        <div
          className="flex items-center justify-between mb-5 px-1 py-2 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0,0,0,0.04)",
          }}
        >
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="w-8 h-8 flex items-center justify-center rounded-full"
          >
            <ChevronLeft className="w-4 h-4 text-gray-400" />
          </motion.button>
          <span
            className="text-gray-700"
            style={{ fontSize: "0.95rem", fontWeight: 400 }}
          >
            {format(currentMonth, "yyyy年M月", { locale: zhCN })}
          </span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="w-8 h-8 flex items-center justify-center rounded-full"
          >
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </motion.button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((d) => (
            <div
              key={d}
              className="text-center text-gray-400"
              style={{ fontSize: "0.7rem" }}
            >
              {d}
            </div>
          ))}
        </div>
      </div>

      {/* Calendar grid */}
      <div className="px-4 flex-1">
        <motion.div
          key={format(currentMonth, "yyyy-MM")}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl p-2"
          style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0,0,0,0.04)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
          }}
        >
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1 mb-0.5">
              {week.map((day) => {
                const dateStr = format(day, "yyyy-MM-dd");
                const weight = weightData[dateStr];
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isSelected = selectedDate === dateStr;
                const dayIsToday = isToday(day);
                const dayIsFuture = isFuture(day) && !dayIsToday;

                return (
                  <motion.button
                    key={dateStr}
                    className="relative flex flex-col items-center justify-center rounded-xl py-1.5"
                    style={{
                      minHeight: "52px",
                      background: isSelected
                        ? "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(129,140,248,0.08))"
                        : dayIsToday
                        ? "rgba(99,102,241,0.06)"
                        : "transparent",
                      border: isSelected
                        ? "1px solid rgba(99,102,241,0.2)"
                        : dayIsToday
                        ? "1px solid rgba(99,102,241,0.12)"
                        : "1px solid transparent",
                    }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      if (!dayIsFuture && isCurrentMonth) {
                        setSelectedDate(isSelected ? null : dateStr);
                      }
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: dayIsToday ? 500 : 300,
                        color: !isCurrentMonth
                          ? "rgba(0,0,0,0.12)"
                          : dayIsFuture
                          ? "rgba(0,0,0,0.2)"
                          : dayIsToday
                          ? "rgb(99,102,241)"
                          : "rgba(0,0,0,0.6)",
                      }}
                    >
                      {format(day, "d")}
                    </span>
                    {weight && isCurrentMonth ? (
                      <span
                        className="text-indigo-500/70 mt-0.5"
                        style={{ fontSize: "0.5rem" }}
                      >
                        {weight}
                      </span>
                    ) : null}
                    {!weight && dayIsToday && isCurrentMonth && (
                      <div className="w-1 h-1 rounded-full bg-indigo-400/40 mt-1" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom detail card */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            className="mx-5 mb-8 rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400" style={{ fontSize: "0.75rem" }}>
                  {format(
                    new Date(selectedDate + "T00:00:00"),
                    "M月d日 EEEE",
                    { locale: zhCN }
                  )}
                </p>
                {weightData[selectedDate] ? (
                  <p
                    className="text-gray-800 mt-1"
                    style={{ fontSize: "1.5rem", fontWeight: 200 }}
                  >
                    {weightData[selectedDate]}{" "}
                    <span
                      className="text-gray-300"
                      style={{ fontSize: "0.8rem" }}
                    >
                      斤
                    </span>
                  </p>
                ) : (
                  <p
                    className="text-gray-400 mt-1"
                    style={{ fontSize: "0.9rem" }}
                  >
                    暂无记录
                  </p>
                )}
              </div>
              {weightData[selectedDate] ? (
                <motion.button
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(99,102,241,0.08)",
                    border: "1px solid rgba(99,102,241,0.15)",
                  }}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => onEdit(selectedDate)}
                >
                  <Pencil className="w-3.5 h-3.5 text-indigo-500" />
                </motion.button>
              ) : (
                <motion.button
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(129,140,248,0.9))",
                    border: "1px solid rgba(99,102,241,0.3)",
                    boxShadow: "0 2px 10px rgba(99,102,241,0.25)",
                  }}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => onAdd(selectedDate)}
                >
                  <Plus className="w-4 h-4 text-white" />
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
