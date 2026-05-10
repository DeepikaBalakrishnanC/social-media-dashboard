import Card from "../common/Card/Card";
import styles from "./Notification.module.css";

function Notification({ item }) {
  return (
    <Card className={`${styles.notification} ${item.read ? styles.read : ""}`}>
      <p className={styles.message}>{item.message}</p>
      <span className={styles.time}>{item.time}</span>
    </Card>
  );
}

export default Notification;
