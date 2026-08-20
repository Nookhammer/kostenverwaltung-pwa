import { useMemo } from "react";

export function useDates() {
  return useMemo(() => {
    const addMonths = (dateValue: string, monthCount: number) => {
      const date = new Date(`${dateValue}T00:00:00`);
      date.setMonth(date.getMonth() + monthCount);
      return date.toISOString().slice(0, 10);
    };

    const localDateValue = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const monthsSince = (dateValue: string) => {
      const start = new Date(`${dateValue}T00:00:00`);
      const now = new Date();
      return Math.max(0, (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth() + 1);
    };

    return { addMonths, localDateValue, monthsSince };
  }, []);
}
