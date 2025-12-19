
import React, { useState } from 'react';

interface SettingsViewProps {
  userProfile: {
    name: string;
    role: string;
    dept: string;
    email: string;
    phone: string;
    avatar: string;
  };
  onUpdateProfile: (data: any) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ userProfile, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userProfile);

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="bg-white p-8 rounded-[3rem] border-2 border-primary-light shadow-sm">
        <h2 className="text-3xl font-black text-text-main tracking-tight">ตั้งค่าระบบ</h2>
        <p className="text-text-secondary mt-1">จัดการข้อมูลส่วนตัว ความปลอดภัย และการตั้งค่าแอปพลิเคชัน</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[3rem] border-2 border-primary-light shadow-sm overflow-hidden flex flex-col items-center p-8 relative">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/20 to-primary-light/50"></div>
            
            <div className="relative mt-4">
              <div className="size-32 rounded-[2.5rem] bg-white p-1 shadow-xl border-4 border-white overflow-hidden relative group">
                <img src={userProfile.avatar} className="size-full object-cover rounded-[2.3rem]" alt="Profile" />
                {isEditing && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="material-symbols-outlined text-white text-3xl">add_a_photo</span>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 size-8 rounded-full bg-green-500 border-4 border-white shadow-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[14px] font-bold">check</span>
              </div>
            </div>

            <div className="text-center mt-6">
              <h3 className="text-2xl font-black text-text-main">{userProfile.name}</h3>
              <p className="text-primary font-black text-xs uppercase tracking-widest mt-1">{userProfile.role}</p>
              <div className="flex items-center justify-center gap-1.5 mt-4 px-4 py-1.5 bg-primary-light rounded-full border border-primary/10">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                <span className="text-[10px] font-black text-text-secondary uppercase">{userProfile.dept}</span>
              </div>
            </div>

            <div className="w-full mt-8 space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-background-light border border-primary-light/50">
                <span className="material-symbols-outlined text-primary">mail</span>
                <div className="min-w-0">
                  <p className="text-[10px] font-black text-text-secondary uppercase">อีเมลติดต่อ</p>
                  <p className="text-sm font-bold text-text-main truncate">{userProfile.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-background-light border border-primary-light/50">
                <span className="material-symbols-outlined text-primary">call</span>
                <div className="min-w-0">
                  <p className="text-[10px] font-black text-text-secondary uppercase">เบอร์โทรศัพท์</p>
                  <p className="text-sm font-bold text-text-main truncate">{userProfile.phone}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="w-full mt-8 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">{isEditing ? 'close' : 'edit'}</span>
              <span>{isEditing ? 'ยกเลิกการแก้ไข' : 'แก้ไขข้อมูลส่วนตัว'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Detailed Settings / Edit Form */}
        <div className="lg:col-span-2 space-y-8">
          {isEditing ? (
            <div className="bg-white p-10 rounded-[3rem] border-2 border-primary-light shadow-sm animate-in slide-in-from-right-4 duration-300">
               <h3 className="text-2xl font-black text-text-main flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-primary">manage_accounts</span>
                  ฟอร์มแก้ไขข้อมูล
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">ชื่อ-นามสกุล</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">ตำแหน่ง</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.role}
                      onChange={e => setFormData({...formData, role: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">แผนก</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.dept}
                      onChange={e => setFormData({...formData, dept: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">เบอร์โทรศัพท์</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">อีเมลหน่วยงาน</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">URL รูปภาพโปรไฟล์</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-3 rounded-2xl border-primary-light bg-background-light focus:ring-2 focus:ring-primary focus:border-primary font-bold text-text-main"
                      value={formData.avatar}
                      onChange={e => setFormData({...formData, avatar: e.target.value})}
                    />
                  </div>
               </div>
               <div className="mt-10 flex gap-4">
                  <button onClick={handleSave} className="flex-1 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">บันทึกการเปลี่ยนแปลง</button>
                  <button onClick={() => setIsEditing(false)} className="px-8 py-4 bg-white border-2 border-primary-light text-text-secondary font-black rounded-2xl hover:bg-primary-light transition-all">ยกเลิก</button>
               </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-10 rounded-[3rem] border-2 border-primary-light shadow-sm">
                <h3 className="text-xl font-black text-primary uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined">security</span>
                  ความปลอดภัยและการเข้าถึง
                </h3>
                <div className="space-y-4">
                  <SettingItem icon="key" title="เปลี่ยนรหัสผ่าน" desc="แนะนำให้เปลี่ยนทุกๆ 3 เดือนเพื่อความปลอดภัย" />
                  <SettingItem icon="fingerprint" title="ยืนยันตัวตนสองชั้น (2FA)" desc="เพิ่มความปลอดภัยอีกระดับให้กับบัญชีของคุณ" badge="แนะนำ" />
                  <SettingItem icon="history" title="ประวัติการเข้าใช้งาน" desc="ตรวจสอบอุปกรณ์ที่เข้าสู่ระบบบัญชีของคุณ" />
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border-2 border-primary-light shadow-sm">
                <h3 className="text-xl font-black text-primary uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined">notifications_active</span>
                  การแจ้งเตือน
                </h3>
                <div className="space-y-4">
                  <SettingItem icon="mail_outline" title="อีเมลแจ้งเตือน" desc="ส่งสรุปตารางเวรรายสัปดาห์ผ่านอีเมล" active />
                  <SettingItem icon="smartphone" title="การแจ้งเตือนบนมือถือ" desc="ส่งแจ้งเตือนทันทีเมื่อมีคำร้องขอแลกเวร" active />
                  <SettingItem icon="volume_up" title="เสียงแจ้งเตือน" desc="เล่นเสียงเมื่อมีพยาบาลแจ้งเข้าเวรสาย" />
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border-2 border-primary-light shadow-sm">
                <h3 className="text-xl font-black text-primary uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined">palette</span>
                  การแสดงผลและภาษา
                </h3>
                <div className="space-y-4">
                  <SettingItem icon="translate" title="ภาษาของระบบ" desc="ปัจจุบัน: ภาษาไทย" />
                  <SettingItem icon="dark_mode" title="โหมดมืด (Dark Mode)" desc="ปรับเปลี่ยนอินเทอร์เฟซเพื่อถนอมสายตา" />
                  <SettingItem icon="grid_view" title="การแสดงผลตารางเวร" desc="เลือกรูปแบบการแสดงผลแบบกะทัดรัดหรือขยาย" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface SettingItemProps {
  icon: string;
  title: string;
  desc: string;
  badge?: string;
  active?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({ icon, title, desc, badge, active }) => (
  <div className="flex items-center gap-6 p-4 rounded-2xl bg-background-light border-2 border-transparent hover:border-primary-light hover:bg-white transition-all cursor-pointer group">
    <div className="size-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm border border-primary-light/50 group-hover:scale-110 transition-transform">
      <span className="material-symbols-outlined text-[28px]">{icon}</span>
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <h4 className="font-black text-text-main">{title}</h4>
        {badge && <span className="px-2 py-0.5 bg-primary/10 text-primary text-[9px] font-black rounded-full uppercase">{badge}</span>}
      </div>
      <p className="text-xs text-text-secondary font-medium mt-0.5">{desc}</p>
    </div>
    <div className="flex items-center gap-3">
      {active !== undefined && (
        <div className={`w-10 h-5 rounded-full p-1 transition-colors ${active ? 'bg-primary' : 'bg-gray-200'}`}>
          <div className={`size-3 bg-white rounded-full transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}></div>
        </div>
      )}
      <span className="material-symbols-outlined text-text-secondary opacity-50">chevron_right</span>
    </div>
  </div>
);

export default SettingsView;
