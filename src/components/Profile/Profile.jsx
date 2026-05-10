import { useState } from "react";
import Button from "../common/Button/Button";
import Card from "../common/Card/Card";
import styles from "./Profile.module.css";

function Profile({ user }) {
  const [isFollowing, setIsFollowing] = useState(false);
  return (
    <Card className={styles.profileCard}>
      <img
        src={user.avatar}
        alt={user.name}
        className={styles.avatar}
      />

      <h2>{user.name}</h2>

      <p className={styles.bio}>
        {user.bio}
      </p>

      <div className={styles.stats}>

        <div>
          <h3>{user.posts}</h3>
          <p>Posts</p>
        </div>

        <div>
          <h3>{user.followers}</h3>
          <p>Followers</p>
        </div>

        <div>
          <h3>{user.following}</h3>
          <p>Following</p>
        </div>

      </div>

      <Button
        className={styles.followBtn}
        variant={isFollowing ? "secondary" : "primary"}
        onClick={() => setIsFollowing(!isFollowing)}
      >
        {isFollowing ? "Following" : "Follow"}
      </Button>

    </Card>
  );
}

export default Profile;