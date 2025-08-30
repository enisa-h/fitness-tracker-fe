import { useEffect, useState } from "react";

function Profile({ token }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:8081/api/user/profile", {
          headers: { "Authorization": `Bearer ${token}` },
        });
        if (res.ok) setProfile(await res.json());
        else setError(await res.text());
      } catch {
        setError("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, [token]);

  if (error) {
    return <p className="profile-error">{error}</p>;
  }

  if (!profile) {
    return <p className="profile-loading">Loading...</p>;
  }

  return (
    <div className="profile-container">
      <h2 className="profile-title">Your Profile</h2>
      <p className="profile-info">
        <span className="profile-label">Username:</span>
        {profile.username}
      </p>
      <p className="profile-info">
        <span className="profile-label">Email:</span>
        {profile.email}
      </p>
    </div>
  );
}

export default Profile;