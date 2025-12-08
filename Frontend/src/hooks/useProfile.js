import { useState, useEffect, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../contexts/AuthContext";

const useProfile = () => {
  const { user } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);
  console.log(profileData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await API.get("/profile", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setProfileData(res.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  return { profileData, loading, error, user };
};

export default useProfile;
