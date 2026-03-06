import { create } from "zustand";
import { SchoolClass, CreateClassDTO, UpdateClassDTO, LoadingState } from "../types";
import { classRepository } from "../repositories/ClassRepository";
import { useSchoolStore } from "./schoolStore";

interface ClassState {
  classes: SchoolClass[];
  status: LoadingState;
  error: string | null;
  currentSchoolId: string | null;
  fetchClasses: (schoolId: string) => Promise<void>;
  addClass: (data: CreateClassDTO) => Promise<SchoolClass>;
  editClass: (id: string, data: UpdateClassDTO) => Promise<SchoolClass>;
  removeClass: (id: string) => Promise<void>;
  getClassById: (id: string) => SchoolClass | undefined;
  reset: () => void;
}

export const useClassStore = create<ClassState>((set, get) => ({
  classes: [],
  status: "idle",
  error: null,
  currentSchoolId: null,

  fetchClasses: async (schoolId) => {
    set({ status: "loading", error: null, currentSchoolId: schoolId });
    try {
      const fetched = await classRepository.findBySchool(schoolId);
      set((state) => ({
        classes: [...state.classes.filter((c) => c.schoolId !== schoolId), ...fetched],
        status: "success",
      }));
    } catch (err) {
      set({ status: "error", error: (err as Error).message });
    }
  },

  addClass: async (data) => {
    const created = await classRepository.create(data);
    set((state) => ({
      classes: [...state.classes, created],
    }));
    useSchoolStore.setState((state) => ({
      schools: state.schools.map((s) =>
        s.id === data.schoolId ? { ...s, classCount: s.classCount + 1 } : s,
      ),
    }));
    return created;
  },

  editClass: async (id, data) => {
    const updated = await classRepository.update(id, data);
    set((state) => ({
      classes: state.classes.map((c) => (c.id === id ? updated : c)),
    }));
    return updated;
  },

  removeClass: async (id) => {
    await classRepository.delete(id);
    set((state) => {
      const removed = state.classes.find((c) => c.id === id);
      if (removed) {
        useSchoolStore.setState((schoolState) => ({
          schools: schoolState.schools.map((s) =>
            s.id === removed.schoolId ? { ...s, classCount: Math.max(0, s.classCount - 1) } : s,
          ),
        }));
      }
      return { classes: state.classes.filter((c) => c.id !== id) };
    });
  },

  getClassById: (id) => {
    return get().classes.find((c) => c.id === id);
  },

  reset: () => set({ classes: [], status: "idle", error: null, currentSchoolId: null }),
}));
