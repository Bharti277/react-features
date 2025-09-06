import React from "react";
import hoc from "./hoc/HigherOrder";

const Users = ({ data }) => {
  return (
    <div>
      <h2>Users Welcomes you!</h2>

      {data.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
        </div>
      ))}
    </div>
  );
};

const EnhancedUsers = hoc("Users", Users, "users");
export default EnhancedUsers;
