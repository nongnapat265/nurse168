
import React from 'react';
import { Nurse } from '../types';

interface OnDutyModalProps {
  isOpen: boolean;
  onClose: () => void;
  nurses: Nurse[];
}

const OnDutyModal: React.FC<OnDutyModalProps> = ({ isOpen, onClose, nurses }) => {
  if (!isOpen) return null;

  const onDutyNurses = nurses.filter(n => n.status === 'On Duty');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text-main/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border-4 border-primary-light">
        <div className="p-8 border-b-2 border-primary-light flex justify-between items-center bg-primary-light/30">
          <div>
            <h3 className="text-2xl font-black text-text-main flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-primary">medical_services</span>
              บุคลากรที่กำลังปฏิบัติหน้าที่
            </h3>
            <p className="text-text-secondary text-sm font-bold mt-1">แสดงรายชื่อพยาบาลและจุดปฏิบัติงาน ณ ปัจจุบัน</p>
          </div>
          <button onClick={onClose} className="size-12 rounded-2xl bg-white hover:bg-primary-light text-text-secondary hover:text-primary transition-all shadow-sm flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide space-y-4">
          {onDutyNurses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {onDutyNurses.map((nurse) => (
                <div key={nurse.id} className="bg-background-light p-4 rounded-[2rem] border-2 border-primary-light/50 flex items-center gap-4 hover:border-primary transition-all group">
                  <div className="size-16 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0">
                    <img src={nurse.avatar} className="size-full object-cover group-hover:scale-110 transition-transform" alt={nurse.name} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-black text-text-main truncate group-hover:text-primary transition-colors">{nurse.name}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                      <p className="text-xs font-bold text-text-secondary truncate">{nurse.department}</p>
                    </div>
                    <div className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                       <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
                       <span className="text-[9px] font-black uppercase tracking-tighter">เข้าเวร: {nurse.shift}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
               <span className="material-symbols-outlined text-6xl text-primary-light">person_off</span>
               <p className="text-text-secondary font-bold mt-4">ไม่มีบุคลากรที่กำลังปฏิบัติหน้าที่ในขณะนี้</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-primary-light/10 border-t-2 border-primary-light text-center">
           <p className="text-xs font-bold text-text-secondary italic">ข้อมูลอัปเดตแบบเรียลไทม์ตามการบันทึกเวลาเข้า-ออกเวร</p>
        </div>
      </div>
    </div>
  );
};

export default OnDutyModal;
