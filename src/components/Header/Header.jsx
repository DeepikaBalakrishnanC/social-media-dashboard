import { NavLink } from "react-router-dom";
import { useTheme } from "../../theme/ThemeContext";
import Button from "../common/Button/Button";
import styles from "./Header.module.css";

function Header({ searchTerm = "", onSearchChange }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>

      <div className={styles.logo}>
        SocialHub
      </div>

      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search posts or users..."
          value={searchTerm}
          onChange={(event) => onSearchChange?.(event.target.value)}
        />
      </div>

      <nav className={styles.nav}>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/profiles">People</NavLink>
        <NavLink to="/public-profiles">Public</NavLink>
        <NavLink to="/notifications">Notifications</NavLink>
        <NavLink to="/messages">Messages</NavLink>
        <NavLink to="/profile">Profile</NavLink>

      </nav>

      <Button
        variant="secondary"
        onClick={toggleTheme}
      >
        {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </Button>

    </header>
  );
}

export default Header;