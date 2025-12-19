
import React from 'react';
import { DeptStat } from '../types';

interface DepartmentStatsProps {
  stats: DeptStat[];
}

const DepartmentStats: React.FC<DepartmentStatsProps> = ({ stats }) => {
  return (
    <div className="bg-white rounded-2xl border border-primary-light shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-text-main">อัตรากำลังพลแยกตามแผนก</h3>
        <select className="bg-primary-light border-none rounded-lg text-xs font-medium py-1 px-3 text-text-secondary focus:ring-primary focus:ring-offset-0 cursor-pointer outline-none">
          <option>วันนี้</option>
          <option>สัปดาห์นี้</option>
        </select>
      </div>
      <div className="space-y-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-text-secondary uppercase">
              <span>{stat.name}</span>
              <span>{stat.current}/{stat.total} คน</span>
            </div>
            <div className="w-full bg-primary-light rounded-full h-3">
              <div 
                className={`${stat.colorClass} h-3 rounded-full transition-all duration-1000`} 
                style={{ width: `${(stat.current / stat.total) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentStats;
