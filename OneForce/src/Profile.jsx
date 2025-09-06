import React from "react";

export default function Profile({
  userName = "Student",
  pathway = "Foundation",
}) {
  return (
    <div className="page-container">
      <h1>👤 Profile</h1>
      <p>View and edit your personal information.</p>

      <div className="profile-section">
        <h2>Personal Information</h2>
        <p>
          <strong>Name:</strong> {userName}
        </p>
        <p>
          <strong>Pathway:</strong> {pathway}
        </p>
      </div>

      <div className="profile-section">
        <h2>Security</h2>
        <label>
          Password:
          <input type="password" placeholder="Enter new password" />
        </label>
        <label>
          Confirm Password:
          <input type="password" placeholder="Confirm new password" />
        </label>
      </div>

      <button className="btn-save">Update Profile</button>
    </div>
  );
}
