
import React from 'react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: string;
  iconBg: string;
  iconColor: string;
  trend?: string;
  trendColor?: string;
  onClick?: () => void;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon, iconBg, iconColor, trend, trendColor, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white p-6 rounded-[2rem] border-2 border-primary-light shadow-sm flex flex-col gap-4 group transition-all duration-300 ${onClick ? 'cursor-pointer hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 active:scale-95' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className={`p-4 rounded-2xl ${iconBg} ${iconColor} transition-transform group-hover:scale-110`}>
          <span className="material-symbols-outlined text-3xl">{icon}</span>
        </div>
        {trend && (
          <span className={`${trendColor} px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm`}>{trend}</span>
        )}
      </div>
      <div>
        <p className="text-text-secondary text-xs font-black uppercase tracking-widest opacity-70">{label}</p>
        <div className="flex items-baseline gap-2 mt-1">
          <p className="text-4xl font-black text-text-main tracking-tight">{value}</p>
          {label.includes('พยาบาล') && <span className="text-sm font-bold text-text-secondary">คน</span>}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
