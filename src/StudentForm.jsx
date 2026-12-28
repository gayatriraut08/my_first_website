import { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [teach, setTeach] = useState("");
  const [learn, setLearn] = useState("");

  const [profile, setProfile] = useState(() => {
    const savedProfile =
      localStorage.getItem("skillswapProfile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : null;
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const newProfile = {
      name: name.trim(),
      branch: branch.trim(),

      teach: teach
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ""),

      learn: learn
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ""),
    };

    if (
      newProfile.name === "" ||
      newProfile.branch === "" ||
      newProfile.teach.length === 0 ||
      newProfile.learn.length === 0
    ) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    localStorage.setItem(
      "skillswapProfile",
      JSON.stringify(newProfile)
    );

    setProfile(newProfile);
    setMessage("✅ Profile saved successfully!");

    setName("");
    setBranch("");
    setTeach("");
    setLearn("");
  };

  const editProfile = () => {
    setName(profile.name);
    setBranch(profile.branch);
    setTeach(profile.teach.join(", "));
    setLearn(profile.learn.join(", "));

    setProfile(null);
    setMessage("");
  };

  const deleteProfile = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete your profile?"
    );

    if (!confirmDelete) {
      return;
    }

    localStorage.removeItem("skillswapProfile");

    setProfile(null);
    setName("");
    setBranch("");
    setTeach("");
    setLearn("");

    setMessage("🗑️ Profile deleted.");
  };

  return (
    <section className="profile-page">

      <div className="profile-container">

        {/* ================= PROFILE DISPLAY ================= */}

        {profile ? (

          <div className="profile-card">

            <div className="profile-success">
              ✓ Profile Created
            </div>

            <div className="profile-avatar">
              👤
            </div>

            <h1>My SkillSwap Profile</h1>

            <h2>{profile.name}</h2>

            <p className="profile-branch">
              🎓 {profile.branch}
            </p>

            <div className="profile-divider"></div>

            {/* TEACH SKILLS */}

            <div className="profile-skill-section">

              <h4>
                🎯 Skills I Can Teach
              </h4>

              <div className="skills">

                {profile.teach.map((skill, index) => (
                  <span key={`${skill}-${index}`}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>

            {/* LEARN SKILLS */}

            <div className="profile-skill-section">

              <h4>
                📚 Skills I Want to Learn
              </h4>

              <div className="skills learn-skills">

                {profile.learn.map((skill, index) => (
                  <span key={`${skill}-${index}`}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>

            {/* ACTIONS */}

            <div className="profile-actions">

              <button
                type="button"
                onClick={editProfile}
                className="edit-btn"
              >
                ✏️ Edit Profile
              </button>

              <button
                type="button"
                onClick={deleteProfile}
                className="delete-btn"
              >
                🗑️ Delete Profile
              </button>

            </div>

          </div>

        ) : (

          /* ================= CREATE / EDIT FORM ================= */

          <div className="profile-form-card">

            <div className="profile-avatar">
              📝
            </div>

            <div className="profile-form-heading">

              <span className="profile-label">
                SKILLSWAP PROFILE
              </span>

              <h1>
                Create Your SkillSwap Profile
              </h1>

              <p className="profile-description">
                Tell other students what you can teach
                and what you want to learn.
              </p>

            </div>

            {/* MESSAGE */}

            {message && (
              <div className="profile-message">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* NAME */}

              <div className="form-group">

                <label>
                  👤 Student Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  required
                />

              </div>

              {/* BRANCH */}

              <div className="form-group">

                <label>
                  🎓 Branch
                </label>

                <input
                  type="text"
                  placeholder="e.g. Computer Science"
                  value={branch}
                  onChange={(event) =>
                    setBranch(event.target.value)
                  }
                  required
                />

              </div>

              {/* TEACH */}

              <div className="form-group">

                <label>
                  🎯 Skills You Can Teach
                </label>

                <input
                  type="text"
                  placeholder="e.g. Java, HTML, CSS"
                  value={teach}
                  onChange={(event) =>
                    setTeach(event.target.value)
                  }
                  required
                />

                <small>
                  Separate multiple skills using commas.
                </small>

              </div>

              {/* LEARN */}

              <div className="form-group">

                <label>
                  📚 Skills You Want to Learn
                </label>

                <input
                  type="text"
                  placeholder="e.g. React, Python"
                  value={learn}
                  onChange={(event) =>
                    setLearn(event.target.value)
                  }
                  required
                />

                <small>
                  Separate multiple skills using commas.
                </small>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="create-profile-btn"
              >
                ✨ Save My Profile
              </button>

            </form>

          </div>

        )}

      </div>

    </section>
  );
}

export default StudentForm;