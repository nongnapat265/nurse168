
import React from 'react';
import { Nurse } from '../types';

interface RosterTableProps {
  nurses: Nurse[];
}

const RosterTable: React.FC<RosterTableProps> = ({ nurses }) => {
  const getStatusStyle = (status: Nurse['status']) => {
    switch (status) {
      case 'On Duty': return 'bg-green-100 text-green-700';
      case 'Check-in Soon': return 'bg-yellow-100 text-yellow-700';
      case 'On Break': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Nurse['status']) => {
    switch (status) {
      case 'On Duty': return 'กำลังปฏิบัติงาน';
      case 'Check-in Soon': return 'เตรียมเข้าเวร';
      case 'On Break': return 'พักเบรก';
      default: return 'นอกเวลาปฏิบัติงาน';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-primary-light shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-primary-light flex justify-between items-center">
        <h3 className="text-lg font-bold text-text-main">บัญชีรายชื่อและตารางเวรปัจจุบัน</h3>
        <button className="text-primary text-sm font-bold hover:underline">ดูทั้งหมด</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-light/50 text-text-secondary">
            <tr>
              <th className="px-6 py-3 font-semibold">ชื่อพยาบาล</th>
              <th className="px-6 py-3 font-semibold">แผนก</th>
              <th className="px-6 py-3 font-semibold">เวลาปฏิบัติงาน</th>
              <th className="px-6 py-3 font-semibold">สถานะ</th>
              <th className="px-6 py-3 font-semibold text-right">ดำเนินการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary-light">
            {nurses.map((nurse) => (
              <tr key={nurse.id} className="hover:bg-primary-light/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="size-8 rounded-full bg-cover bg-center border border-primary-light shadow-sm"
                      style={{ backgroundImage: `url("${nurse.avatar}")` }}
                    ></div>
                    <span className="font-bold text-text-main">{nurse.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-text-secondary">{nurse.department}</td>
                <td className="px-6 py-4 font-medium">{nurse.shift}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${getStatusStyle(nurse.status)}`}>
                    {getStatusText(nurse.status)}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-text-secondary hover:text-primary">
                    <span className="material-symbols-outlined text-[20px]">more_vert</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RosterTable;
