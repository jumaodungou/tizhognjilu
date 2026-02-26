import { useState, useEffect, useCallback } from "react";
import { format } from "date-fns";
import { WeightInput } from "./components/WeightInput";
import { CalendarView } from "./components/CalendarView";
import { TrendView } from "./components/TrendView";

type View = "input" | "calendar" | "trend";

const STORAGE_KEY = "weight_tracker_data";

function loadWeightData(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveWeightData(data: Record<string, number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function App() {
  const [weightData, setWeightData] = useState<Record<string, number>>(loadWeightData);
  const [view, setView] = useState<View>("input");
  const [editDate, setEditDate] = useState<string | null>(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isHistorical, setIsHistorical] = useState(false);

  const todayStr = format(new Date(), "yyyy-MM-dd");

  // On first load, check if today's weight exists
  useEffect(() => {
    if (weightData[todayStr]) {
      setView("calendar");
    }
  }, []);

  const handleSubmitWeight = useCallback(
    (date: string, weight: number) => {
      const newData = { ...weightData, [date]: weight };
      setWeightData(newData);
      saveWeightData(newData);
      setEditDate(null);
      setIsEdit(false);
      setIsHistorical(false);
      setView("calendar");
    },
    [weightData]
  );

  const handleEdit = useCallback((date: string) => {
    setEditDate(date);
    setIsEdit(true);
    setIsHistorical(false);
    setView("input");
  }, []);

  const handleAdd = useCallback((date: string) => {
    setEditDate(date);
    setIsEdit(false);
    setIsHistorical(true);
    setView("input");
  }, []);

  const handleBackToCalendar = useCallback(() => {
    setEditDate(null);
    setIsEdit(false);
    setIsHistorical(false);
    setView("calendar");
  }, []);

  const handleSwitchToTrend = useCallback(() => {
    setView("trend");
  }, []);

  const handleBackFromTrend = useCallback(() => {
    setView("calendar");
  }, []);

  const inputDate = editDate || todayStr;
  const initialWeight = isEdit && editDate ? String(weightData[editDate] || "") : "";

  return (
    <div
      className="w-full max-w-[430px] mx-auto min-h-screen overflow-hidden"
      style={{ WebkitFontSmoothing: "antialiased" }}
    >
      {view === "input" && (
        <WeightInput
          date={inputDate}
          initialWeight={initialWeight}
          isEdit={isEdit}
          isHistorical={isHistorical}
          onSubmit={handleSubmitWeight}
          onBack={isEdit || isHistorical ? handleBackToCalendar : undefined}
        />
      )}
      {view === "calendar" && (
        <CalendarView
          weightData={weightData}
          onEdit={handleEdit}
          onAdd={handleAdd}
          onSwitchToTrend={handleSwitchToTrend}
        />
      )}
      {view === "trend" && (
        <TrendView weightData={weightData} onBack={handleBackFromTrend} />
      )}
    </div>
  );
}
