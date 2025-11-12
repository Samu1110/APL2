import React, { Component } from "react";

class Resume extends Component {
  render() {
    return (
      <div>
        <h1>My Resume</h1>
        
        <h2>Personal Information</h2>
        <p><b>Name:</b> John Doe</p>
        <p><b>Email:</b> john.doe@example.com</p>
        <p><b>Phone:</b> +91 9876543210</p>
        
        <h2>Education</h2>
        <ul>
          <li>B.Tech in Computer Science - XYZ University (2020 - 2024)</li>
          <li>Higher Secondary - ABC School (2018 - 2020)</li>
        </ul>
        
        <h2>Skills</h2>
        <ul>
          <li>Java</li>
          <li>Spring Boot</li>
          <li>ReactJS</li>
          <li>MySQL</li>
        </ul>
        
        <h2>Projects</h2>
        <ul>
          <li>
            Hostel Management Platform – Built using Spring Boot and ReactJS with AR integration.
          </li>
          <li>
            Car Price Prediction – ML project using Python, Flask, and scikit-learn.
          </li>
        </ul>
        
        <h2>Experience</h2>
        <ul>
          <li>Intern at IGAP (Machine Learning) – Worked on Car Price Prediction</li>
        </ul>
      </div>
    );
  }
}

export default Resume;
