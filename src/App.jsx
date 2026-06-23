import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import StudentTable from "./components/StudentTable";
import students from "./data/students";

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="container mx-auto p-6">

        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))}
        </div>

        <StudentTable />
      </div>
    </div>
  );
};

export default App;