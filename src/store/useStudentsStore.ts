import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Student = {
  id: string;
  name: string;
  age: number;
  email: string;
  course: string;
};

type StudentStore = {
  students: Student[];
  addStudent: (data: Omit<Student, "id">) => void;
  updateStudent: (id: string, newData: Partial<Student>) => void;
  removeStudent: (id: string) => void;
};

export const useStudentStore = create<StudentStore>()(
  persist(
    (set) => ({
      students: [],
      addStudent: (data) => {
        const newStudent: Student = { id: Date.now().toString(), ...data };
        set((state) => ({ students: [...state.students, newStudent] }));
      },
      updateStudent: (id, newData) => {
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, ...newData } : s
          ),
        }));
      },
      removeStudent: (id) => {
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        }));
      },
    }),
    {
      name: "students-storage",
    }
  )
);
