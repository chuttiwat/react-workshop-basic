import { MapPin, Pin, Trash2 } from "lucide-react";
import React from "react";
import useDutyStore from "../../store/useDutyStore";

const LocationList = () => {
  const localtions = useDutyStore((state) => state.localtions);
  const assignPerson = useDutyStore((state) => state.assignPerson);
  const assignments = useDutyStore((state) => state.assignments);

  const onDropToLocation = async(e,locationId)=>{

    const personId = e.dataTransfer.getData('text/plain')
    await assignPerson(personId,locationId);
  };

  return (
    <div className="w-80 bg-white border-l shadow-lg border-gray-200">
      <div className="p-6 border-gray-200 bg-purple-100">
        <div className="flex gap-4 items-center">
          <MapPin className="text-red-500" size={32} />
          <h2 className="text-2xl font-semibold">จุดร้านค้า</h2>
        </div>
      </div>

      <div className="p-4 space-y-2">
         {/* Start Loop Item */}
        {localtions.map((v) => {
          return (
            <div key={v.id} 
            className="border-2 border-dashed rounded-lg 
            border-gray-400 bg-gray-100"
            onDragOver={(e)=>e.preventDefault()}
            onDrop={(e)=>onDropToLocation(e,v.id)}>
              <div className="flex justify-between p-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{v.name}</h3>
                  <p className="text-sm text-gray-500">... / {v.maxCapacity}</p>
                </div>

                <button className="text-red-600 hover:bg-red-400 rounded-md p-2">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          );
        })}
        {/* End Loop Item */}

       
      </div>
    </div>
  );
};

export default LocationList;
