import React from "react";
import useDutyStore from "../../store/useDutyStore";
import { User, Clock } from "lucide-react";

const PersonalList = () => {
  const personnel = useDutyStore((state) => state.personnel);

  const onDragStart = (e,personId) => {
    e.dataTransfer.setData('text/plain',personId);
  }

  return (
    <div className="w-80 bg-white overflow-y-auto">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          <User className="text-blue-500" size={28} />
          <h2 className="text-2xl font-bold text-gray-700">รายชื่อพนักงาน</h2>
        </div>
        <p className="text-sm text-gray-400">ลากไปยังจุด</p>
      </div>

      <div className="p-4 space-y-2">
        {personnel.map((v) => {
          return (
            <div
              className="flex items-center gap-3 p-3 bg-blue-200 border 
            border-blue-300 rounded-lg cursor-move hover:shadow-lg 
              hover:scale-105"
              key={v.id}
              draggable={true}
              onDragStart={(e) => onDragStart(e,v.id)}
            >
              <div className="text-3xl">{v.avatar}</div>

              <div className="flex-1">
                <div className="font-semibold text-gray-800">{v.name}</div>
                <div className="text-sm text-gray-500">{v.position}</div>
              </div>

              <div className="text-gray-400">
                <Clock />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalList;
