
import React, { useState, useEffect } from 'react';
import { Nurse } from '../types';

interface NurseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (nurseData: Omit<Nurse, 'status' | 'shift'> & { id?: string }) => void;
  initialData?: Nurse | null;
}

const DAYS = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์', 'อาทิตย์'];
const DATES = Array.from({ length: 31 }, (_, i) => i + 1);

const NurseFormModal: React.FC<NurseFormModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [name, setName] = useState('');
  const [dept, setDept] = useState('แผนกฉุกเฉิน (ER)');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop');
  const [unavailableDays, setUnavailableDays] = useState<string[]>([]);
  const [availableDays, setAvailableDays] = useState<string[]>([]);
  const [availableDates, setAvailableDates] = useState<number[]>([]);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDept(initialData.department);
      setPhone(initialData.phone || '');
      setAvatar(initialData.avatar);
      setUnavailableDays(initialData.unavailableDays || []);
      setAvailableDays(initialData.availableDays || []);
      setAvailableDates(initialData.availableDates || []);
    } else {
      setName('');
      setDept('แผนกฉุกเฉิน (ER)');
      setPhone('');
      setAvatar('https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop');
      setUnavailableDays([]);
      setAvailableDays([]);
      setAvailableDates([]);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initialData?.id,
      name,
      department: dept,
      phone,
      avatar,
      unavailableDays,
      availableDays,
      availableDates
    });
    onClose();
  };

  const toggleUnavailableDay = (day: string) => {
    setUnavailableDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
    // ถ้าเลือกไม่สะดวก ต้องเอาออกจากสะดวก
    setAvailableDays(prev => prev.filter(d => d !== day));
  };

  const toggleAvailableDay = (day: string) => {
    setAvailableDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
    // ถ้าเลือกสะดวก ต้องเอาออกจากไม่สะดวก
    setUnavailableDays(prev => prev.filter(d => d !== day));
  };

  const toggleDate = (date: number) => {
    setAvailableDates(prev => 
      prev.includes(date) ? prev.filter(d => d !== date) : [...prev, date]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text-main/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-primary-light flex justify-between items-center bg-primary-light/50">
          <h3 className="text-xl font-black text-primary flex items-center gap-2">
            <span className="material-symbols-outlined">
              {initialData ? 'edit_square' : 'person_add'}
            </span>
            {initialData ? 'แก้ไขข้อมูลส่วนตัว' : 'เพิ่มบุคลากรใหม่'}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors text-text-secondary">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">ชื่อ-นามสกุล</span>
                <input 
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  type="text" 
                  className="mt-1 block w-full rounded-xl border-primary-light bg-background-light focus:border-primary focus:ring-primary text-sm font-medium" 
                />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">แผนก / วอร์ด</span>
                <select 
                  value={dept}
                  onChange={e => setDept(e.target.value)}
                  className="mt-1 block w-full rounded-xl border-primary-light bg-background-light focus:border-primary focus:ring-primary text-sm font-medium"
                >
                  <option>แผนกฉุกเฉิน (ER)</option>
                  <option>แผนกผู้ป่วยหนัก (ICU)</option>
                  <option>แผนกกุมารเวชกรรม</option>
                  <option>แผนกศัลยกรรม</option>
                  <option>วอร์ด 4</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">เบอร์โทรศัพท์</span>
                <input 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  type="tel" 
                  className="mt-1 block w-full rounded-xl border-primary-light bg-background-light focus:border-primary focus:ring-primary text-sm font-medium" 
                />
              </label>
            </div>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">URL รูปภาพดอกไม้</span>
                <input 
                  value={avatar}
                  onChange={e => setAvatar(e.target.value)}
                  type="url" 
                  className="mt-1 block w-full rounded-xl border-primary-light bg-background-light focus:border-primary focus:ring-primary text-sm font-medium" 
                  placeholder="ใส่ลิงก์รูปภาพใหม่ที่นี่..."
                />
              </label>
              <div className="pt-2 text-center">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider block mb-2">พรีวิวรูปภาพ</span>
                <img src={avatar} className="size-24 rounded-2xl object-cover border-4 border-white shadow-lg mx-auto md:mx-0" alt="Preview" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=200&h=200&fit=crop'; }} />
              </div>
            </div>
          </div>

          {/* Weekly Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-primary-light pt-6">
            <div className="space-y-4">
              <h4 className="font-black text-sm text-primary flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-green-500">check_circle</span>
                วันที่สะดวก (รายสัปดาห์)
              </h4>
              <div className="flex flex-wrap gap-2">
                {DAYS.map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleAvailableDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      availableDays.includes(day) 
                      ? 'bg-primary border-primary-dark text-white shadow-sm' 
                      : 'bg-white border-primary-light text-text-secondary hover:border-primary'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-sm text-text-secondary flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-red-500">cancel</span>
                วันที่ไม่สะดวก (รายสัปดาห์)
              </h4>
              <div className="flex flex-wrap gap-2">
                {DAYS.map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleUnavailableDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      unavailableDays.includes(day) 
                      ? 'bg-rose-500 border-rose-600 text-white shadow-sm' 
                      : 'bg-white border-primary-light text-text-secondary hover:border-rose-400'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-primary-light">
            <h4 className="font-black text-sm text-primary flex items-center gap-2 uppercase tracking-widest">
              <span className="material-symbols-outlined">calendar_month</span>
              วันที่สะดวกเข้าเวร (รายเดือน)
            </h4>
            <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
              {DATES.map(date => (
                <button
                  key={date}
                  type="button"
                  onClick={() => toggleDate(date)}
                  className={`aspect-square rounded-lg text-xs font-bold transition-all border flex items-center justify-center ${
                    availableDates.includes(date) 
                    ? 'bg-primary border-primary-dark text-white shadow-sm' 
                    : 'bg-white border-primary-light text-text-secondary hover:border-primary'
                  }`}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="p-6 border-t border-primary-light bg-primary-light/30 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-xl text-sm font-bold text-text-secondary hover:bg-white transition-colors">ยกเลิก</button>
          <button onClick={handleSubmit} className="px-8 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all">บันทึกข้อมูล</button>
        </div>
      </div>
    </div>
  );
};

export default NurseFormModal;
