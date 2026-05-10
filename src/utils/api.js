import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
});

export async function fetchPosts() {
  const [postsResponse, usersResponse] = await Promise.all([
    apiClient.get("/posts?_limit=10"),
    apiClient.get("/users"),
  ]);

  const usersById = usersResponse.data.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {});

  return postsResponse.data.map((post) => ({
    id: post.id,
    author: {
      name: usersById[post.userId]?.name || "Unknown user",
      avatar: `https://i.pravatar.cc/150?img=${post.userId + 10}`,
    },
    time: "Recently",
    content: post.body,
    image: `https://picsum.photos/seed/${post.id}/900/500`,
    likes: 20 + (post.id % 30),
    comments: [],
  }));
}

export async function fetchUsers() {
  const response = await apiClient.get("/users");
  return response.data;
}

/** Map JSONPlaceholder user → dashboard profile shape (consistent avatars & stats). */
export function mapApiUserToProfile(apiUser) {
  const isPublic = apiUser.id % 2 === 0;

  return {
    id: apiUser.id,
    name: apiUser.name,
    username: apiUser.username,
    email: apiUser.email,
    avatar: `https://i.pravatar.cc/150?img=${(apiUser.id % 70) + 1}`,
    bio: [
      apiUser.company?.catchPhrase,
      apiUser.company?.name,
      apiUser.website,
    ]
      .filter(Boolean)
      .join(" · "),
    posts: 12 + ((apiUser.id * 3) % 80),
    followers: `${((apiUser.id * 17) % 50) + 1}K`,
    following: 80 + ((apiUser.id * 11) % 200),
    isPublic,
  };
}

export async function fetchUserById(id) {
  const response = await apiClient.get(`/users/${id}`);
  return mapApiUserToProfile(response.data);
}
