
import React from 'react';
import { UpcomingShift } from '../types';

interface UpcomingShiftsProps {
  shifts: UpcomingShift[];
}

const UpcomingShifts: React.FC<UpcomingShiftsProps> = ({ shifts }) => {
  const getDayText = (day: string) => {
    return day === 'Today' ? 'วันนี้' : 'พรุ่งนี้';
  };

  return (
    <div className="bg-white rounded-2xl border border-primary-light shadow-sm p-6">
      <h3 className="text-lg font-bold text-text-main mb-4">เวรที่กำลังจะถึง</h3>
      <div className="space-y-4">
        {shifts.map((shift) => (
          <div key={shift.id} className="flex items-center gap-3 p-3 rounded-xl bg-background-light border border-transparent hover:border-primary-light transition-all cursor-default">
            <div 
              className="size-10 rounded-full bg-cover bg-center border border-white shadow-sm"
              style={{ backgroundImage: `url("${shift.avatar}")` }}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-text-main truncate">{shift.nurseName}</p>
              <p className="text-xs text-text-secondary truncate">{shift.department}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-primary">{shift.time}</p>
              <p className="text-[10px] text-text-secondary uppercase">{getDayText(shift.day)}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 text-center text-sm font-bold text-primary py-2 hover:bg-primary-light rounded-lg transition-colors">
        ดูตารางเวรทั้งหมด
      </button>
    </div>
  );
};

export default UpcomingShifts;
