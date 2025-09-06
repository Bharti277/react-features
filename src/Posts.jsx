import React from "react";
import hoc from "./hoc/HigherOrder";

const Posts = ({ data }) => {
  return (
    <div>
      <h2>Posts Welcomes you!</h2>
      {data.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
        </div>
      ))}
    </div>
  );
};

const EnhancedPosts = hoc("Posts", Posts, "posts");

export default EnhancedPosts;
