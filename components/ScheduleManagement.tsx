
import React, { useState, useMemo } from 'react';
import { DeptStat, Nurse } from '../types';

interface ScheduleManagementProps {
  deptStats: DeptStat[];
  nurses: Nurse[];
  onUpdateNurse?: (updatedNurse: Nurse) => void;
  onViewNurse?: (nurse: Nurse) => void;
}

interface LeaveDetail {
  nurseId: string;
  nurseName: string;
  date: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

const MONTHS = [
  "มกราคม 2567", "กุมภาพันธ์ 2567", "มีนาคม 2567", "เมษายน 2567", 
  "พฤษภาคม 2567", "มิถุนายน 2567", "กรกฎาคม 2567", "สิงหาคม 2567",
  "กันยายน 2567", "ตุลาคม 2567", "พฤศจิกายน 2567", "ธันวาคม 2567"
];

const ScheduleManagement: React.FC<ScheduleManagementProps> = ({ deptStats, nurses, onUpdateNurse, onViewNurse }) => {
  const [monthIndex, setMonthIndex] = useState(2); // เริ่มที่ มีนาคม
  const [isCycleApproved, setIsCycleApproved] = useState(false);
  const [approverName, setApproverName] = useState<string | null>(null);
  const [selectedLeave, setSelectedLeave] = useState<LeaveDetail | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [rejectionInput, setRejectionInput] = useState('');
  const [showRejectionForm, setShowRejectionForm] = useState(false);

  // วันที่ 1-31
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  // จำลองข้อมูลกะและการลา
  const getShiftForDate = (nurse: Nurse, date: number) => {
    const isSpecialLeave = (parseInt(nurse.id) === 2 && date === 5) || (parseInt(nurse.id) === 6 && date === 12);
    if (isSpecialLeave) {
      return { 
        code: 'L', 
        color: 'bg-yellow-300 text-yellow-900 border-2 border-yellow-400 animate-pulse', 
        label: 'ลากิจด่วน',
        reason: parseInt(nurse.id) === 2 ? 'ติดธุระครอบครัวกะทันหัน' : 'มีนัดพบแพทย์ด่วน',
      };
    }

    const dayName = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'][(date + 5) % 7];
    if (nurse.unavailableDays?.includes(dayName)) {
      return { code: 'OFF', color: 'bg-white text-text-secondary border border-primary-light shadow-sm', label: 'วันหยุด', time: 'พักผ่อน' };
    }
    
    const hash = (parseInt(nurse.id) + date + monthIndex) % 6;
    switch (hash) {
      case 0: return { code: 'M', color: 'bg-orange-400 text-white shadow-sm', label: 'กะเช้า', time: '08:00 - 16:00' };
      case 1: return { code: 'A', color: 'bg-fuchsia-200 text-fuchsia-800 shadow-sm', label: 'เวรบ่าย', time: '16:00 - 00:00' };
      case 2: return { code: 'N', color: 'bg-sky-300 text-sky-900 shadow-sm', label: 'เวรดึก', time: '00:00 - 08:00' };
      case 3: return { code: 'M', color: 'bg-orange-400 text-white shadow-sm', label: 'กะเช้า', time: '08:00 - 16:00' };
      case 4: return { code: 'A', color: 'bg-fuchsia-200 text-fuchsia-800 shadow-sm', label: 'เวรบ่าย', time: '16:00 - 00:00' };
      default: return { code: 'OFF', color: 'bg-white text-text-secondary border border-primary-light shadow-sm', label: 'วันหยุด', time: 'พักผ่อน' };
    }
  };

  const handleShiftClick = (nurse: Nurse, date: number) => {
    const shift = getShiftForDate(nurse, date);
    if (shift.code === 'L') {
      setSelectedLeave({
        nurseId: nurse.id,
        nurseName: nurse.name,
        date,
        reason: shift.reason || 'ไม่ระบุเหตุผล',
        status: 'pending'
      });
      setShowRejectionForm(false);
      setRejectionInput('');
    }
  };

  const handleApproveLeave = () => {
    if (selectedLeave) {
      alert(`อนุมัติการลาของ ${selectedLeave.nurseName} เรียบร้อยแล้ว สถานะจะอัปเดตในระบบทันที`);
      setSelectedLeave(null);
    }
  };

  const handleRejectLeave = () => {
    if (!rejectionInput.trim()) {
      alert("กรุณาระบุสาเหตุที่ไม่นุมัติ");
      return;
    }
    alert(`ส่งผลการไม่อนุมัติให้ ${selectedLeave?.nurseName} เรียบร้อยแล้ว\nสาเหตุ: ${rejectionInput}`);
    setSelectedLeave(null);
  };

  const handleApproveCycle = () => {
    if (isCycleApproved) {
      setIsCycleApproved(false);
      setApproverName(null);
    } else {
      setIsCycleApproved(true);
      setApproverName("พญบ. สมศรี มานะดี (หัวหน้าพยาบาล)");
    }
  };

  const filteredNurses = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return nurses.filter(nurse => 
      nurse.name.toLowerCase().includes(query) ||
      nurse.department.toLowerCase().includes(query)
    );
  }, [nurses, searchQuery]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Search & Month Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-[2.5rem] border border-primary-light shadow-sm">
        <div className="flex-1 flex flex-col md:flex-row items-center gap-4">
          <h2 className="text-3xl font-black text-text-main tracking-tight">จัดการตารางเวร</h2>
          <div className="relative group w-full max-w-sm">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary opacity-60">search</span>
            <input 
              type="text" 
              placeholder="ค้นหาพยาบาล หรือแผนก..."
              className="w-full pl-10 pr-4 py-2.5 bg-primary-light/40 border-none rounded-2xl text-sm placeholder-text-secondary focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center bg-primary-light rounded-2xl px-4 py-2 gap-3 border border-primary/10 shadow-inner">
            <button 
              onClick={() => setMonthIndex(prev => Math.max(0, prev - 1))}
              className="text-primary hover:scale-110 transition-transform disabled:opacity-30"
              disabled={monthIndex === 0}
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <span className="font-black text-sm text-primary min-w-[140px] text-center">{MONTHS[monthIndex]}</span>
            <button 
              onClick={() => setMonthIndex(prev => Math.min(MONTHS.length - 1, prev + 1))}
              className="text-primary hover:scale-110 transition-transform disabled:opacity-30"
              disabled={monthIndex === MONTHS.length - 1}
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
          <button 
            onClick={handleApproveCycle}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black transition-all shadow-lg ${
              isCycleApproved 
              ? 'bg-white border-2 border-green-500 text-green-600 shadow-green-100' 
              : 'bg-primary text-white hover:bg-primary-dark shadow-primary/30'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">{isCycleApproved ? 'verified' : 'task_alt'}</span>
            <span>{isCycleApproved ? 'อนุมัติรอบเวรแล้ว' : 'อนุมัติรอบเวร'}</span>
          </button>
        </div>
      </div>

      {/* Main Roster Grid */}
      <div className="bg-white rounded-[2.5rem] border-2 border-primary-light shadow-sm overflow-hidden relative">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary-light/50 border-b-2 border-primary-light">
                <th className="sticky left-0 z-30 bg-primary-light/95 backdrop-blur-sm p-4 text-left min-w-[240px] border-r-2 border-primary-light">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">บุคลากร</span>
                </th>
                {daysInMonth.map(day => (
                  <th key={day} className={`p-3 text-center min-w-[55px] border-r-2 border-primary-light/20 ${day % 7 === 0 || day % 7 === 1 ? 'bg-rose-50/40' : ''}`}>
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-text-secondary font-bold uppercase">
                        {['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][(day + 5 + monthIndex) % 7]}
                      </span>
                      <span className="text-sm font-black text-text-main">{day}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-light">
              {filteredNurses.map((nurse) => (
                <tr key={nurse.id} className="hover:bg-primary-light/10 transition-colors group">
                  <td 
                    className="sticky left-0 z-20 bg-white group-hover:bg-primary-light/5 p-4 border-r-2 border-primary-light cursor-pointer transition-colors"
                    onClick={() => onViewNurse && onViewNurse(nurse)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-primary-light border-2 border-white shadow-sm overflow-hidden shrink-0">
                        <img src={nurse.avatar} className="size-full object-cover" alt="" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-bold text-sm text-text-main truncate group-hover:text-primary transition-colors">{nurse.name}</span>
                        <span className="text-[9px] font-black text-text-secondary truncate uppercase">{nurse.department}</span>
                      </div>
                    </div>
                  </td>
                  {daysInMonth.map(day => {
                    const shift = getShiftForDate(nurse, day);
                    return (
                      <td key={day} className={`p-1.5 border-r-2 border-primary-light/10 ${day % 7 === 0 || day % 7 === 1 ? 'bg-rose-50/10' : ''}`}>
                        <div 
                          onClick={() => handleShiftClick(nurse, day)}
                          className={`size-10 flex items-center justify-center rounded-xl text-[10px] font-black cursor-pointer hover:scale-125 hover:z-30 transition-all border ${
                            shift.code === 'OFF' ? 'border-primary-light' : 'border-transparent'
                          } ${shift.color}`}
                        >
                          {shift.code}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Footer info within table container */}
        <div className="p-4 bg-primary-light/20 border-t border-primary-light flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <div className="size-3 rounded-full bg-orange-400"></div>
                 <span className="text-[10px] font-bold text-text-secondary">กะเช้า (M)</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="size-3 rounded-full bg-fuchsia-200 border border-fuchsia-300"></div>
                 <span className="text-[10px] font-bold text-text-secondary">กะบ่าย (A)</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="size-3 rounded-full bg-sky-300"></div>
                 <span className="text-[10px] font-bold text-text-secondary">กะดึก (N)</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="size-3 rounded-full bg-white border border-primary-light"></div>
                 <span className="text-[10px] font-bold text-text-secondary">วันหยุด (OFF)</span>
              </div>
           </div>
           
           {approverName && (
             <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-green-200 shadow-sm animate-in slide-in-from-right-4">
                <span className="material-symbols-outlined text-green-500 text-sm">verified</span>
                <span className="text-[11px] font-black text-text-main">ผู้อนุมัติรอบเวร: <span className="text-green-600">{approverName}</span></span>
             </div>
           )}
        </div>
      </div>

      {/* Leave Approval Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text-main/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl border-4 border-yellow-100 animate-in zoom-in-95 overflow-hidden">
            <div className="flex items-center gap-3 text-yellow-600 mb-6">
              <span className="material-symbols-outlined text-4xl">notification_important</span>
              <h3 className="text-xl font-black tracking-tight">คำร้องขอลากิจด่วน</h3>
            </div>
            <div className="space-y-6">
              <div className="bg-primary-light/30 p-4 rounded-2xl flex items-center gap-4 border border-primary-light/50">
                 <img src={nurses.find(n => n.id === selectedLeave.nurseId)?.avatar} className="size-12 rounded-xl object-cover shadow-sm border border-white" alt="" />
                 <div>
                    <p className="text-[10px] font-black text-text-secondary uppercase">บุคลากร</p>
                    <p className="font-bold text-text-main">{selectedLeave.nurseName}</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-background-light rounded-xl border border-primary-light">
                  <p className="text-[10px] font-black text-text-secondary mb-1">วันที่ขอลา</p>
                  <p className="font-black text-primary">{selectedLeave.date} {MONTHS[monthIndex]}</p>
                </div>
                <div className="p-3 bg-background-light rounded-xl border border-primary-light flex flex-col items-center justify-center">
                  <span className="text-[10px] font-black px-3 py-1 rounded-full bg-orange-100 text-orange-600">
                    รอหัวหน้าอนุมัติ
                  </span>
                </div>
              </div>

              <div className="bg-yellow-50 p-5 rounded-2xl border border-yellow-100 shadow-inner">
                <p className="text-[10px] font-black text-yellow-700 mb-2 flex items-center gap-1 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">chat</span>
                  เหตุผล
                </p>
                <p className="text-sm font-bold text-text-main italic leading-relaxed">"{selectedLeave.reason}"</p>
              </div>

              {showRejectionForm && (
                <div className="animate-in slide-in-from-top-4">
                  <p className="text-[10px] font-black text-rose-500 mb-2 uppercase tracking-widest">สาเหตุในการไม่อนุมัติ</p>
                  <textarea 
                    autoFocus
                    value={rejectionInput}
                    onChange={(e) => setRejectionInput(e.target.value)}
                    placeholder="ระบุสาเหตุเพื่อให้พยาบาลทราบ..."
                    className="w-full rounded-xl border-rose-200 bg-rose-50 text-sm focus:ring-rose-400 focus:border-rose-400 p-3 placeholder-rose-300"
                    rows={3}
                  />
                </div>
              )}
            </div>
            
            <div className="mt-8 flex flex-col gap-3">
              {!showRejectionForm ? (
                <>
                  <button 
                    onClick={handleApproveLeave}
                    className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-black rounded-2xl transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[20px]">verified</span>
                    อนุมัติทันที
                  </button>
                  <button 
                    onClick={() => setShowRejectionForm(true)}
                    className="w-full py-3.5 bg-rose-50 text-rose-600 font-black rounded-2xl border border-rose-200 hover:bg-rose-100 transition-all text-sm flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">cancel</span>
                    ไม่อนุมัติ
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={handleRejectLeave}
                    className="w-full py-4 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-rose-200 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[20px]">send</span>
                    ยืนยันการไม่อนุมัติ
                  </button>
                  <button 
                    onClick={() => setShowRejectionForm(false)}
                    className="w-full py-3.5 text-text-secondary font-black rounded-2xl hover:bg-primary-light transition-all text-sm"
                  >
                    ยกเลิก
                  </button>
                </>
              )}
              
              {!showRejectionForm && (
                <button 
                  onClick={() => setSelectedLeave(null)}
                  className="w-full py-3 text-text-secondary font-black rounded-2xl hover:bg-primary-light transition-all text-sm"
                >
                  ปิดหน้าต่าง
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleManagement;
