import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");

  const API = "http://localhost:8080/api/students";

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API);
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    if (!name || !email || !course) return;
    const student = { name, email, course };
    try {
      await axios.post(API, student);
      fetchStudents();
      resetForm();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteStudent = async (id) => {
    if(!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  };

  const updateStudent = async () => {
    if (!name || !email || !course) return;
    const updatedStudent = { name, email, course };
    try {
      await axios.put(`${API}/${editId}`, updatedStudent);
      fetchStudents();
      resetForm();
      setEditId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  };

  const login = (e) => {
    e.preventDefault();
    if (loginName === "admin" && loginEmail === "admin@gmail.com") {
      setLoggedIn(true);
    } else {
      alert("Invalid Login Credentials");
    }
  };

  if (!loggedIn) {
    return (
      <div className="login-container">
        <div className="glass-card login-card animate-fade-in">
          <div style={{ marginBottom: '2rem' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="url(#grad1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#a5b4fc', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#6366f1', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
          </div>
          <h1>Student Hub</h1>
          <p className="login-subtitle">Sign in to manage your institution</p>
          
          <form onSubmit={login}>
            <div className="form-group">
              <input
                className="modern-input"
                type="text"
                placeholder="Username"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: '2.5rem' }}>
              <input
                className="modern-input"
                type="email"
                placeholder="Email Address"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Sign In
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="gradient-text">Student Hub</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Manage your students efficiently</p>
        </div>
        <button onClick={() => setLoggedIn(false)} className="btn btn-warning" style={{ width: 'auto' }}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        {/* Left Column: Form */}
        <aside className="form-section glass-card animate-fade-in animate-delay-1">
          <h2>{editId ? "Edit Student" : "Add New Student"}</h2>
          
          <div className="form-group">
            <label>Full Name</label>
            <input
              className="modern-input"
              type="text"
              placeholder="e.g. Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              className="modern-input"
              type="email"
              placeholder="e.g. jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Course</label>
            <input
              className="modern-input"
              type="text"
              placeholder="e.g. Computer Science"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            {editId ? (
              <>
                <button className="btn btn-primary" onClick={updateStudent}>
                  Update Student
                </button>
                <button className="btn btn-warning" onClick={resetForm}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="btn btn-primary" onClick={addStudent}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add Student
              </button>
            )}
          </div>
        </aside>

        {/* Right Column: List */}
        <section className="list-section animate-fade-in animate-delay-2">
          <div className="search-bar">
            <input
              className="modern-input"
              type="text"
              placeholder="Search students by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
            <svg style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>

          <div className="student-list-container">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <div key={student.id} className="student-card animate-fade-in animate-delay-3">
                  <div className="student-info">
                    <h3>{student.name}</h3>
                    <div className="student-details">
                      <span className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        {student.email}
                      </span>
                      <span className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                        {student.course}
                      </span>
                    </div>
                  </div>
                  
                  <div className="student-actions">
                    <button className="btn btn-warning" onClick={() => editStudent(student)}>
                      Edit
                    </button>
                    <button className="btn btn-danger" onClick={() => deleteStudent(student.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, marginBottom: '1rem' }}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                <h3>No Students Found</h3>
                <p>Try adjusting your search query or add a new student.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;