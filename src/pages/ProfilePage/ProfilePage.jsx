import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Profile from "../../components/Profile/Profile";
import Button from "../../components/common/Button/Button";
import { fetchUserById, fetchUsers, mapApiUserToProfile } from "../../utils/api";

const defaultUser = {
  name: "Deepika",
  avatar: "https://i.pravatar.cc/300?img=5",
  bio: "Frontend Developer | React Learner | UI/UX Enthusiast",
  posts: 120,
  followers: "15K",
  following: 350,
};

function ProfilePage({ onSearchChange }) {
  const { userId } = useParams();
  const [user, setUser] = useState(defaultUser);

  useEffect(() => {
    const loadUser = async () => {
      try {
        if (userId) {
          const profile = await fetchUserById(userId);
          if (!profile.isPublic) {
            setUser({
              ...defaultUser,
              name: `${profile.name} (Private)`,
              bio: "This is a private profile. Browse Public Profiles to view open accounts.",
            });
            return;
          }
          setUser(profile);
          return;
        }
        const users = await fetchUsers();
        const primaryUser = users[0];
        setUser(mapApiUserToProfile(primaryUser));
      } catch {
        if (userId) {
          setUser({
            ...defaultUser,
            name: "Profile unavailable",
            bio: "This profile could not be loaded. Try another from People.",
          });
        } else {
          setUser(defaultUser);
        }
      }
    };

    loadUser();
  }, [userId]);

  return (
    <div>
      <Header onSearchChange={onSearchChange} />
      <div
        style={{
          maxWidth: 480,
          margin: "0 auto",
          padding: "0 15px 12px",
        }}
      >
        <Link to="/profiles">
          <Button variant="secondary">← See all profiles</Button>
        </Link>
      </div>
      <Profile user={user} />
    </div>
  );
}

export default ProfilePage;