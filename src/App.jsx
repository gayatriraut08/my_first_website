import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import students from "./data/students.json";
import StudentForm from "./StudentForm";
import Dashboard from "./Dashboard";
import SkillChain from "./SkillChain";
import Notifications from "./Notifications";
import "./App.css";

// ================= HOME =================

function Home({ requests, sendRequest, cancelRequest }) {
  const [search, setSearch] = useState("");
  const [apiStudents, setApiStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profile] = useState(() => {
    const saved = localStorage.getItem("skillswapProfile");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setApiStudents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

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

    return student.teach.some((skill) =>
      normalize(skill).includes(query)
    );
  });

  const recommendedStudents = students
    .map((student) => ({
      ...student,
      matchPercentage: calculateMatch(student),
    }))
    .filter((student) => student.matchPercentage > 0)
    .sort(
      (a, b) =>
        b.matchPercentage - a.matchPercentage
    )
    .slice(0, 3);

  const StudentCard = ({
    student,
    matchPercentage,
  }) => {
    const request = requests.find(
      (item) => item.studentId === student.id
    );

    return (
      <div className="student-card">
        <h3>{student.name}</h3>

        <p>
          <strong>Branch:</strong> {student.branch}
        </p>

        <p>
          <strong>Can Teach:</strong>{" "}
          {student.teach.join(", ")}
        </p>

        <p>
          <strong>Wants to Learn:</strong>{" "}
          {student.learn.join(", ")}
        </p>

        <div className="match-score">
          <span>🤝 Skill Match</span>
          <strong>{matchPercentage}%</strong>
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
  };

  return (
    <div className="home-page">

      {/* HERO */}

      <section className="hero">
        <div className="hero-content">

          <div className="hero-badge">
            🎓 Student Skill Exchange Platform
          </div>

          <h1>
            Learn Something.
            <br />
            <span>Teach Something.</span>
          </h1>

          <p>
            SkillSwap connects students who want to
            learn new skills and share what they already know.
          </p>

          <div className="hero-buttons">

            <Link
              to="/explore"
              className="hero-btn"
            >
              🔍 Explore Skills
            </Link>

            <Link
              to="/profile"
              className="hero-btn secondary"
            >
              👤 Create Profile
            </Link>

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}

      <section className="how-section">

        <div className="section-heading">
          <span>SIMPLE PROCESS</span>

          <h2>
            💡 How SkillSwap Works
          </h2>

          <p>
            Learn and exchange skills in three simple steps.
          </p>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div className="step-icon">👤</div>

            <h3>1. Create Profile</h3>

            <p>
              Add your branch, skills you can teach
              and skills you want to learn.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">🔍</div>

            <h3>2. Find Skills</h3>

            <p>
              Search students who can teach
              the skills you want to learn.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">🤝</div>

            <h3>3. Exchange Skills</h3>

            <p>
              Send requests and connect with
              other students.
            </p>
          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section className="features-section">

        <div className="section-heading">
          <span>PLATFORM FEATURES</span>

          <h2>
            ⭐ Everything You Need
          </h2>

          <p>
            SkillSwap makes peer-to-peer learning simple.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">🔎</div>
            <h3>Smart Search</h3>
            <p>
              Quickly find students based on
              their skills.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Skill Matching</h3>
            <p>
              See percentage-based skill matching.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Recommendations</h3>
            <p>
              Get recommendations based on
              your learning interests.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📩</div>
            <h3>Exchange Requests</h3>
            <p>
              Send, accept, reject and cancel requests.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3>LocalStorage</h3>
            <p>
              Profile and request data stays saved.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>API Integration</h3>
            <p>
              External API data is displayed.
            </p>
          </div>

        </div>

      </section>


      {/* SKILLSWAP CHAIN */}

      <section className="chain-promo">

        <div className="chain-promo-content">

          <span className="chain-label">
            🔥 UNIQUE FEATURE
          </span>

          <h2>
            🔄 Discover Your SkillSwap Chain
          </h2>

          <p>
            Find a connected chain of students where
            one student's learning goal connects with
            another student's teaching skill.
          </p>

          <div className="chain-preview">

            <span>👤 You</span>

            <strong>→</strong>

            <span>🎓 Student</span>

            <strong>→</strong>

            <span>💡 Another Student</span>

          </div>

          <Link
            to="/chain"
            className="chain-button"
          >
            🔄 Explore Skill Chain
          </Link>

        </div>

      </section>


      {/* RECOMMENDATIONS */}

      {profile &&
        recommendedStudents.length > 0 && (
          <section className="recommendation-section">

            <div className="section-heading">

              <span>
                PERSONALIZED FOR YOU
              </span>

              <h2>
                ⭐ Recommended For You
              </h2>

              <p>
                Based on the skills you want to learn.
              </p>

            </div>

            <div className="student-grid">

              {recommendedStudents.map(
                (student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    matchPercentage={
                      student.matchPercentage
                    }
                  />
                )
              )}

            </div>

          </section>
        )}


      {/* SEARCH */}

      <section className="search-section">

        <div className="section-heading">
          <span>EXPLORE</span>

          <h2>🔍 Find a Skill</h2>

          <p>
            Search for students by the skills they teach.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search React, Java, Python..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </section>


      {/* STUDENTS */}

      <section className="students-section">

        <div className="section-heading">
          <h2>
            👩‍🎓 Available Students
          </h2>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            😔 No students found.
          </div>
        ) : (
          <div className="student-grid">

            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                matchPercentage={
                  calculateMatch(student)
                }
              />
            ))}

          </div>
        )}

      </section>


      {/* ABOUT */}

      <section className="about-section">

        <div className="about-content">

          <div className="about-icon">
            🎓
          </div>

          <div>

            <span className="about-label">
              ABOUT SKILLSWAP
            </span>

            <h2>
              Learn from your peers.
              <br />
              Grow together.
            </h2>

            <p>
              SkillSwap is a student-focused platform
              designed for peer-to-peer learning.
            </p>

            <p>
              Students can share knowledge and discover
              new skills from other students.
            </p>

          </div>

        </div>

      </section>


      {/* API */}

      <section className="api-section">

        <div className="section-heading">

          <span>API DEMONSTRATION</span>

          <h2>
            🌐 API Student Data
          </h2>

          <p>
            Sample data fetched from an external API.
          </p>

        </div>

        {loading ? (
          <p className="loading-text">
            Loading API data...
          </p>
        ) : (
          <div className="api-list">

            {apiStudents.map((student) => (
              <div
                className="api-card"
                key={student.id}
              >

                <h3>
                  {student.name}
                </h3>

                <p>
                  📧 {student.email}
                </p>

                <p>
                  🏢 {student.company.name}
                </p>

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}


// ================= REQUESTS =================

function Requests({
  requests,
  cancelRequest,
  updateRequestStatus,
}) {

  const requestedStudents = students.filter(
    (student) =>
      requests.some(
        (request) =>
          request.studentId === student.id
      )
  );

  return (
    <div className="page-container">

      <h1>
        📩 My Skill Exchange Requests
      </h1>

      <p className="page-subtitle">
        Manage your skill exchange connections.
      </p>

      {requestedStudents.length === 0 ? (
        <div className="empty-state">
          📭 No exchange requests yet.
        </div>
      ) : (
        <div className="student-grid">

          {requestedStudents.map((student) => {

            const request = requests.find(
              (item) =>
                item.studentId === student.id
            );

            return (
              <div
                className="student-card"
                key={student.id}
              >

                <h3>
                  {student.name}
                </h3>

                <p>
                  <strong>Can Teach:</strong>{" "}
                  {student.teach.join(", ")}
                </p>

                <p>
                  <strong>Wants to Learn:</strong>{" "}
                  {student.learn.join(", ")}
                </p>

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

                {request.status === "pending" && (
                  <div className="request-actions">

                    <button
                      className="accept-btn"
                      onClick={() =>
                        updateRequestStatus(
                          student.id,
                          "accepted"
                        )
                      }
                    >
                      ✅ Accept
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() =>
                        updateRequestStatus(
                          student.id,
                          "rejected"
                        )
                      }
                    >
                      ❌ Reject
                    </button>

                  </div>
                )}

                <button
                  className="cancel-btn"
                  onClick={() =>
                    cancelRequest(student.id)
                  }
                >
                  🗑️ Cancel Request
                </button>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}


// ================= APP =================

function App() {

  const [requests, setRequests] = useState(() => {

    const saved = localStorage.getItem(
      "skillswapRequests"
    );

    return saved ? JSON.parse(saved) : [];

  });

  const [notification, setNotification] =
    useState("");

  useEffect(() => {

    localStorage.setItem(
      "skillswapRequests",
      JSON.stringify(requests)
    );

  }, [requests]);


  // SEND REQUEST

  const sendRequest = (studentId) => {

    const student = students.find(
      (item) => item.id === studentId
    );

    setRequests((prev) => [
      ...prev,
      {
        studentId,
        status: "pending",
      },
    ]);

    setNotification(
      `🔔 Exchange request sent to ${student.name}!`
    );
  };


  // CANCEL REQUEST

  const cancelRequest = (studentId) => {

    const student = students.find(
      (item) => item.id === studentId
    );

    setRequests((prev) =>
      prev.filter(
        (item) =>
          item.studentId !== studentId
      )
    );

    setNotification(
      `🗑️ Request with ${student.name} cancelled.`
    );
  };


  // UPDATE REQUEST STATUS

  const updateRequestStatus = (
    studentId,
    newStatus
  ) => {

    const student = students.find(
      (item) => item.id === studentId
    );

    setRequests((prev) =>
      prev.map((request) =>
        request.studentId === studentId
          ? {
              ...request,
              status: newStatus,
            }
          : request
      )
    );

    setNotification(
      newStatus === "accepted"
        ? `🔔 Request with ${student.name} accepted!`
        : `🔔 Request with ${student.name} rejected!`
    );
  };


  // NOTIFICATION TIMER

  useEffect(() => {

    if (!notification) return;

    const timer = setTimeout(
      () => setNotification(""),
      4000
    );

    return () => clearTimeout(timer);

  }, [notification]);


  return (
    <BrowserRouter>

      {/* NAVBAR */}

      <nav className="navbar">

        <Link
          to="/"
          className="logo"
        >
          🔄 SkillSwap
        </Link>

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/explore">
            Explore
          </Link>

          <Link to="/chain">
            🔄 Skill Chain
          </Link>

          <Link to="/requests">
            Requests
          </Link>

          <Link to="/profile">
            Profile
          </Link>

          <Link to="/notifications">
            🔔 Notifications
          </Link>

        </div>

      </nav>


      {/* NOTIFICATION */}

      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}


      {/* ROUTES */}

      <Routes>

        <Route
          path="/"
          element={
            <Home
              requests={requests}
              sendRequest={sendRequest}
              cancelRequest={cancelRequest}
            />
          }
        />

        <Route
          path="/explore"
          element={
            <Home
              requests={requests}
              sendRequest={sendRequest}
              cancelRequest={cancelRequest}
            />
          }
        />

        <Route
          path="/dashboard"
          element={
            <Dashboard
              requests={requests}
            />
          }
        />

        <Route
          path="/chain"
          element={<SkillChain />}
        />

        <Route
          path="/requests"
          element={
            <Requests
              requests={requests}
              cancelRequest={cancelRequest}
              updateRequestStatus={
                updateRequestStatus
              }
            />
          }
        />

        <Route
          path="/profile"
          element={
            <StudentForm />
          }
        />

        <Route
          path="/notifications"
          element={
            <Notifications
              notification={notification}
            />
          }
        />

      </Routes>


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-bottom">

          <p>
            2026 SkillSwap | Student Skill Exchange
            Platform
          </p>

        </div>

      </footer>

    </BrowserRouter>
  );
}

export default App;