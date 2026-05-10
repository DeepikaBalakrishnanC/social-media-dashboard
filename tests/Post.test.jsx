import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Post from "../src/components/Post/Post";

const post = {
  id: 1,
  author: { name: "Deepika", avatar: "https://i.pravatar.cc/150?img=5" },
  time: "now",
  content: "Testing post component",
  image: "",
  likes: 10,
  comments: [],
};

test("likes can be toggled", async () => {
  const user = userEvent.setup();
  render(<Post post={post} />);

  const likeButton = screen.getByRole("button", { name: /10 likes/i });
  await user.click(likeButton);

  expect(screen.getByRole("button", { name: /11 likes/i })).toBeInTheDocument();
});
