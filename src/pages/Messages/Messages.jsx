import { useMemo, useState } from "react";
import Header from "../../components/Header/Header";
import Button from "../../components/common/Button/Button";
import Card from "../../components/common/Card/Card";
import styles from "./Messages.module.css";

const seedMessages = [
  { id: 1, sender: "Deepika", text: "Can we review the dashboard UI?", unread: true },
  { id: 2, sender: "John", text: "I pushed API updates for feed data.", unread: false },
  { id: 3, sender: "Sara", text: "Let's test mobile layout today.", unread: true },
];

function Messages({ searchTerm, onSearchChange }) {
  const [messages, setMessages] = useState(seedMessages);
  const [draft, setDraft] = useState("");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const filtered = useMemo(
    () =>
      messages.filter(
        (message) =>
          (message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.text.toLowerCase().includes(searchTerm.toLowerCase())) &&
          (!showUnreadOnly || message.unread)
      ),
    [messages, searchTerm, showUnreadOnly]
  );

  const handleSend = () => {
    if (!draft.trim()) return;
    setMessages((currentMessages) => [
      {
        id: Date.now(),
        sender: "You",
        text: draft.trim(),
        unread: false,
      },
      ...currentMessages,
    ]);
    setDraft("");
  };

  return (
    <div>
      <Header
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />
      <main className={styles.container}>
        <div className={styles.headerRow}>
          <h1>Messages</h1>
          <Button
            variant="secondary"
            onClick={() => setShowUnreadOnly((current) => !current)}
          >
            {showUnreadOnly ? "Show All" : "Unread Only"}
          </Button>
        </div>

        <Card className={styles.composeBox}>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Write a message..."
          />
          <div className={styles.sendRow}>
            <Button onClick={handleSend}>Send</Button>
          </div>
        </Card>

        {filtered.map((message) => (
          <Card
            key={message.id}
            className={`${styles.messageCard} ${message.unread ? styles.unread : ""}`}
          >
            <h3>
              {message.sender} {message.unread ? "•" : ""}
            </h3>
            <p>{message.text}</p>
            {message.unread ? (
              <Button
                variant="secondary"
                onClick={() =>
                  setMessages((currentMessages) =>
                    currentMessages.map((entry) =>
                      entry.id === message.id ? { ...entry, unread: false } : entry
                    )
                  )
                }
              >
                Mark Read
              </Button>
            ) : null}
          </Card>
        ))}
        {!filtered.length ? <p>No messages found.</p> : null}
      </main>
    </div>
  );
}

export default Messages;
