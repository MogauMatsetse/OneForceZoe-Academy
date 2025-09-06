import React from "react";

export default function Settings() {
  return (
    <div className="page-container">
      <h1>⚙️ Settings</h1>
      <p>Manage your account preferences and notifications.</p>

      <div className="settings-section">
        <h2>Account Settings</h2>
        <label>
          Username:
          <input type="text" placeholder="Enter new username" />
        </label>
        <label>
          Email:
          <input type="email" placeholder="Enter new email" />
        </label>
      </div>

      <div className="settings-section">
        <h2>Notifications</h2>
        <label>
          <input type="checkbox" />
          Email Notifications
        </label>
        <label>
          <input type="checkbox" />
          SMS Alerts
        </label>
      </div>

      <button className="btn-save">Save Changes</button>
    </div>
  );
}
