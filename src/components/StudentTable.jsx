import { useState } from "react";
import studentsData from "../data/students";

const StudentTable = () => {
  const [students, setStudents] = useState(studentsData);

  const [editId, setEditId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    english: "",
    urdu: "",
    computer: "",
  });

  const [newStudent, setNewStudent] = useState({
    name: "",
    english: "",
    urdu: "",
    computer: "",
  });

  // ➕ ADD
  const handleAdd = () => {
    const newEntry = {
      id: Date.now(),
      ...newStudent,
    };

    setStudents([...students, newEntry]);

    setNewStudent({
      name: "",
      english: "",
      urdu: "",
      computer: "",
    });
  };

  // ❌ DELETE
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // ✏️ EDIT
  const handleEdit = (student) => {
    setEditId(student.id);
    setEditData(student);
  };

  // 💾 UPDATE
  const handleUpdate = () => {
    setStudents(
      students.map((s) =>
        s.id === editId ? editData : s
      )
    );
    setEditId(null);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddChange = (e) => {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-6 border">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Students Record
        </h2>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          Total: {students.length}
        </span>
      </div>

      {/* ADD FORM */}
      <div className="mb-6 grid grid-cols-5 gap-2">

        <input
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleAddChange}
          className="border p-2 rounded"
        />

        <input
          name="english"
          placeholder="English"
          value={newStudent.english}
          onChange={handleAddChange}
          className="border p-2 rounded"
        />

        <input
          name="urdu"
          placeholder="Urdu"
          value={newStudent.urdu}
          onChange={handleAddChange}
          className="border p-2 rounded"
        />

        <input
          name="computer"
          placeholder="Computer"
          value={newStudent.computer}
          onChange={handleAddChange}
          className="border p-2 rounded"
        />

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white rounded px-3"
        >
          Add
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Student</th>
              <th className="p-3">English</th>
              <th className="p-3">Urdu</th>
              <th className="p-3">Computer</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => {

              const total =
                Number(student.english) +
                Number(student.urdu) +
                Number(student.computer);

              const percentage = (total / 300) * 100;

              const status =
                percentage >= 80 ? "Pass" : "Average";

              return (
                <tr key={student.id} className="border-b">

                  {/* NAME */}
                  <td className="p-3">
                    {editId === student.id ? (
                      <input
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                        className="border p-1"
                      />
                    ) : (
                      student.name
                    )}
                  </td>

                  {/* ENGLISH */}
                  <td className="p-3">
                    {editId === student.id ? (
                      <input
                        name="english"
                        value={editData.english}
                        onChange={handleChange}
                        className="border p-1 w-16"
                      />
                    ) : (
                      student.english
                    )}
                  </td>

                  {/* URDU */}
                  <td className="p-3">
                    {editId === student.id ? (
                      <input
                        name="urdu"
                        value={editData.urdu}
                        onChange={handleChange}
                        className="border p-1 w-16"
                      />
                    ) : (
                      student.urdu
                    )}
                  </td>

                  {/* COMPUTER */}
                  <td className="p-3">
                    {editId === student.id ? (
                      <input
                        name="computer"
                        value={editData.computer}
                        onChange={handleChange}
                        className="border p-1 w-16"
                      />
                    ) : (
                      student.computer
                    )}
                  </td>

                  {/* STATUS */}
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        status === "Pass"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="p-3 flex gap-2">

                    {editId === student.id ? (
                      <button
                        onClick={handleUpdate}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(student)}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(student.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                    <button className="bg-purple-500 text-white px-3 py-1 rounded">
                      Publish
                    </button>

                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default StudentTable;