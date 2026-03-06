import { create } from "zustand";
import { School, CreateSchoolDTO, UpdateSchoolDTO, LoadingState } from "../types";
import { schoolRepository } from "../repositories/SchoolRepository";

interface SchoolState {
  schools: School[];
  status: LoadingState;
  error: string | null;
  fetchSchools: () => Promise<void>;
  addSchool: (data: CreateSchoolDTO) => Promise<School>;
  editSchool: (id: string, data: UpdateSchoolDTO) => Promise<School>;
  removeSchool: (id: string) => Promise<void>;
  getSchoolById: (id: string) => School | undefined;
  reset: () => void;
}

export const useSchoolStore = create<SchoolState>((set, get) => ({
  schools: [],
  status: "idle",
  error: null,

  fetchSchools: async () => {
    set({ status: "loading", error: null });
    try {
      const schools = await schoolRepository.findAll();
      set({ schools, status: "success" });
    } catch (err) {
      set({ status: "error", error: (err as Error).message });
    }
  },

  addSchool: async (data) => {
    const created = await schoolRepository.create(data);
    const school = { ...created, classCount: 0 };
    set((state) => ({
      schools: [...state.schools, school],
    }));
    return school;
  },

  editSchool: async (id, data) => {
    const updated = await schoolRepository.update(id, data);
    set((state) => ({
      schools: state.schools.map((s) => (s.id === id ? updated : s)),
    }));
    return updated;
  },

  removeSchool: async (id) => {
    await schoolRepository.delete(id);
    set((state) => ({
      schools: state.schools.filter((s) => s.id !== id),
    }));
  },

  getSchoolById: (id) => {
    return get().schools.find((s) => s.id === id);
  },

  reset: () => set({ schools: [], status: "idle", error: null }),
}));
