
export interface Nurse {
  id: string;
  name: string;
  department: string;
  shift: string;
  status: 'On Duty' | 'Check-in Soon' | 'On Break' | 'Off Duty';
  avatar: string;
  phone?: string;
  unavailableDays?: string[]; // วันที่ไม่สะดวก (Weekly)
  availableDays?: string[];   // วันที่สะดวก (Weekly) - เพิ่มใหม่
  availableDates?: number[]; // วันที่สะดวก (Monthly)
}

export interface UpcomingShift {
  id: string;
  nurseName: string;
  department: string;
  time: string;
  day: 'Today' | 'Tmrw';
  avatar: string;
}

export interface DeptStat {
  name: string;
  current: number;
  total: number;
  colorClass: string;
}

export interface NotificationItem {
  id: string;
  type: 'swap' | 'warning' | 'success';
  message: string;
  time: string;
  icon: string;
}

export type ViewType = 'dashboard' | 'staff' | 'schedule' | 'requests' | 'settings';
