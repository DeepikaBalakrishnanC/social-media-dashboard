import styles from "./Modal.module.css";
import Button from "../Button/Button";

function Modal({ isOpen, title, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="presentation"
    >
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.header}>
          <h3>{title}</h3>
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
