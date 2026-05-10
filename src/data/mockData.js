const posts = [
  {
    id: 1,

    author: {
      name: "Deepika",
      avatar: "https://i.pravatar.cc/150?img=5",
    },

    time: "2 hours ago",

    content:
      "Learning React and building amazing UI projects 🚀",

    image:
      "https://picsum.photos/600/400",

    likes: 120,
    comments: [
      { id: 1, text: "Awesome progress!" },
      { id: 2, text: "React looks great here." },
    ],
  },

  {
    id: 2,

    author: {
      name: "John",
      avatar: "https://i.pravatar.cc/150?img=8",
    },

    time: "5 hours ago",

    content:
      "Frontend development is fun with React.js ❤️",

    image:
      "https://picsum.photos/600/401",

    likes: 89,
    comments: [{ id: 3, text: "Totally agree!" }],
  },
];

export default posts;