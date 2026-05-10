import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import Card from "../../components/common/Card/Card";
import Button from "../../components/common/Button/Button";
import { fetchUsers, mapApiUserToProfile } from "../../utils/api";
import styles from "./Profiles.module.css";

const fallbackProfiles = [
  mapApiUserToProfile({
    id: 1,
    name: "Deepika",
    username: "deepika",
    email: "deepika@example.com",
    website: "example.com",
    company: {
      name: "Dev Studio",
      catchPhrase: "Frontend · React learner",
    },
  }),
];

function Profiles({ searchTerm, onSearchChange, publicOnly = false }) {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const users = await fetchUsers();
        setProfiles(users.map(mapApiUserToProfile));
        setError("");
      } catch {
        setProfiles(fallbackProfiles);
        setError("Could not load profiles from the API. Showing sample data.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    setVisibleCount(8);
  }, [searchTerm, profiles.length]);

  const filtered = useMemo(
    () =>
      profiles.filter((p) => {
        const q = searchTerm.toLowerCase();
        if (publicOnly && !p.isPublic) return false;
        return (
          p.name.toLowerCase().includes(q) ||
          (p.username && p.username.toLowerCase().includes(q)) ||
          (p.email && p.email.toLowerCase().includes(q))
        );
      }),
    [profiles, searchTerm, publicOnly]
  );

  const visible = filtered.slice(0, visibleCount);
  const canShowMore = visibleCount < filtered.length;

  return (
    <div>
      <Header
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />
      <main className={styles.container}>
        <div className={styles.titleRow}>
          <h1>{publicOnly ? "Public Profiles" : "People"}</h1>
          <p className={styles.subtitle}>
            Browse profiles from the network. Open one to see full details and follow.
          </p>
          <div className={styles.filters}>
            <Button
              variant={publicOnly ? "secondary" : "primary"}
              onClick={() => navigate("/profiles")}
            >
              All Profiles
            </Button>
            <Button
              variant={publicOnly ? "primary" : "secondary"}
              onClick={() => navigate("/public-profiles")}
            >
              Public Profiles
            </Button>
          </div>
        </div>
        {loading ? <p>Loading profiles…</p> : null}
        {error ? <p>{error}</p> : null}
        <div className={styles.grid}>
          {visible.map((user) => (
            <Card
              key={user.id}
              className={styles.card}
            >
              <img
                src={user.avatar}
                alt=""
                className={styles.avatar}
              />
              <div className={styles.name}>{user.name}</div>
              <span className={user.isPublic ? styles.publicBadge : styles.privateBadge}>
                {user.isPublic ? "Public" : "Private"}
              </span>
              {user.username ? (
                <div className={styles.username}>@{user.username}</div>
              ) : null}
              <p className={styles.bioSnippet}>{user.bio || "No bio yet."}</p>
              <div className={styles.actions}>
                <Button
                  variant="primary"
                  onClick={() => navigate(`/profile/${user.id}`)}
                >
                  View profile
                </Button>
              </div>
            </Card>
          ))}
        </div>
        {!loading && !filtered.length ? <p>No profiles match your search.</p> : null}
        {!loading && canShowMore ? (
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <Button
              variant="secondary"
              onClick={() => setVisibleCount((n) => n + 8)}
            >
              Show more
            </Button>
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default Profiles;
