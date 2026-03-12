import { Plus, X } from "lucide-react";
import React from "react";

const Header = ({ adding, setAdding }) => {
  return (
    <div className="p-4 bg-white shadow-md border-b border-gray-200">
      <div className="flex justify-between">
        <h2 className="text-2xl font-semibold text-gray-700">
          ระบบบันทึกข้อมูลสถานที่ทำงานพนักงาน
        </h2>
        <button
          onClick={() => {
            setAdding((prev) => !prev);
          }}
          className={`flex items-center gap-2  rounded-md p-2
            ${
              adding
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-green-500 text-white hover:bg-green-600"
            }
          `}
        >
          {adding ? (
            <>
              <X size={20} /> ยกเลิก{" "}
            </>
          ) : (
            <>
              <Plus size={20} /> เพิ่มจุดร้านค้า{" "}
            </>
          )}
        </button>
      </div>
      <div>
         { adding && <div className="mt-2 text-sm text-amber-500 p-3 rounded-lg border">คลิกบนแผนที่เพื่อเลือกตำแหน่งร้านค้า</div>}
        </div>
    </div>
  );
};

export default Header;
