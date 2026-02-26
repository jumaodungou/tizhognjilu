import { useMemo } from "react";
import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

interface TrendViewProps {
  weightData: Record<string, number>;
  onBack: () => void;
}

export function TrendView({ weightData, onBack }: TrendViewProps) {
  const sortedEntries = useMemo(() => {
    return Object.entries(weightData)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, weight]) => ({ date, weight }));
  }, [weightData]);

  const maxWeight = useMemo(
    () => Math.max(...sortedEntries.map((e) => e.weight), 1),
    [sortedEntries]
  );
  const minWeight = useMemo(
    () => Math.min(...sortedEntries.map((e) => e.weight), 0),
    [sortedEntries]
  );

  const range = maxWeight - minWeight || 1;

  const grouped = useMemo(() => {
    const map: Record<string, { date: string; weight: number }[]> = {};
    sortedEntries.forEach((entry) => {
      const monthKey = entry.date.slice(0, 7);
      if (!map[monthKey]) map[monthKey] = [];
      map[monthKey].push(entry);
    });
    return Object.entries(map);
  }, [sortedEntries]);

  if (sortedEntries.length === 0) {
    return (
      <div className="min-h-screen w-full bg-[#f2f2f7] flex flex-col items-center justify-center px-6">
        <p className="text-gray-400" style={{ fontSize: "0.9rem" }}>
          暂无体重数据
        </p>
        <motion.button
          className="mt-6 px-6 py-2 rounded-full text-gray-500"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(0,0,0,0.06)",
            fontSize: "0.85rem",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
        >
          返回
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f2f2f7] flex flex-col">
      {/* Header */}
      <div className="pt-12 px-5 pb-4 flex items-center gap-3">
        <motion.button
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
          whileTap={{ scale: 0.85 }}
          onClick={onBack}
        >
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </motion.button>
        <h1
          className="text-gray-800"
          style={{ fontSize: "1.5rem", fontWeight: 300 }}
        >
          体重趋势
        </h1>
      </div>

      {/* Stats bar */}
      <div className="px-5 mb-6">
        <div
          className="rounded-2xl p-4 flex justify-around"
          style={{
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0,0,0,0.04)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
          }}
        >
          <div className="text-center">
            <p className="text-gray-400" style={{ fontSize: "0.65rem" }}>
              最高
            </p>
            <p
              className="text-gray-700 mt-1"
              style={{ fontSize: "1.1rem", fontWeight: 200 }}
            >
              {maxWeight}
            </p>
          </div>
          <div className="w-[1px] bg-gray-200" />
          <div className="text-center">
            <p className="text-gray-400" style={{ fontSize: "0.65rem" }}>
              最低
            </p>
            <p
              className="text-gray-700 mt-1"
              style={{ fontSize: "1.1rem", fontWeight: 200 }}
            >
              {minWeight}
            </p>
          </div>
          <div className="w-[1px] bg-gray-200" />
          <div className="text-center">
            <p className="text-gray-400" style={{ fontSize: "0.65rem" }}>
              记录天数
            </p>
            <p
              className="text-gray-700 mt-1"
              style={{ fontSize: "1.1rem", fontWeight: 200 }}
            >
              {sortedEntries.length}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 px-5 pb-12 overflow-y-auto">
        {grouped.map(([monthKey, entries], gi) => (
          <div key={monthKey} className="mb-6">
            {/* Month label */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className="px-3 py-1 rounded-full"
                style={{
                  background: "rgba(99,102,241,0.08)",
                  border: "1px solid rgba(99,102,241,0.1)",
                }}
              >
                <span
                  className="text-indigo-500"
                  style={{ fontSize: "0.7rem" }}
                >
                  {format(new Date(monthKey + "-01"), "yyyy年M月", {
                    locale: zhCN,
                  })}
                </span>
              </div>
              <div className="flex-1 h-[1px] bg-gray-200/60" />
            </div>

            {/* Entries */}
            {entries.map((entry, i) => {
              const barPercent =
                ((entry.weight - minWeight + range * 0.1) / (range * 1.2)) *
                100;

              return (
                <motion.div
                  key={entry.date}
                  className="flex items-center gap-3 mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: (gi * entries.length + i) * 0.03,
                  }}
                >
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center w-5 shrink-0">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        background:
                          i === 0 && gi === 0
                            ? "rgb(99,102,241)"
                            : "rgba(99,102,241,0.3)",
                        boxShadow:
                          i === 0 && gi === 0
                            ? "0 0 8px rgba(99,102,241,0.4)"
                            : "none",
                      }}
                    />
                    {(i < entries.length - 1 ||
                      gi < grouped.length - 1) && (
                      <div className="w-[1px] h-8 bg-gray-200/60" />
                    )}
                  </div>

                  {/* Date */}
                  <div className="w-10 shrink-0">
                    <span
                      className="text-gray-400"
                      style={{ fontSize: "0.7rem" }}
                    >
                      {format(new Date(entry.date + "T00:00:00"), "M/d")}
                    </span>
                  </div>

                  {/* Bar */}
                  <div
                    className="flex-1 h-8 relative rounded-xl overflow-hidden"
                    style={{
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(0,0,0,0.03)",
                    }}
                  >
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 rounded-xl flex items-center justify-end pr-3"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(99,102,241,0.06), rgba(99,102,241,0.18))",
                        borderRight: "2px solid rgba(99,102,241,0.3)",
                      }}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.max(barPercent, 20)}%`,
                      }}
                      transition={{
                        duration: 0.6,
                        delay: (gi * entries.length + i) * 0.03,
                        ease: "easeOut",
                      }}
                    >
                      <span
                        className="text-gray-600 whitespace-nowrap"
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 400,
                        }}
                      >
                        {entry.weight}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
