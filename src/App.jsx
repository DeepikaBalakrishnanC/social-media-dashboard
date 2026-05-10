import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home/Home";
import Messages from "./pages/Messages/Messages";
import Notifications from "./pages/Notifications/Notifications";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import Profiles from "./pages/Profiles/Profiles";
import { ThemeProvider } from "./theme/ThemeContext";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />
          <Route
            path="/profiles"
            element={
              <Profiles
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />
          <Route
            path="/public-profiles"
            element={
              <Profiles
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                publicOnly
              />
            }
          />
          <Route
            path="/profile/:userId"
            element={
              <ProfilePage
                onSearchChange={setSearchTerm}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <ProfilePage
                onSearchChange={setSearchTerm}
              />
            }
          />
          <Route
            path="/notifications"
            element={
              <Notifications
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />
          <Route
            path="/messages"
            element={
              <Messages
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;