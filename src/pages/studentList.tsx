"use client";
import { useState } from "react";
import { useStudentStore, type Student } from "../store/useStudentsStore";

export default function StudentsList() {
  const { students, updateStudent, removeStudent } = useStudentStore();

  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Student>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleUpdate(id: string) {
    updateStudent(id, form);
    setEditId(null);
    setForm({});
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Students List</h2>
      {students.length === 0 && (
        <p className="text-gray-500">No students yet</p>
      )}
      <ul className="space-y-4">
        {students.map((s) => (
          <li
            key={s.id}
            className="bg-white shadow rounded p-4 flex justify-between items-center"
          >
            {editId === s.id ? (
              <div className="flex flex-col gap-2 w-full">
                <input
                  name="name"
                  value={form.name ?? s.name}
                  onChange={handleChange}
                  className="border rounded px-2 py-1"
                />
                <input
                  name="age"
                  type="number"
                  value={form.age?.toString() ?? s.age}
                  onChange={handleChange}
                  className="border rounded px-2 py-1"
                />
                <input
                  name="email"
                  value={form.email ?? s.email}
                  onChange={handleChange}
                  className="border rounded px-2 py-1"
                />
                <input
                  name="course"
                  value={form.course ?? s.course}
                  onChange={handleChange}
                  className="border rounded px-2 py-1"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(s.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-300 px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-gray-600">Age: {s.age}</p>
                  <p className="text-sm text-gray-600">Email: {s.email}</p>
                  <p className="text-sm text-gray-600">Course: {s.course}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(s.id);
                      setForm(s);
                    }}
                    className="bg-amber-500 px-3 py-1 rounded text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => removeStudent(s.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
