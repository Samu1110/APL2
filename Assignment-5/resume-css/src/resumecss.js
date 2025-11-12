import React, { Component } from "react";
import "./resume_external.css"; 

class Resume extends Component {
  render() {
    // ✅ Inline CSS
    const inlineStyle = {
      color: "darkblue",
      backgroundColor: "lightyellow",
      padding: "10px",
      borderRadius: "5px"
    };

    return (
      <div>
        {}
        <style>
          {`
            .internal-heading {
              color: green;
              text-decoration: underline;
            }
            .internal-list {
              font-style: italic;
              color: brown;
            }
          `}
        </style>

        <h1 style={inlineStyle}>My Resume (Inline CSS Example)</h1>

        <h2 className="internal-heading">Personal Information (Internal CSS)</h2>
        <p><b>Name:</b> samruddhi mithari</p>
        <p><b>Email:</b> samruddhimithari@example.com</p>
        <p><b>Phone:</b>9876543210</p>

        <h2 className="external-heading">Education (External CSS)</h2>
        <ul className="internal-list">
          <li>B.Tech in Computer Science - D.Y Patil college of Engineering ,kolhapur (2022 - 2026)</li>
          <li>Higher Secondary -Private Highschool & Junior college (2020 - 2022)</li>
          <li>Primary schooling -Podar International School,kolhapur(2019-2020)</li>
        </ul>

        <h2 className="external-heading">Skills (External CSS)</h2>
        <ul>
          <li>Java</li>
          <li>Spring Boot</li>
          <li>ReactJS</li>
          <li>MySQL</li>
        </ul>

        
      </div>
    );
  }
}

export default Resume;
