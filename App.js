import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    rollno: "",
    branch: "",
    year: "",
  });

  const [editId, setEditId] = useState(null);

  const getStudents = async () => {
    const res = await axios.get("http://localhost:3000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = async () => {
    await axios.post("http://localhost:3000/students", form);

    getStudents();

    setForm({
      name: "",
      rollno: "",
      branch: "",
      year: "",
    });
  };

  const updateStudent = async () => {
    await axios.put(`http://localhost:3000/students/${editId}`, form);

    setEditId(null);

    setForm({
      name: "",
      rollno: "",
      branch: "",
      year: "",
    });

    getStudents();
  };

  const deleteStudent = async (id) => {
    const ok = window.confirm("Are you sure to delete?");

    if (!ok) return;

    await axios.delete(`http://localhost:3000/students/${id}`);

    getStudents();
  };

  const editStudent = (student) => {
    setEditId(student._id);

    setForm({
      name: student.name,
      rollno: student.rollno,
      branch: student.branch,
      year: student.year,
    });
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>

      <input
        className="search"
        type="text"
        placeholder="🔍 Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="rollno"
          placeholder="Roll Number"
          value={form.rollno}
          onChange={handleChange}
        />

        <input
          type="text"
          name="branch"
          placeholder="Branch"
          value={form.branch}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
        />

        {editId ? (
          <button onClick={updateStudent}>✏️ Update Student</button>
        ) : (
          <button onClick={addStudent}>➕ Add Student</button>
        )}
      </div>

      <div className="cards">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div key={student._id} className="card">
              <h3>{student.name}</h3>

              <p>
                <strong> Roll No:</strong> {student.rollno}
              </p>

              <p>
                <strong> Branch:</strong> {student.branch}
              </p>

              <p>
                <strong>Year:</strong> {student.year}
              </p>

              <div className="actions">
                <button
                  className="edit-btn"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div
            style={{
              color: "white",
              textAlign: "center",
              width: "100%",
              marginTop: "20px",
              fontSize: "20px",
            }}
          >
            No Students Found 
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
