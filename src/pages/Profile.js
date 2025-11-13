import React from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

function Profile() {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      window.location.href = "/"; // redirect to home after logout
    } catch (error) {
      console.error(error);
      alert("Logout failed!");
    }
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h2>You are not logged in</h2>
        <p>Please login or sign up first.</p>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Welcome, {user.displayName}</h1>
      <p>Email: {user.email}</p>
      {user.photoURL && (
        <img src={user.photoURL} alt="profile" style={{ borderRadius: "50%" }} />
      )}
      <br />
      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#00a6ff",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Profile;
