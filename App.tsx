
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import RosterTable from './components/RosterTable';
import DepartmentStats from './components/DepartmentStats';
import UpcomingShifts from './components/UpcomingShifts';
import Notifications from './components/Notifications';
import StaffDirectory from './components/StaffDirectory';
import NurseFormModal from './components/NurseFormModal';
import NurseDetailsModal from './components/NurseDetailsModal';
import ScheduleManagement from './components/ScheduleManagement';
import OnDutyModal from './components/OnDutyModal';
import SettingsView from './components/SettingsView';
import { NURSES, UPCOMING, DEPT_STATS, NOTIFICATIONS, IMAGES } from './constants';
import { getAIRecommendation } from './services/geminiService';
import { ViewType, Nurse, NotificationItem } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [allNurses, setAllNurses] = useState<Nurse[]>(NURSES);
  const [allNotifications, setAllNotifications] = useState<NotificationItem[]>(NOTIFICATIONS);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  
  // User Profile State
  const [userProfile, setUserProfile] = useState({
    name: 'สมศรี มานะดี',
    role: 'หัวหน้าพยาบาล (Head Nurse)',
    dept: 'ศูนย์บริหารจัดการกำลังพล',
    email: 'somsri.m@thepsatri.go.th',
    phone: '081-999-8888',
    avatar: IMAGES.USER_PROFILE
  });

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isOnDutyModalOpen, setIsOnDutyModalOpen] = useState(false);
  const [activeNurse, setActiveNurse] = useState<Nurse | null>(null);

  const handleCreateShift = async () => {
    setIsAiLoading(true);
    setAiSuggestion(null);
    const suggestion = await getAIRecommendation(
      `วิเคราะห์อัตรากำลังพลปัจจุบัน: มีพยาบาลทั้งหมด ${allNurses.length} คน มีคำร้องขอค้างอยู่ ${allNotifications.filter(n => n.type === 'swap').length} รายการ ` +
      `แผนก ICU ทำงานอยู่ที่ 80% ของขีดความสามารถ แผนกศัลยกรรมอยู่ที่ 60% โปรดแนะนำกะการทำงานที่มีความสำคัญสูงสุดที่ควรสร้างขึ้นในตอนนี้`
    );
    setAiSuggestion(suggestion);
    setIsAiLoading(false);
  };

  const handleSaveNurse = (nurseData: Omit<Nurse, 'status' | 'shift'> & { id?: string }) => {
    if (nurseData.id) {
      setAllNurses(prev => prev.map(n => n.id === nurseData.id ? { 
        ...n, 
        ...nurseData as Omit<Nurse, 'status' | 'shift'> 
      } : n));
    } else {
      const newNurse: Nurse = {
        ...(nurseData as Omit<Nurse, 'status' | 'shift'>),
        id: (allNurses.length + 1).toString(),
        status: 'Off Duty',
        shift: 'N/A'
      };
      setAllNurses([...allNurses, newNurse]);
    }
    setIsFormModalOpen(false);
    setActiveNurse(null);
  };

  const handleUpdateNurseStatus = (updatedNurse: Nurse) => {
    setAllNurses(prev => prev.map(n => n.id === updatedNurse.id ? updatedNurse : n));
  };

  const handleApproveRequest = (id: string) => {
    alert('อนุมัติคำร้องเรียบร้อยแล้ว');
    setAllNotifications(prev => prev.filter(n => n.id !== id));
  };

  const openAddModal = () => {
    setActiveNurse(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (nurse: Nurse) => {
    setActiveNurse(nurse);
    setIsFormModalOpen(true);
    setIsDetailsModalOpen(false);
  };

  const openDetailsModal = (nurse: Nurse) => {
    setActiveNurse(nurse);
    setIsDetailsModalOpen(true);
  };

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-text-main">ยินดีต้อนรับกลับ {userProfile.name.split(' ')[0]}</h2>
          <p className="text-text-secondary mt-1 text-lg">ภาพรวมอัตรากำลังพลของโรงพยาบาลในวันนี้</p>
        </div>
        <button 
          onClick={handleCreateShift}
          disabled={isAiLoading}
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 min-w-[140px]"
        >
          {isAiLoading ? (
            <span className="animate-spin material-symbols-outlined text-[20px]">sync</span>
          ) : (
            <>
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>สร้างตารางเวร</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          label="พยาบาลทั้งหมด" 
          value={allNurses.length} 
          icon="groups" 
          iconBg="bg-purple-100" 
          iconColor="text-primary" 
          trend="ข้อมูลล่าสุด" 
          trendColor="text-primary bg-primary-light"
          onClick={() => setCurrentView('staff')}
        />
        <StatsCard 
          label="คำร้องค้างคา" 
          value={allNotifications.filter(n => n.type === 'swap').length} 
          icon="pending_actions" 
          iconBg="bg-orange-100" 
          iconColor="text-orange-600" 
          trend="ต้องอนุมัติ" 
          trendColor="text-orange-600 bg-orange-50"
          onClick={() => setCurrentView('requests')}
        />
        <StatsCard 
          label="กำลังปฏิบัติหน้าที่" 
          value={allNurses.filter(n => n.status === 'On Duty').length} 
          icon="medical_services" 
          iconBg="bg-blue-100" 
          iconColor="text-blue-600" 
          trend="ปฏิบัติงาน"
          trendColor="text-blue-600 bg-blue-50"
          onClick={() => setIsOnDutyModalOpen(true)}
        />
        <StatsCard 
          label="ความพร้อมของบุคลากร" 
          value="95%" 
          icon="verified_user" 
          iconBg="bg-teal-100" 
          iconColor="text-teal-600" 
          trend="ดีเยี่ยม" 
          trendColor="text-teal-600 bg-teal-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <RosterTable nurses={allNurses.slice(0, 4)} />
          <DepartmentStats stats={DEPT_STATS} />
        </div>
        <div className="space-y-8">
          <UpcomingShifts shifts={UPCOMING} />
          <Notifications items={allNotifications} />
        </div>
      </div>
    </div>
  );

  const renderRequestsView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-[3rem] border-2 border-primary-light shadow-sm">
        <h2 className="text-3xl font-black text-text-main tracking-tight">ศูนย์จัดการคำร้องและแจ้งเตือน</h2>
        <p className="text-text-secondary mt-1">อนุมัติการแลกเวร แก้ไขข้อมูล และดูข่าวสารสำคัญสำหรับหัวหน้าพยาบาล</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-20">
        <div className="xl:col-span-2 space-y-4">
          <h3 className="text-lg font-black text-primary flex items-center gap-2 uppercase tracking-widest px-4">
            <span className="material-symbols-outlined">pending_actions</span>
            รายการรอการอนุมัติ
          </h3>
          {allNotifications.filter(n => n.type === 'swap').map(req => (
            <div key={req.id} className="bg-white p-6 rounded-[2rem] border-2 border-primary-light shadow-sm flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition-all group">
               <div className="size-16 rounded-2xl bg-primary-light flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">{req.icon}</span>
               </div>
               <div className="flex-1 min-w-0 text-center md:text-left">
                  <p className="font-black text-text-main text-lg">{req.message}</p>
                  <p className="text-sm text-text-secondary font-bold mt-1">ส่งเมื่อ: {req.time}</p>
               </div>
               <div className="flex gap-2 w-full md:w-auto">
                  <button 
                    onClick={() => handleApproveRequest(req.id)}
                    className="flex-1 md:flex-none px-6 py-2.5 bg-primary text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
                  >
                    อนุมัติ
                  </button>
                  <button className="flex-1 md:flex-none px-4 py-2.5 bg-white text-text-secondary border-2 border-primary-light font-black rounded-xl hover:bg-primary-light transition-all">
                    แก้ไข
                  </button>
               </div>
            </div>
          ))}
          {allNotifications.filter(n => n.type === 'swap').length === 0 && (
             <div className="bg-white/50 border-2 border-dashed border-primary-light p-12 rounded-[2rem] text-center">
                <span className="material-symbols-outlined text-5xl text-primary-light">task_alt</span>
                <p className="text-text-secondary font-bold mt-2">ไม่มีคำร้องค้างคาในขณะนี้</p>
             </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 relative overflow-hidden">
             <span className="material-symbols-outlined absolute -right-6 -top-6 text-9xl opacity-10">info</span>
             <h4 className="text-xl font-black mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined">campaign</span>
               ข่าวสารประชาสัมพันธ์
             </h4>
             <div className="space-y-4">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                   <p className="text-sm font-bold">ประกาศ: ตรวจสุขภาพประจำปี 2567</p>
                   <p className="text-[10px] opacity-70 mt-1">เริ่มวันที่ 15 - 20 มีนาคมนี้</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                   <p className="text-sm font-bold">ประชุมหัวหน้าวอร์ด: ประจำเดือน มี.ค.</p>
                   <p className="text-[10px] opacity-70 mt-1">ห้องประชุม 3 ชั้น 4</p>
                </div>
             </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border-2 border-primary-light shadow-sm">
             <h4 className="text-sm font-black text-primary uppercase tracking-widest mb-4">แจ้งเตือนระบบ</h4>
             <div className="space-y-4">
                {allNotifications.filter(n => n.type !== 'swap').map(note => (
                  <div key={note.id} className="flex gap-3">
                     <span className={`material-symbols-outlined text-sm ${note.type === 'warning' ? 'text-orange-500' : 'text-green-500'}`}>
                       {note.icon}
                     </span>
                     <div className="min-w-0">
                        <p className="text-xs font-bold text-text-main leading-tight">{note.message}</p>
                        <p className="text-[10px] text-text-secondary mt-1">{note.time}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background-light overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        userProfile={{
          name: userProfile.name,
          role: userProfile.role,
          avatar: userProfile.avatar
        }}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header />

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-[1200px] mx-auto space-y-8">
            
            {aiSuggestion && (
              <div className="bg-indigo-50 border-l-4 border-primary p-4 rounded-r-xl shadow-sm flex items-start gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                <span className="material-symbols-outlined text-primary mt-1">auto_awesome</span>
                <div className="flex-1">
                  <h4 className="font-bold text-text-main text-sm">คำแนะนำจากผู้ช่วย AI</h4>
                  <p className="text-text-secondary text-sm mt-1">{aiSuggestion}</p>
                </div>
                <button onClick={() => setAiSuggestion(null)} className="text-text-secondary hover:text-primary">
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            )}

            {currentView === 'dashboard' && renderDashboard()}
            {currentView === 'requests' && renderRequestsView()}
            
            {currentView === 'staff' && (
              <StaffDirectory 
                nurses={allNurses} 
                onAddNurse={openAddModal}
                onEditNurse={openEditModal}
                onViewNurse={openDetailsModal}
              />
            )}

            {currentView === 'schedule' && (
              <ScheduleManagement 
                deptStats={DEPT_STATS} 
                nurses={allNurses} 
                onUpdateNurse={handleUpdateNurseStatus}
                onViewNurse={openDetailsModal}
              />
            )}

            {currentView === 'settings' && (
              <SettingsView 
                userProfile={userProfile}
                onUpdateProfile={(data) => {
                  setUserProfile(prev => ({ ...prev, ...data }));
                  alert('อัปเดตข้อมูลสำเร็จ!');
                }}
              />
            )}

          </div>

          <footer className="max-w-[1200px] mx-auto mt-12 py-6 border-t border-primary-light text-center text-text-secondary text-sm">
            <p>© 2024 ระบบจัดการตารางเวรพยาบาล โรงพยาบาลเทพสตรี ขับเคลื่อนด้วยระบบวิเคราะห์ AI</p>
          </footer>
        </div>
      </main>

      <NurseFormModal 
        isOpen={isFormModalOpen} 
        onClose={() => { setIsFormModalOpen(false); setActiveNurse(null); }} 
        onSave={handleSaveNurse} 
        initialData={activeNurse}
      />

      <NurseDetailsModal 
        isOpen={isDetailsModalOpen} 
        onClose={() => { setIsDetailsModalOpen(false); setActiveNurse(null); }} 
        nurse={activeNurse}
        onEdit={openEditModal}
      />

      <OnDutyModal 
        isOpen={isOnDutyModalOpen}
        onClose={() => setIsOnDutyModalOpen(false)}
        nurses={allNurses}
      />
    </div>
  );
};

export default App;
