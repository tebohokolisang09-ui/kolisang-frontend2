import React, { useEffect, useState } from "react";
import { fetchProfile } from "../api/reviews";

const Profile = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const getToken = async () => await user.getIdToken();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const token = await getToken();
        const { data } = await fetchProfile(token);
        setProfile(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  if (loading) return <div className="container mt-5">Loading profile...</div>;
  if (!profile) return <div className="container mt-5">Profile not found.</div>;

  return (
    <div className="container mt-4">
      <h2>Profile</h2>
      <p><strong>UID:</strong> {profile.uid}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      {profile.displayName && <p><strong>Name:</strong> {profile.displayName}</p>}
      {profile.photoURL && <img src={profile.photoURL} alt="Profile" className="img-thumbnail" />}
    </div>
  );
};

export default Profile;
