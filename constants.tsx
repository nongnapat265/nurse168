
import { Nurse, UpcomingShift, DeptStat, NotificationItem } from './types';

export const IMAGES = {
  LOGO: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPhMfTQl-xJG3rOL4FAZ1Sw2aZ4PBGlar1dEz2l4tzxbW3SwfnD7BTec5JXaPbQYbaii-L0vz-FcBsYu3ts5289asqWm710B6xib708J8qOk7IObj1Mc8TRojgQYpB4J6NGkV5RWWRAgAJmJPZ6x_HLBv6cZDIHNFxebq7zPCARZPqrlczHuasJnNZh1eqbIbnbvsdY4a9jccB-e-L3fLWyMPE7T4rc8GorIfj5cAr-iKdnnP3LifARd1Mczlw1qJnKNDloVTf64",
  USER_PROFILE: "https://images.unsplash.com/photo-1494516192674-b82b5f1e61dc?q=80&w=200&h=200&fit=crop", // รูปดอกไม้สำหรับโปรไฟล์หลัก
  FLOWER_AVATARS: {
    M1: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=200&h=200&fit=crop", // ทานตะวัน
    M2: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=200&h=200&fit=crop", // ลีลาวดี
    M3: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?q=80&w=200&h=200&fit=crop", // ลิลลี่ขาว
    M4: "https://images.unsplash.com/photo-1520323232427-6b62304bef91?q=80&w=200&h=200&fit=crop", // ทิวลิปแดง
    M5: "https://images.unsplash.com/photo-1519378344158-2be70a69a47d?q=80&w=200&h=200&fit=crop", // เยอร์บีร่า
    F1: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop", // กุหลาบชมพู
    F2: "https://images.unsplash.com/photo-1464334453983-c0230f23098d?q=80&w=200&h=200&fit=crop", // เดซี่
    F3: "https://images.unsplash.com/photo-1528722828814-77b9b83acf48?q=80&w=200&h=200&fit=crop", // ลาเวนเดอร์
    F4: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=200&h=200&fit=crop", // บัว
    F5: "https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=200&h=200&fit=crop", // ซากุระ
  }
};

