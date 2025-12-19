
import React from 'react';
import { Nurse } from '../types';

interface NurseDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  nurse: Nurse | null;
  onEdit: (nurse: Nurse) => void;
}

const NurseDetailsModal: React.FC<NurseDetailsModalProps> = ({ isOpen, onClose, nurse, onEdit }) => {
  if (!isOpen || !nurse) return null;

  const getStatusColor = (status: Nurse['status']) => {
    switch (status) {
      case 'On Duty': return 'bg-green-500';
      case 'On Break': return 'bg-orange-500';
      case 'Check-in Soon': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text-main/60 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border-4 border-primary-light">
        <div className="h-32 bg-gradient-to-r from-primary-dark to-primary relative">
          <button onClick={onClose} className="absolute top-4 right-4 size-10 rounded-full bg-black/10 hover:bg-black/20 text-white flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="px-8 pb-8 -mt-16 flex-1 text-center">
          <div className="inline-block relative">
            <div className="size-32 rounded-[2rem] bg-white p-1 shadow-xl">
              <img src={nurse.avatar} alt={nurse.name} className="size-full object-cover rounded-[1.8rem]" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop'; }} />
            </div>
            <div className={`absolute bottom-1 right-1 size-8 rounded-full border-4 border-white shadow-md ${getStatusColor(nurse.status)}`}></div>
          </div>

          <div className="mt-4">
            <h3 className="text-2xl font-black text-text-main leading-tight">{nurse.name}</h3>
            <div className="flex items-center justify-center gap-2 mt-1">
               <span className="text-primary font-black uppercase text-xs tracking-widest">{nurse.department}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-primary-light/50 p-4 rounded-2xl text-left border border-primary-light">
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-sm">call</span>
                <span className="text-[10px] font-black uppercase tracking-wider">เบอร์โทรศัพท์</span>
              </div>
              <p className="font-bold text-text-main">{nurse.phone || 'ไม่ระบุ'}</p>
            </div>
            <div className="bg-primary-light/50 p-4 rounded-2xl text-left border border-primary-light">
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span className="text-[10px] font-black uppercase tracking-wider">กะปัจจุบัน</span>
              </div>
              <p className="font-bold text-text-main">{nurse.shift}</p>
            </div>
          </div>

          <div className="mt-6 space-y-5 text-left bg-white p-4 rounded-3xl border border-primary-light">
            {/* Weekly Available */}
            <div>
               <h4 className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">verified</span>
                 วันที่สะดวก (รายสัปดาห์)
               </h4>
               <div className="flex flex-wrap gap-1.5">
                  {nurse.availableDays && nurse.availableDays.length > 0 ? (
                    nurse.availableDays.map(day => (
                      <span key={day} className="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-lg shadow-sm">
                        {day}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-text-secondary/40 font-medium italic">ไม่ได้ระบุ</span>
                  )}
               </div>
            </div>

            {/* Weekly Unavailable */}
            <div>
               <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">event_busy</span>
                 วันที่ไม่สะดวก (รายสัปดาห์)
               </h4>
               <div className="flex flex-wrap gap-1.5">
                  {nurse.unavailableDays && nurse.unavailableDays.length > 0 ? (
                    nurse.unavailableDays.map(day => (
                      <span key={day} className="px-3 py-1 bg-rose-50 text-rose-500 text-[10px] font-bold rounded-lg border border-rose-100">
                        {day}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-text-secondary/40 font-medium italic">ไม่มีเงื่อนไข</span>
                  )}
               </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
             <button onClick={() => onEdit(nurse)} className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[20px]">edit</span>
                แก้ไขข้อมูลส่วนตัว
             </button>
             <button className="px-4 py-3 bg-primary-light text-primary hover:bg-primary/10 rounded-2xl transition-colors border border-primary-light">
                <span className="material-symbols-outlined">share</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseDetailsModal;
