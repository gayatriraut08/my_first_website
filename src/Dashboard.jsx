import { Link } from "react-router-dom";
import students from "./data/students.json";

function Dashboard({ requests }) {

  const profile = JSON.parse(
    localStorage.getItem("skillswapProfile")
  );

  const pendingRequests = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const acceptedRequests = requests.filter(
    (request) => request.status === "accepted"
  ).length;

  const rejectedRequests = requests.filter(
    (request) => request.status === "rejected"
  ).length;


  return (
    <div className="dashboard-page">

      {/* HEADER */}

      <div className="dashboard-header">

        <h1>
          📊 SkillSwap Dashboard
        </h1>

        <p>
          Manage your skills, students and exchange requests.
        </p>

      </div>


      {/* STATS */}

      <div className="dashboard-stats">

        <div className="dashboard-stat">

          <span>👤</span>

          <h3>
            Profile
          </h3>

          <strong>
            {profile?.name || "Not Created"}
          </strong>

        </div>


        <div className="dashboard-stat">

          <span>📚</span>

          <h3>
            Students
          </h3>

          <strong>
            {students.length}
          </strong>

        </div>


        <div className="dashboard-stat">

          <span>📩</span>

          <h3>
            Requests
          </h3>

          <strong>
            {requests.length}
          </strong>

        </div>


        <div className="dashboard-stat">

          <span>🟢</span>

          <h3>
            Accepted
          </h3>

          <strong>
            {acceptedRequests}
          </strong>

        </div>


        <div className="dashboard-stat">

          <span>🟡</span>

          <h3>
            Pending
          </h3>

          <strong>
            {pendingRequests}
          </strong>

        </div>


        <div className="dashboard-stat">

          <span>🔴</span>

          <h3>
            Rejected
          </h3>

          <strong>
            {rejectedRequests}
          </strong>

        </div>

      </div>


      {/* PROFILE SUMMARY */}

      <section className="dashboard-card">

        <h2>
          👤 My Profile
        </h2>

        {profile ? (

          <div className="profile-summary">

            <p>
              <strong>Name:</strong>{" "}
              {profile.name}
            </p>

            <p>
              <strong>Branch:</strong>{" "}
              {profile.branch}
            </p>

            <p>
              <strong>Skills I Can Teach:</strong>{" "}
              {profile.skillsToTeach?.join(", ")}
            </p>

            <p>
              <strong>Skills I Want to Learn:</strong>{" "}
              {profile.skillsToLearn?.join(", ")}
            </p>

          </div>

        ) : (

          <p>
            No profile found. Please create your profile.
          </p>

        )}

        <Link
          to="/profile"
          className="dashboard-btn"
        >
          ✏️ Manage Profile
        </Link>

      </section>


      {/* REQUEST SUMMARY */}

      <section className="dashboard-card">

        <h2>
          📩 Request Summary
        </h2>

        <div className="request-summary">

          <div className="summary-box pending-box">
            <span>🟡</span>
            <strong>{pendingRequests}</strong>
            <p>Pending</p>
          </div>

          <div className="summary-box accepted-box">
            <span>🟢</span>
            <strong>{acceptedRequests}</strong>
            <p>Accepted</p>
          </div>

          <div className="summary-box rejected-box">
            <span>🔴</span>
            <strong>{rejectedRequests}</strong>
            <p>Rejected</p>
          </div>

        </div>

        <Link
          to="/requests"
          className="dashboard-btn"
        >
          📩 View My Requests
        </Link>

      </section>


      {/* STUDENT DATA */}

      <section className="dashboard-card">

        <h2>
          👩‍🎓 Available Student Data
        </h2>

        <div className="dashboard-student-table">

          <div className="table-header">

            <span>
              Student
            </span>

            <span>
              Branch
            </span>

            <span>
              Teaches
            </span>

            <span>
              Wants
            </span>

          </div>


          {students.map((student) => (

            <div
              className="table-row"
              key={student.id}
            >

              <span>
                {student.name}
              </span>

              <span>
                {student.branch}
              </span>

              <span>
                {student.teach.join(", ")}
              </span>

              <span>
                {student.learn.join(", ")}
              </span>

            </div>

          ))}

        </div>

      </section>


      {/* QUICK ACTIONS */}

      <section className="dashboard-card">

        <h2>
          ⚡ Quick Actions
        </h2>

        <div className="quick-actions">

          <Link to="/explore">
            🔍 Explore Skills
          </Link>

          <Link to="/profile">
            👤 My Profile
          </Link>

          <Link to="/requests">
            📩 My Requests
          </Link>

          <Link to="/">
            🏠 Home
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;