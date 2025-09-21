'use client'

import { useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useDispatch, useSelector } from "react-redux";
import { dateSlice } from "../../../../lib/slices/dateSlice";
import { RootState } from "../../../../lib/store";

interface DatePickerCustomizeProps {
  type: "from" | "to";
}

export default function DatePickerCustomize({ type }: DatePickerCustomizeProps) {
  const dispatch = useDispatch();
  const { from, to } = useSelector((state: RootState) => state.date);

  const [selected, setSelected] = useState<Date | undefined>(
    type === "from" ? (from ? new Date(from) : undefined) : (to ? new Date(to) : undefined)
  );

  useEffect(() => {
    if (type === "from") {
      dispatch(dateSlice.actions.setDateRange({ from: selected?.toISOString(), to }));
    } else {
      dispatch(dateSlice.actions.setDateRange({ from, to: selected?.toISOString() }));
    }
  }, [selected, dispatch, from, to, type]);

  return (
    <DayPicker
      animate
      mode="single"
      selected={selected}
      onSelect={setSelected}
      footer={
        selected
          ? `Selected: ${selected.toLocaleDateString()}`
          : "Pick a day."
      }
    />
  );
}
