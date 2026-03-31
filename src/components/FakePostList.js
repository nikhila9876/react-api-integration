import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchPosts = () => {
    axios.get("https://dummyjson.com/posts")
      .then((res) => setPosts(res.data.posts))
      .catch(() => alert("Error fetching posts"));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filtered = posts.filter(p =>
    filter ? p.userId == filter : true
  );

  return (
    <div>
      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>Refresh</button>

      <br /><br />

      {/* Dropdown filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
      </select>

      {filtered.map((p) => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;