export const NURSES: Nurse[] = [
  { id: '1', name: 'พญบ. ธัชชวิทย์', department: 'แผนกฉุกเฉิน (ER)', shift: '08:00 - 16:00', status: 'On Duty', avatar: IMAGES.FLOWER_AVATARS.M1, phone: '081-111-2233', unavailableDays: ['อาทิตย์'], availableDays: ['จันทร์', 'อังคาร', 'ศุกร์'], availableDates: [1, 2, 5, 10, 15] },
  { id: '2', name: 'พญบ. ภูวดล', department: 'แผนกผู้ป่วยหนัก (ICU)', shift: '16:00 - 00:00', status: 'On Duty', avatar: IMAGES.FLOWER_AVATARS.M2, phone: '081-222-3344', unavailableDays: ['เสาร์'], availableDays: ['พุธ', 'พฤหัสบดี'], availableDates: [3, 4, 8, 12, 18] },
  { id: '3', name: 'พญบ. จักรพรรดิ', department: 'แผนกกุมารเวชกรรม', shift: '08:00 - 16:00', status: 'Check-in Soon', avatar: IMAGES.FLOWER_AVATARS.M3, phone: '081-333-4455', unavailableDays: ['พฤหัสบดี'], availableDays: ['จันทร์', 'พุธ', 'ศุกร์'], availableDates: [7, 14, 21, 28] },
  { id: '4', name: 'พญบ. ธนาภัทร', department: 'แผนกศัลยกรรม', shift: '12:00 - 20:00', status: 'Off Duty', avatar: IMAGES.FLOWER_AVATARS.M4, phone: '081-444-5566', unavailableDays: ['จันทร์'], availableDays: ['อังคาร', 'เสาร์'], availableDates: [6, 13, 20, 27] },
  { id: '5', name: 'พญบ. ณฐพร', department: 'วอร์ด 4', shift: '00:00 - 08:00', status: 'Off Duty', avatar: IMAGES.FLOWER_AVATARS.M5, phone: '081-555-6677', unavailableDays: ['อังคาร'], availableDays: ['จันทร์', 'พฤหัสบดี'], availableDates: [1, 10, 20, 30] },
  { id: '6', name: 'พญบ. มาลิณี', department: 'แผนกฉุกเฉิน (ER)', shift: '08:00 - 16:00', status: 'On Break', avatar: IMAGES.FLOWER_AVATARS.F1, phone: '081-666-7788', unavailableDays: [], availableDays: ['จันทร์', 'อังคาร', 'พุธ'], availableDates: [2, 4, 6, 8, 10] },
  { id: '7', name: 'พญบ. สุภาวดี', department: 'แผนกผู้ป่วยหนัก (ICU)', shift: '16:00 - 00:00', status: 'On Duty', avatar: IMAGES.FLOWER_AVATARS.F2, phone: '081-777-8899', unavailableDays: ['พุธ'], availableDays: ['เสาร์', 'อาทิตย์'], availableDates: [11, 12, 13, 14, 15] },
  { id: '8', name: 'พญบ. กานต์พิชชา', department: 'แผนกกุมารเวชกรรม', shift: '08:00 - 16:00', status: 'On Duty', avatar: IMAGES.FLOWER_AVATARS.F3, phone: '081-888-9900', unavailableDays: [], availableDays: ['จันทร์', 'พฤหัสบดี', 'ศุกร์'], availableDates: [5, 15, 25] },
  { id: '9', name: 'พญบ. สุพิชชา', department: 'แผนกศัลยกรรม', shift: '12:00 - 20:00', status: 'Check-in Soon', avatar: IMAGES.FLOWER_AVATARS.F4, phone: '081-999-0011', unavailableDays: ['เสาร์', 'อาทิตย์'], availableDays: ['อังคาร', 'พุธ'], availableDates: [1, 3, 5, 7, 9] },
  { id: '10', name: 'พญบ. วลัญญา', department: 'วอร์ด 4', shift: '16:00 - 00:00', status: 'Off Duty', avatar: IMAGES.FLOWER_AVATARS.F5, phone: '081-000-1122', unavailableDays: ['จันทร์'], availableDays: ['พุธ', 'ศุกร์'], availableDates: [10, 20, 25] },
];

export const UPCOMING: UpcomingShift[] = [
  { id: 'u1', nurseName: 'พญบ. ธนาภัทร', department: 'แผนกศัลยกรรม • บ่าย', time: '16:00', day: 'Today', avatar: IMAGES.FLOWER_AVATARS.M4 },
  { id: 'u2', nurseName: 'พญบ. สุภาวดี', department: 'ICU • บ่าย', time: '16:00', day: 'Today', avatar: IMAGES.FLOWER_AVATARS.F2 },
  { id: 'u3', nurseName: 'พญบ. ณฐพร', department: 'วอร์ด 4 • ดึก', time: '00:00', day: 'Tmrw', avatar: IMAGES.FLOWER_AVATARS.M5 },
];

export const DEPT_STATS: DeptStat[] = [
  { name: 'แผนกฉุกเฉิน (ER)', current: 12, total: 15, colorClass: 'bg-primary' },
  { name: 'แผนกผู้ป่วยหนัก (ICU)', current: 8, total: 10, colorClass: 'bg-pink-400' },
  { name: 'แผนกกุมารเวชกรรม', current: 15, total: 15, colorClass: 'bg-rose-400' },
  { name: 'แผนกศัลยกรรม', current: 6, total: 10, colorClass: 'bg-orange-400' },
];

export const NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', type: 'swap', message: 'คำร้องขอแลกเวร: พญบ. มาลิณี ↔ พญบ. ธัชชวิทย์', time: '10 นาทีที่แล้ว', icon: 'swap_horiz' },
  { id: 'n2', type: 'warning', message: 'แจ้งเตือนพยาบาลไม่พอ: เวรดึก แผนก ICU', time: '1 ชั่วโมงที่แล้ว', icon: 'warning' },
  { id: 'n3', type: 'success', message: 'ประกาศตารางเวรประจำสัปดาห์แล้ว', time: '2 ชั่วโมงที่แล้ว', icon: 'check_circle' },
];
