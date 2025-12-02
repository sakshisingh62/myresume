import React from "react";
import "./resume.css";

export default function Resume() {
  return (
    <div className="resume-container">
      
      {/* Header */}
      <h1 className="name">Sakshi</h1>
      <p className="contact">
        +91 8709940015 | <a href="https://mail.google.com/mail/u/0/#inbox">singhsakshi0365@gmail.com</a> |
        <a href="https://myyportf.netlify.app/"> Portfolio </a> |
        <a href="https://github.com/sakshisingh62"> GitHub </a> |
        <a href="https://www.linkedin.com/in/sakshi-singh-a62017334/"> LinkedIn </a>
      </p>

      {/* PROFILE */}
      <h2 className="section-title">PROFILE</h2>
      <p className="text">
        Full Stack Web Developer (MERN) with strong skills in MongoDB, Express.js,
        React, and Node.js. Skilled at building user-friendly web applications
        and collaborating effectively to turn ideas into functional projects.
        Eager to gain real-world experience through an internship.
      </p>

      {/* EXPERIENCE */}
      <h2 className="section-title">EXPERERINCE</h2>

      <div className="experience">
        <div className="exp-header">
          <b>Navgurukul Experience</b>
          <span>Regular</span>
        </div>
        <div className="exp-sub">Jury Member</div>
        <ul>
          <li>Evaluated students’ projects and performance during assessments.</li>
          <li>Provided constructive feedback to help improve their skills.</li>
          <li>
            Collaborated with instructors to maintain fair and transparent
            evaluation standards.
          </li>
        </ul>
      </div>

      <div className="experience">
        <div className="exp-header">
          <b>Navgurukul Campus Facility In-Charge</b>
          <span>Regular</span>
        </div>
        <div className="exp-sub">Facility In-Charge</div>
        <ul>
          <li>Managed day-to-day campus operations to ensure smooth functioning.</li>
          <li>
            Coordinated with students and staff to maintain discipline and
            positive environment.
          </li>
          <li>
            Handled room allocation, cleanliness, utilities, and facility
            maintenance.
          </li>
        </ul>
      </div>

      {/* SKILLS */}
      <h2 className="section-title">SKILLS</h2>
      <p className="text">
        <b>Technical:</b> HTML, CSS, JavaScript, React.js, Redux, TypeScript,
        Node.js, Express.js, MongoDB, SQL, Tailwind CSS <br />
        <b>Tools & Experience:</b> Excel, Google Sheets, Google Docs, Canva, VS Code, Postman <br />
        <b>Certification:</b> Git & GitHub (Coursera) : <a href="https://www.coursera.org/account/accomplishments/verify/YFFMVOX0S6TY?utm_source=ln&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course">link</a>
      </p>

      {/* EDUCATION */}
      <h2 className="section-title">EDUCATION</h2>

      <div className="experience">
        <div className="exp-header">
          <b>Bachelor of Computer Application</b>
          <span>Regular</span>
        </div>
        <div className="exp-sub">
          Eternal University, Baru Sahib | July 2024 – Present
        </div>
      </div>

      <div className="experience">
        <div className="exp-header">
          <b>Bachelor of Arts (English Honours)</b>
          <span>Regular</span>
        </div>
        <div className="exp-sub">
          Medininagar, Jharkhand | July 2020 – December 2024
        </div>
      </div>

      {/* PROJECTS */}
      <h2 className="section-title">PROJECTS</h2>

      <p className="text">
        <b>Neighbourhood Helper</b> | Website:{" "}
        <a href="https://neighbourhood-helper.netlify.app/login">
          neighbourhood-helper.netlify.app/login
        </a>
        <br />
        <b>Technologies:</b> React.js, Redux, JavaScript, Node.js, Express.js,
        MongoDB, Socket.io, REST APIs, JWT Authentication, Tailwind CSS <br />
        Developed a neighbourhood help platform allowing users to ask for or
        offer help easily. Added real-time updates using Socket.io and built a
        secure auth system with a responsive UI.
      </p>

      <p className="text">
        <b>Blog App</b> | Website:{" "}
        <a href="https://myyblogg.netlify.app/">
          neighbourhood-helper.netlify.app/login
        </a>
        <br />
        <b>Technologies:</b> React.js, JavaScript, Vite, React Router,
        localStorage API, CSS3, HTML5 <br />
        Developed a responsive blogging app with CRUD operations, search
        feature, and dark mode. Built reusable UI components using React
        Hooks and implemented a full comment system and theme toggling.
      </p>

    </div>
  );
}
