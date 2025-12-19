
import React, { useState } from 'react';
import { Nurse } from '../types';

interface StaffDirectoryProps {
  nurses: Nurse[];
  onAddNurse: () => void;
  onEditNurse: (nurse: Nurse) => void;
  onViewNurse: (nurse: Nurse) => void;
}

const StaffDirectory: React.FC<StaffDirectoryProps> = ({ nurses, onAddNurse, onEditNurse, onViewNurse }) => {
  const [search, setSearch] = useState('');

  const filteredNurses = nurses.filter(n => 
    n.name.toLowerCase().includes(search.toLowerCase()) || 
    n.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-text-main tracking-tight">รายชื่อพยาบาล</h2>
          <p className="text-text-secondary mt-1">จัดการและประสานงานข้อมูลบุคลากรในธีมชมพูสดใส</p>
        </div>
        <button 
          onClick={onAddNurse}
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-primary/30"
        >
          <span className="material-symbols-outlined">person_add</span>
          <span>เพิ่มพยาบาลใหม่</span>
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-primary-light shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary opacity-60 group-focus-within:opacity-100 transition-opacity">search</span>
          <input 
            type="text" 
            placeholder="ค้นหาชื่อพยาบาล หรือแผนก..."
            className="w-full pl-10 pr-4 py-3 bg-primary-light/30 border-none rounded-2xl text-sm placeholder-text-secondary focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-12">
        {filteredNurses.map((nurse) => (
          <div key={nurse.id} className="cute-card bg-white rounded-[2rem] border-2 border-primary-light shadow-sm overflow-hidden flex flex-col group/card">
            <div className="p-6">
              <div className="flex items-center gap-5">
                <div className="relative cursor-pointer" onClick={() => onViewNurse(nurse)}>
                  <div className="size-24 rounded-3xl bg-primary-light border-4 border-white shadow-md overflow-hidden transition-transform group-hover/card:scale-105">
                    <img src={nurse.avatar} alt={nurse.name} className="size-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop'; }} />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 size-6 rounded-full border-4 border-white shadow-sm ${
                    nurse.status === 'On Duty' ? 'bg-green-500' : 
                    nurse.status === 'On Break' ? 'bg-orange-500' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xl font-black text-text-main truncate leading-tight hover:text-primary cursor-pointer transition-colors" onClick={() => onViewNurse(nurse)}>{nurse.name}</h4>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1 opacity-80">{nurse.department}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-text-secondary">
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    <span className="text-xs font-bold">{nurse.phone || 'ไม่ระบุ'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary-light/50 rounded-2xl border border-primary-light/50 space-y-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-primary">
                    <span>วันที่สะดวก</span>
                    <span className="text-[10px] bg-white px-2 py-0.5 rounded-full shadow-sm">Recommended</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {nurse.availableDays && nurse.availableDays.length > 0 ? (
                      nurse.availableDays.map(day => (
                        <span key={day} className="px-2.5 py-1 bg-primary text-white text-[9px] font-black rounded-lg">
                          {day}
                        </span>
                      ))
                    ) : (
                      <span className="text-[9px] text-text-secondary/40 font-medium italic">ไม่ได้ระบุ</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-auto px-6 py-4 bg-primary-light border-t border-primary-light flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-text-secondary uppercase">กะการทำงานล่าสุด</span>
                <span className="text-xs font-black text-text-main">{nurse.shift}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => onViewNurse(nurse)} className="size-9 rounded-xl bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-primary-light shadow-sm"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
                <button onClick={() => onEditNurse(nurse)} className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-black shadow-md hover:bg-primary-dark transition-all">แก้ไข</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffDirectory;
