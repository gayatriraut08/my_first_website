import { useState } from "react";
import students from "./data/students.json";

function normalize(skill) {
  return skill
    .toLowerCase()
    .trim()
    .replace(".js", "")
    .replace(/\s+/g, "");
}

function findTeacher(student, skill) {
  return students.find((person) => {
    if (person.id === student.id) return false;

    return person.teach.some(
      (teachingSkill) =>
        normalize(teachingSkill) === normalize(skill)
    );
  });
}

function buildChain(student) {
  const chain = [];

  student.learn.forEach((wantedSkill) => {
    const teacher = findTeacher(student, wantedSkill);

    if (!teacher) return;

    const teacherWantedSkill = teacher.learn.find(
      (skill) => findTeacher(teacher, skill)
    );

    if (!teacherWantedSkill) return;

    const nextTeacher = findTeacher(
      teacher,
      teacherWantedSkill
    );

    if (!nextTeacher) return;

    chain.push({
      learner: student,
      firstTeacher: teacher,
      secondSkill: teacherWantedSkill,
      secondTeacher: nextTeacher,
      firstSkill: wantedSkill,
    });
  });

  return chain;
}

function SkillChain() {
  const [selectedStudent, setSelectedStudent] =
    useState(students[0]);

  const chains = buildChain(selectedStudent);

  return (
    <section className="page-section chain-page">

      <div className="section-heading">
        <span>SMART MATCHING</span>

        <h1>🔄 SkillSwap Chain</h1>

        <p>
          See how your learning goal can create a
          connected skill exchange between students.
        </p>
      </div>

      {/* Student Selector */}

      <div className="chain-selector">

        <label>
          Select Student
        </label>

        <select
          value={selectedStudent.id}
          onChange={(e) => {
            const student = students.find(
              (person) =>
                person.id === Number(e.target.value)
            );

            setSelectedStudent(student);
          }}
        >
          {students.map((student) => (
            <option
              key={student.id}
              value={student.id}
            >
              {student.name}
            </option>
          ))}
        </select>

      </div>

      {/* Chain Result */}

      {chains.length === 0 ? (

        <div className="empty-state">

          <h2>🔍 No Chain Found</h2>

          <p>
            No complete skill chain is available for
            this student yet.
          </p>

        </div>

      ) : (

        <div className="chain-list">

          {chains.map((chain, index) => (

            <div
              className="chain-card"
              key={index}
            >

              <div className="chain-title">

                <span>
                  Skill Chain #{index + 1}
                </span>

                <span className="chain-badge">
                  🔥 Smart Match
                </span>

              </div>

              <div className="chain-flow">

                {/* Student 1 */}

                <div className="chain-person">

                  <div className="chain-avatar">
                    {chain.learner.name.charAt(0)}
                  </div>

                  <h3>
                    {chain.learner.name}
                  </h3>

                  <p>
                    Wants to learn
                  </p>

                  <span className="chain-skill">
                    {chain.firstSkill}
                  </span>

                </div>

                <div className="chain-arrow">
                  →
                </div>

                {/* Student 2 */}

                <div className="chain-person">

                  <div className="chain-avatar">
                    {chain.firstTeacher.name.charAt(0)}
                  </div>

                  <h3>
                    {chain.firstTeacher.name}
                  </h3>

                  <p>
                    Can teach
                  </p>

                  <span className="chain-skill">
                    {chain.firstSkill}
                  </span>

                  <p className="chain-next">
                    Wants:
                    <strong>
                      {chain.secondSkill}
                    </strong>
                  </p>

                </div>

                <div className="chain-arrow">
                  →
                </div>

                {/* Student 3 */}

                <div className="chain-person">

                  <div className="chain-avatar">
                    {chain.secondTeacher.name.charAt(0)}
                  </div>

                  <h3>
                    {chain.secondTeacher.name}
                  </h3>

                  <p>
                    Can teach
                  </p>

                  <span className="chain-skill">
                    {chain.secondSkill}
                  </span>

                </div>

              </div>

              <div className="chain-footer">

                💡{" "}
                <strong>
                  {chain.learner.name}
                </strong>{" "}
                can learn{" "}
                <strong>
                  {chain.firstSkill}
                </strong>{" "}
                from{" "}
                <strong>
                  {chain.firstTeacher.name}
                </strong>
                {" "}while their learning goal connects
                with{" "}
                <strong>
                  {chain.secondTeacher.name}
                </strong>.

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}

export default SkillChain;