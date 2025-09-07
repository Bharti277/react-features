import React, { useEffect, useState } from "react";
import "./SearchFilter.css";

const SearchFilter = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");

  const getUsers = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users`
      );
      const data = await response.json();
      console.log(data, "search filter data");
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {
    if (search) {
      const interval = setTimeout(() => {
        setFilteredUsers(
          users.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase())
          )
        );
      }, 2000);
      return () => clearTimeout(interval);
    } else {
      setFilteredUsers(users);
    }
  }, [search, users]);

  return (
    <>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="search-filter">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card">
            {user.name}
          </div>
        ))}
      </div>
    </>
  );
};

export default SearchFilter;
