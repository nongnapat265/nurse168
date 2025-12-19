
import React from 'react';
import { IMAGES } from '../constants';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  userProfile?: {
    name: string;
    role: string;
    avatar: string;
  };
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, userProfile }) => {
  return (
    <aside className="hidden md:flex flex-col w-72 h-full bg-white border-r border-primary-light shrink-0">
      <div className="p-6 pb-2">
        <div className="flex items-center gap-3">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-lg size-10 shrink-0 shadow-sm cursor-pointer"
            onClick={() => onViewChange('dashboard')}
            style={{ backgroundImage: `url("${IMAGES.LOGO}")` }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-text-main text-lg font-black leading-tight">เทพสตรี</h1>
            <p className="text-primary text-[10px] font-black uppercase tracking-widest">NURSE SCHEDULING</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-8 flex flex-col gap-3">
        <SidebarLink icon="dashboard" label="แดชบอร์ด" active={currentView === 'dashboard'} onClick={() => onViewChange('dashboard')} />
        <SidebarLink icon="calendar_month" label="จัดการตารางเวร" active={currentView === 'schedule'} onClick={() => onViewChange('schedule')} />
        <SidebarLink icon="groups" label="รายชื่อพยาบาล" active={currentView === 'staff'} onClick={() => onViewChange('staff')} />
        <SidebarLink icon="assignment" label="คำร้องขอ" badge={4} active={currentView === 'requests'} onClick={() => onViewChange('requests')} />
        <SidebarLink icon="settings" label="ตั้งค่าระบบ" active={currentView === 'settings'} onClick={() => onViewChange('settings')} />
      </nav>

      <div className="p-6 border-t border-primary-light bg-primary-light/20">
        <div 
          onClick={() => onViewChange('settings')}
          className="flex items-center gap-3 p-2 rounded-2xl hover:bg-primary-light cursor-pointer transition-colors"
        >
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0 border-2 border-primary shadow-sm" 
            style={{ backgroundImage: `url("${userProfile?.avatar || IMAGES.USER_PROFILE}")` }}
          ></div>
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-black text-text-main truncate">{userProfile?.name.split(' ')[0] || 'สมศรี'} {userProfile?.name.split(' ')[1]?.charAt(0) || 'ม.'}.</p>
            <p className="text-[10px] text-primary font-bold">{userProfile?.role || 'หัวหน้าพยาบาล'}</p>
          </div>
          <button className="ml-auto text-text-secondary hover:text-primary transition-colors">
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

interface SidebarLinkProps {
  icon: string;
  label: string;
  active?: boolean;
  badge?: number;
  onClick: () => void;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ icon, label, active, badge, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ${
      active ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'text-text-secondary hover:bg-primary-light hover:text-primary'
    }`}
  >
    <span className="material-symbols-outlined text-[24px]">{icon}</span>
    <span className={`text-sm ${active ? 'font-black' : 'font-bold'}`}>{label}</span>
    {badge !== undefined && (
      <span className={`ml-auto text-[10px] font-black px-2 py-0.5 rounded-full ${active ? 'bg-white text-primary' : 'bg-primary text-white'}`}>{badge}</span>
    )}
  </button>
);

export default Sidebar;
