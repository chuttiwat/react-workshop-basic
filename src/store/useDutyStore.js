import { create } from "zustand";
import api from "../lib/api";

const dutyStore = (set, get) => ({
  personnel: [],
  localtions: [],
  assignments: [],
  selectedLocaltionId: null,
  fetchAll: async () => {
    try {
      //const personnel = await api.get("/personnel");
      //const localtions = await api.get("/locations");
      //const assignments = await api.get("/locationPersonnel");

      const [personnel, localtions, assignments] = await Promise.all([
        api.get("/personnel"),
        api.get("/locations"),
        api.get("/locationPersonnel"),
      ]);

      set({
        personnel: personnel,
        localtions: localtions,
        assignments: assignments
      });
    } catch (error) {
      console.log(error);
    }
  },

  addLocation :async(lat,lng,name)=>{
    
    try {
      await api.post("/locations",
        {
          lat : Number(lat),
          lng : Number(lng),
          name : name,
          maxCapacity:5
      });
    } catch (error) {
      console.log(error);
    }
  },

  assignPerson :async(personId,locationId)=>{
    
    try {
      await api.post("/locationPersonnel",
        {
          locationId : locationId,
          personId :personId,
      });
    } catch (error) {
      console.log(error);
    }
  }
});

const useDutyStore = create(dutyStore);

export default useDutyStore;
