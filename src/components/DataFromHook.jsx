import React from "react";
import useData from "../hooks/usejsonplaceholerHook";

const DataFromHook = () => {
  let { users, posts } = useData();
  console.log(users, "users from hook");

  return <div>DataFromHook</div>;
};

export default DataFromHook;
