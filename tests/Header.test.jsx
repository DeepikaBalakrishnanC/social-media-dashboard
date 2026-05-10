import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test } from "vitest";
import Header from "../src/components/Header/Header";
import { ThemeProvider } from "../src/theme/ThemeContext";

test("renders header navigation links", () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </ThemeProvider>
  );

  expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /notifications/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /messages/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /profile/i })).toBeInTheDocument();
});
