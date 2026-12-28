import students from "./data/students.json";

function Requests({
  requests,
  cancelRequest,
  updateRequestStatus,
}) {
  const requestedStudents = students.filter((student) =>
    requests.some(
      (request) => request.studentId === student.id
    )
  );

  return (
    <div className="page-container">
      <h1>📩 My Skill Exchange Requests</h1>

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
              (item) => item.studentId === student.id
            );

            return (
              <div
                className="student-card"
                key={student.id}
              >
                <h3>{student.name}</h3>

                <p>
                  <strong>Branch:</strong>{" "}
                  {student.branch}
                </p>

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

export default Requests;