
import React from 'react';
import { NotificationItem } from '../types';

interface NotificationsProps {
  items: NotificationItem[];
}

const Notifications: React.FC<NotificationsProps> = ({ items }) => {
  return (
    <div className="bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <h3 className="text-lg font-bold mb-4 relative z-10">การแจ้งเตือน</h3>
      <div className="space-y-4 relative z-10">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 items-start group">
            <div className="bg-white/20 p-1.5 rounded-lg shrink-0 group-hover:bg-white/30 transition-colors">
              <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
            </div>
            <div>
              <p className="text-sm font-medium leading-tight">{item.message}</p>
              <p className="text-xs text-white/70 mt-1">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-6 bg-white text-primary text-sm font-bold py-2 rounded-lg hover:bg-white/90 transition-colors">
        ดูกิจกรรมทั้งหมด
      </button>
    </div>
  );
};

export default Notifications;
