import React, { useState } from 'react'
import useDutyStore from '../../store/useDutyStore';

const AddLocationModal = ({lat,lng,setAdding,setPending}) => {
    
    const [name,setName] = useState("");
    const addLocation = useDutyStore((state)=>state.addLocation) 

    const hdlAddLocation = async()=>{
        console.log(lat,lng,name);
        await addLocation(lat,lng,name);
        setAdding(false);
        setPending(null);
    };

    const hdlCancel = ()=>{
        setAdding(false);
        setPending(null);
    }

    return (
    <div className='fixed inset-0 bg-black/50 flex 
    items-center justify-center z-[99999]'>
        <div className='bg-white p-6 rounded-lg shadow-lg w-96'>
            <h3 className='text-xl text-gray-500 mb-2'>เพิ่มจุดร้านค้าใหม่</h3>
            <div className='text-xs mb-2'>lat : {lat.toFixed(6)} , lng : {lng.toFixed(6)}</div>

            <input className="w-full border px-4 border-gray-300 
            rounded-md mb-4 focus:outline-none 
            focus:ring-purple-500 focus:ring-2 disabled:cursor-not-allowed" 
            placeholder='ระบุชื่อ' autoFocus
            onChange={(e)=>setName(e.target.value)} />

            <div className='flex gap-4'>
                <button className="flex-1 bg-green-500 text-white py-3 rounded-md hover:bg-green-600" 
                onClick={hdlAddLocation}>save</button>
                <button className="flex-1 bg-red-500 text-white py-3 rounded-md hover:bg-red-600"
                onClick={hdlCancel}>cancel</button>
            </div>
        </div>
    </div>
  )
}

export default AddLocationModal