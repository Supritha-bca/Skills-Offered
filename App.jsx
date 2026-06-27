import { useState } from "react";
import "./App.css";

function App() {
  const [skills, setSkills] = useState([
    { id: 1, skill: "React JS", student: "Rahul" },
    { id: 2, skill: "Graphic Design", student: "Priya" },
  ]);

  const [student, setStudent] = useState("");
  const [skill, setSkill] = useState("");

  const addSkill = () => {
    if (!student || !skill) return;

    setSkills([
      ...skills,
      {
        id: Date.now(),
        student,
        skill,
      },
    ]);

    setStudent("");
    setSkill("");
  };

  return (
    <div className="container">
      <h1>SkillBridge</h1>
      <p>Student Skill Exchange Platform</p>

      <div className="form">
        <input
          type="text"
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
        />

        <input
          type="text"
          placeholder="Skill Name"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <button onClick={addSkill}>Add Skill</button>
      </div>

      <h2>Available Skills</h2>

      {skills.map((item) => (
        <div key={item.id} className="card">
          <h3>{item.skill}</h3>
          <p>Offered by: {item.student}</p>
        </div>
      ))}
    </div>
  );
}

export default App;