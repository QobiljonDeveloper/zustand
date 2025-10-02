"use client";
import { useState } from "react";
import { useStudentStore } from "../store/useStudentsStore";

export default function CreateStudent() {
  const addStudent = useStudentStore((s) => s.addStudent);

  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    course: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    addStudent({
      name: form.name,
      age: Number(form.age),
      email: form.email,
      course: form.course,
    });

    setForm({ name: "", age: "", email: "", course: "" });
  }

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">Create Student</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          className="w-full border rounded px-3 py-2"
        />
        <input
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="w-full border rounded px-3 py-2"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border rounded px-3 py-2"
        />
        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          placeholder="Course"
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Student
        </button>
      </form>
    </div>
  );
}
