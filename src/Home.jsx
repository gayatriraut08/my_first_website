import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import students from "./data/students.json";

function Home({ requests, sendRequest, cancelRequest }) {
  const [search, setSearch] = useState("");
  const [apiStudents, setApiStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profile] = useState(() => {
    const saved = localStorage.getItem("skillswapProfile");
    return saved ? JSON.parse(saved) : null;
  });

  /* ================= API ================= */

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }

        return res.json();
      })
      .then((data) => {
        setApiStudents(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  /* ================= NORMALIZE ================= */

  const normalize = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(".js", "")
      .replace(/\s+/g, "");

  /* ================= MATCH CALCULATION ================= */

  const calculateMatch = (student) => {
    if (!profile?.learn?.length) {
      return 0;
    }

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

  /* ================= SEARCH ================= */

  const filteredStudents = students.filter((student) => {
    if (!search.trim()) {
      return true;
    }

    const query = normalize(search);

    return student.teach.some((skill) =>
      normalize(skill).includes(query)
    );
  });

  /* ================= CLEAR SEARCH ================= */

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="home-page">

      {/* =========================================
          HERO
      ========================================= */}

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
            learn new skills and share what they
            already know.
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


      {/* =========================================
          HOW SKILLSWAP WORKS
      ========================================= */}

      <section className="how-section">

        <div className="section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>
            💡 How SkillSwap Works
          </h2>

          <p>
            Learn and exchange skills in three
            simple steps.
          </p>

        </div>

        <div className="steps-grid">

          <div className="step-card">

            <div className="step-icon">
              👤
            </div>

            <h3>
              1. Create Profile
            </h3>

            <p>
              Add your branch, skills you can teach
              and skills you want to learn.
            </p>

          </div>


          <div className="step-card">

            <div className="step-icon">
              🔍
            </div>

            <h3>
              2. Find Skills
            </h3>

            <p>
              Search students who can teach
              the skills you want to learn.
            </p>

          </div>


          <div className="step-card">

            <div className="step-icon">
              🤝
            </div>

            <h3>
              3. Exchange Skills
            </h3>

            <p>
              Send requests and connect with
              other students.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          FEATURES
      ========================================= */}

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

            <div className="feature-icon">
              🔎
            </div>

            <h3>
              Smart Search
            </h3>

            <p>
              Quickly find students based on their skills.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🤝
            </div>

            <h3>
              Skill Matching
            </h3>

            <p>
              See percentage-based skill matching.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ⭐
            </div>

            <h3>
              Recommendations
            </h3>

            <p>
              Get recommendations based on your interests.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📩
            </div>

            <h3>
              Exchange Requests
            </h3>

            <p>
              Send, accept, reject and cancel requests.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              💾
            </div>

            <h3>
              LocalStorage
            </h3>

            <p>
              Profile and request data stays saved.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🌐
            </div>

            <h3>
              API Integration
            </h3>

            <p>
              External API data is displayed.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          SEARCH
      ========================================= */}

      <section className="search-section">

        <div className="section-heading">

          <span>
            EXPLORE
          </span>

          <h2>
            🔍 Find a Skill
          </h2>

          <p>
            Search for students by the skills they teach.
          </p>

        </div>


        <div className="home-search-wrapper">

          <div className="home-search-input">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search React, Java, Python..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                className="clear-search-btn"
              >
                ✕
              </button>
            )}

          </div>

        </div>

      </section>


      {/* =========================================
          SEARCH RESULTS / STUDENTS
      ========================================= */}

      <section className="students-section">

        <div className="section-heading">

          {search.trim() ? (

            <>
              <span>
                SEARCH RESULTS
              </span>

              <h2>
                🔍 Results for "{search}"
              </h2>

              <p>
                {filteredStudents.length} student
                {filteredStudents.length !== 1
                  ? "s"
                  : ""}{" "}
                found who can teach this skill.
              </p>
            </>

          ) : (

            <>
              <span>
                EXPLORE STUDENTS
              </span>

              <h2>
                👩‍🎓 Available Students
              </h2>

              <p>
                Discover students and exchange skills.
              </p>
            </>

          )}

        </div>


        {/* NO RESULTS */}

        {filteredStudents.length === 0 ? (

          <div className="search-no-result">

            <div className="no-result-icon">
              🔍
            </div>

            <h3>
              No Students Found
            </h3>

            <p>
              No student can teach "{search}".
            </p>

            <small>
              Try searching React, Java, Python,
              CSS or HTML.
            </small>

            <br />

            <button
              onClick={clearSearch}
              className="try-again-btn"
            >
              🔄 Try Another Skill
            </button>

          </div>

        ) : (

          /* STUDENT CARDS */

          <div className="student-grid">

            {filteredStudents.map((student) => {

              const request = requests.find(
                (item) =>
                  item.studentId === student.id
              );

              return (

                <div
                  className="student-card"
                  key={student.id}
                >

                  {/* STUDENT NAME */}

                  <div className="student-card-header">

                    <div className="student-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div>

                      <h3>
                        {student.name}
                      </h3>

                      <p>
                        🎓 {student.branch}
                      </p>

                    </div>

                  </div>


                  {/* TEACH */}

                  <div className="student-info">

                    <strong>
                      🎯 Can Teach
                    </strong>

                    <p>
                      {student.teach.join(", ")}
                    </p>

                  </div>


                  {/* LEARN */}

                  <div className="student-info">

                    <strong>
                      📚 Wants to Learn
                    </strong>

                    <p>
                      {student.learn.join(", ")}
                    </p>

                  </div>


                  {/* MATCH */}

                  <div className="match-score">

                    <span>
                      🤝 Skill Match
                    </span>

                    <strong>
                      {calculateMatch(student)}%
                    </strong>

                  </div>


                  {/* REQUEST */}

                  {request ? (

                    <>

                      <div
                        className={`status-badge ${request.status}`}
                      >

                        {request.status ===
                          "pending" &&
                          "🟡 Pending"}

                        {request.status ===
                          "accepted" &&
                          "🟢 Accepted"}

                        {request.status ===
                          "rejected" &&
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


      {/* =========================================
          ABOUT
      ========================================= */}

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


      {/* =========================================
          API DATA
      ========================================= */}

      <section className="api-section">

        <div className="section-heading">

          <span>
            API DEMONSTRATION
          </span>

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

export default Home;