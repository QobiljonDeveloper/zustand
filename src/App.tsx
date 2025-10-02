import { Link, Route, Routes } from "react-router-dom";
import CreateStudent from "./pages/createStudents";
import StudentsList from "./pages/studentList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold">Zustand CRUD App</h1>
          <nav className="flex gap-6">
            <Link
              to="/create"
              className="hover:bg-blue-700 px-3 py-2 rounded-md transition"
            >
              Create Student
            </Link>
            <Link
              to="/students"
              className="hover:bg-blue-700 px-3 py-2 rounded-md transition"
            >
              Students List
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/create" element={<CreateStudent />} />
          <Route path="/students" element={<StudentsList />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
