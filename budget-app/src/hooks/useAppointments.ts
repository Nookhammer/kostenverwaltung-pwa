import { useMemo } from "react";

export type Appointment = {
  id?: string;
  title?: string;
  date?: string;
  completed?: boolean;
  recurrence?: string;
};

export type AppointmentItem = {
  id: string;
  name: string;
  appointments?: Appointment[];
};

export function useAppointments(items: AppointmentItem[]) {
  return useMemo(() => {
    const activeAppointments = (item: AppointmentItem) => (item.appointments || []).filter(appointment => !appointment.completed && appointment.date).sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

    const upcomingAppointments = () => items.flatMap(item => activeAppointments(item).map(appointment => ({ item, appointment }))).sort((a, b) => String(a.appointment.date || "").localeCompare(String(b.appointment.date || "")));

    const appointmentState = (appointment: Appointment) => {
      const today = new Date().toISOString().slice(0, 10);
      const soon = new Date();
      soon.setDate(soon.getDate() + 30);
      const soonDate = soon.toISOString().slice(0, 10);
      if ((appointment.date || "") < today) return { key: "appointments.overdue", className: "appointment-overdue" };
      if ((appointment.date || "") <= soonDate) return { key: "appointments.dueSoon", className: "appointment-soon" };
      return { key: "appointments.scheduled", className: "appointment-scheduled" };
    };

    return { activeAppointments, upcomingAppointments, appointmentState };
  }, [items]);
}
