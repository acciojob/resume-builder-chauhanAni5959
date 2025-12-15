import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { actions } from "../index";

export default function App() {
  const dispatch = useDispatch();
  const state = useSelector(s => s);

  // Refs for inputs
  const fnameRef = useRef();
  const lnameRef = useRef();
  const phoneRef = useRef();
  const addressRef = useRef();
  const fileRef = useRef();
  const courseNameRef = useRef();
  const completionYearRef = useRef();
  const collegeRef = useRef();
  const percentageRef = useRef();
  const skillRef = useRef();
  const projectNameRef = useRef();
  const techStackRef = useRef();
  const descriptionRef = useRef();
  const socialRef = useRef();

  return (
    <>
      <header>RESUME GENERATOR</header>

      <div className="container">
        {/* -------- STEPPER -------- */}
        <div className="stepper">
          {["Profile", "Education", "Skills", "Mini Project", "Social"].map((t, i) => (
            <div key={i} className={`step ${state.step === i + 1 ? "active" : ""}`}>
              <span>{i + 1}</span> {t}
            </div>
          ))}
        </div>

        {/* -------- PROFILE -------- */}
        {state.step === 1 && (
          <>
            <input ref={fnameRef} name="fname" placeholder="First Name" />
            <input ref={lnameRef} name="lname" placeholder="Last Name" />
            <input ref={phoneRef} name="phone" placeholder="Phone Number" />
            <input ref={addressRef} name="address" placeholder="Address" />
            <input ref={fileRef} name="url" type="file" />

            <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
            <button
              id="save_continue"
              onClick={() => {
                dispatch(actions.setProfile({
                  fname: fnameRef.current.value,
                  lname: lnameRef.current.value,
                  phone: phoneRef.current.value,
                  address: addressRef.current.value,
                  file: fileRef.current.files[0]
                }));
                dispatch(actions.next());
              }}
            >
              SAVE AND CONTINUE
            </button>
          </>
        )}

        {/* -------- EDUCATION -------- */}
        {state.step === 2 && (
          <>
            <input ref={courseNameRef} name="courseName" placeholder="Course Name *" />
            <input ref={completionYearRef} name="completionYear" placeholder="Completion Year *" />
            <input ref={collegeRef} name="college" placeholder="College / School *" />
            <input ref={percentageRef} name="percentage" placeholder="Percentage *" />

            <button
              id="add_education"
              onClick={() => {
                dispatch(actions.addEducation({
                  courseName: courseNameRef.current.value,
                  completionYear: completionYearRef.current.value,
                  college: collegeRef.current.value,
                  percentage: percentageRef.current.value
                }));
                courseNameRef.current.value = '';
                completionYearRef.current.value = '';
                collegeRef.current.value = '';
                percentageRef.current.value = '';
              }}
            >
              ADD EDUCATION
            </button>

            <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
            <button id="next" onClick={() => dispatch(actions.next())}>NEXT</button>
          </>
        )}

        {/* -------- SKILLS -------- */}
        {state.step === 3 && (
          <>
            <input ref={skillRef} name="skill" placeholder="Skill *" />

            <button
              id="add_skill"
              onClick={() => {
                dispatch(actions.addSkill(skillRef.current.value));
                skillRef.current.value = '';
              }}
            >
              ADD SKILL
            </button>

            <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
            <button id="next" onClick={() => dispatch(actions.next())}>NEXT</button>
          </>
        )}

        {/* -------- PROJECTS -------- */}
        {state.step === 4 && (
          <>
            <input ref={projectNameRef} name="projectName" placeholder="Project Name *" />
            <input ref={techStackRef} name="techStack" placeholder="Tech Stack" />
            <input ref={descriptionRef} name="description" placeholder="Description" />

            <button
              id="add_project"
              onClick={() => {
                dispatch(actions.addProject({
                  projectName: projectNameRef.current.value,
                  techStack: techStackRef.current.value,
                  description: descriptionRef.current.value
                }));
                projectNameRef.current.value = '';
                techStackRef.current.value = '';
                descriptionRef.current.value = '';
              }}
            >
              ADD PROJECT
            </button>

            <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
            <button id="next" onClick={() => dispatch(actions.next())}>NEXT</button>
          </>
        )}

        {/* -------- SOCIAL -------- */}
        {state.step === 5 && (
          <>
            <input ref={socialRef} name="Social" placeholder="Social Link *" />

            <button
              id="add_social"
              onClick={() => {
                dispatch(actions.addSocial(socialRef.current.value));
                socialRef.current.value = '';
              }}
            >
              ADD SOCIAL
            </button>

            <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
            <button id="next" onClick={() => dispatch(actions.next())}>NEXT</button>
          </>
        )}

        {/* -------- PREVIEW -------- */}
        {state.step === 6 && (
          <div className="preview">
            {state.profile.file && <img src={URL.createObjectURL(state.profile.file)} alt="Profile" style={{width: '100px', height: '100px'}} />}
            <h1>{state.profile.fname} {state.profile.lname}</h1>
            <p>Address : {state.profile.address}</p>
            <p>Phone Number: {state.profile.phone}</p>

            <h2>Skills</h2>
            {state.skills.map((s, i) => <li key={i}>{s}</li>)}

            <h2>Education</h2>
            {state.education.map((e, i) => (
              <div key={i}>
                {e.college}<br />
                Graduation Year : {e.completionYear}<br />
                {e.courseName}<br />
                Percentage : {e.percentage}%
              </div>
            ))}

            <h2>Mini Projects</h2>
            {state.projects.map((p, i) => (
              <div key={i}>
                {p.projectName}<br />
                {p.description}<br />
                Tech Stack : {p.techStack}
              </div>
            ))}

            <h2>Social Links</h2>
            {state.social.map((s, i) => (
              <li key={i}><a href={s}>{s}</a></li>
            ))}

            <div className="final-actions">
              <button id="back" onClick={() => dispatch(actions.back())}>BACK</button>
              <button onClick={() => dispatch(actions.reset())}>RESET</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
