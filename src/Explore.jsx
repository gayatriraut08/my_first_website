import { useState } from "react";
import students from "./data/students.json";

function Explore({ requests, sendRequest, cancelRequest }) {
  const [search, setSearch] = useState("");

  const [profile] = useState(() => {
    const saved = localStorage.getItem("skillswapProfile");
    return saved ? JSON.parse(saved) : null;
  });

  const normalize = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(".js", "")
      .replace(/\s+/g, "");

  const calculateMatch = (student) => {
    if (!profile?.learn?.length) return 0;

    const wantedSkills = profile.learn.map(normalize);
    const teachingSkills = student.teach.map(normalize);

    const matches = wantedSkills.filter((skill) =>
      teachingSkills.some(
        (studentSkill) =>
          studentSkill.includes(skill) ||
          skill.includes(studentSkill)
      )
    );

    return Math.round(
      (matches.length / wantedSkills.length) * 100
    );
  };

  const filteredStudents = students.filter((student) => {
    if (!search.trim()) return true;

    const query = normalize(search);

    return (
      student.name.toLowerCase().includes(query) ||
      student.branch.toLowerCase().includes(query) ||
      student.teach.some((skill) =>
        normalize(skill).includes(query)
      )
    );
  });

  return (
    <div className="explore-page">

      <section className="explore-hero">
        <span>🔎 SKILLS DISCOVERY</span>

        <h1>Find Your Skill Partner</h1>

        <p>
          Discover students who can teach the skills
          you want to learn.
        </p>

        <input
          type="text"
          placeholder="Search React, Java, Python..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="explore-results">

        <div className="explore-heading">
          <div>
            <span>AVAILABLE STUDENTS</span>
            <h2>👩‍🎓 Discover Students</h2>
          </div>

          <p>
            {filteredStudents.length} students found
          </p>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            😔 No students found.
          </div>
        ) : (
          <div className="student-grid">

            {filteredStudents.map((student) => {

              const request = requests.find(
                (item) => item.studentId === student.id
              );

              const match = calculateMatch(student);

              return (
                <div
                  className="explore-card"
                  key={student.id}
                >

                  <div className="explore-avatar">
                    👤
                  </div>

                  <h3>{student.name}</h3>

                  <p className="explore-branch">
                    🎓 {student.branch}
                  </p>

                  <div className="explore-skills">

                    <strong>Skills They Can Teach</strong>

                    <div className="skills">
                      {student.teach.map((skill) => (
                        <span key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>

                  <div className="explore-match">
                    <span>🤝 Your Skill Match</span>

                    <strong>{match}%</strong>
                  </div>

                  {request ? (
                    <>
                      <div
                        className={`status-badge ${request.status}`}
                      >
                        {request.status === "pending" &&
                          "🟡 Pending"}

                        {request.status === "accepted" &&
                          "🟢 Accepted"}

                        {request.status === "rejected" &&
                          "🔴 Rejected"}
                      </div>

                      <button
                        className="cancel-btn"
                        onClick={() =>
                          cancelRequest(student.id)
                        }
                      >
                        ❌ Cancel Request
                      </button>
                    </>
                  ) : (
                    <button
                      className="request-btn"
                      onClick={() =>
                        sendRequest(student.id)
                      }
                    >
                      🤝 Send Exchange Request
                    </button>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </section>

    </div>
  );
}

export default Explore;