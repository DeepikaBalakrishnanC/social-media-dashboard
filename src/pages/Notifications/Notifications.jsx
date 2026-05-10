import { useMemo, useState } from "react";
import Header from "../../components/Header/Header";
import Notification from "../../components/Notification/Notification";
import Button from "../../components/common/Button/Button";
import styles from "./Notifications.module.css";

const seedNotifications = [
  { id: 1, message: "Anna liked your post.", time: "2m ago", read: false },
  { id: 2, message: "Rahul mentioned you in a comment.", time: "11m ago", read: false },
  { id: 3, message: "New follower: Priya.", time: "39m ago", read: true },
];

function Notifications({ searchTerm, onSearchChange }) {
  const [notifications, setNotifications] = useState(seedNotifications);

  const filtered = useMemo(
    () =>
      notifications.filter((item) =>
        item.message.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [notifications, searchTerm]
  );

  return (
    <div>
      <Header
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />
      <main className={styles.container}>
        <div className={styles.headerRow}>
          <h1>
            Notifications ({notifications.filter((item) => !item.read).length} unread)
          </h1>
          <div className={styles.actions}>
            <Button
              variant="secondary"
              onClick={() =>
                setNotifications((current) =>
                  current.map((item) => ({ ...item, read: true }))
                )
              }
            >
              Mark All Read
            </Button>
            <Button
              variant="secondary"
              onClick={() => setNotifications([])}
            >
              Clear All
            </Button>
          </div>
        </div>
        {filtered.map((item) => (
          <div key={item.id} className={styles.notificationRow}>
            <Notification item={item} />
            <Button
              variant="secondary"
              onClick={() =>
                setNotifications((current) =>
                  current.map((entry) =>
                    entry.id === item.id ? { ...entry, read: !entry.read } : entry
                  )
                )
              }
            >
              {item.read ? "Mark Unread" : "Mark Read"}
            </Button>
          </div>
        ))}
        {!filtered.length ? <p>No notifications found.</p> : null}
      </main>
    </div>
  );
}

export default Notifications;
