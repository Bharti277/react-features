import "./App.css";
import React, { Suspense } from "react";
import Home from "./components/Home";
import MultipleArrayFn from "./multipleArrayFn";
import DataFromHook from "./components/DataFromHook";
import AsyncAwait from "./asyncAwait";
import SearchFilter from "./components/SearchFilter";
// import Posts from "./Posts";
// import Users from "./Users";
const Posts = React.lazy(() => import("./Posts"));
const Users = React.lazy(() => import("./Users"));
function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Posts />
        <hr />
        <Users />
        <Home />
        <MultipleArrayFn />
        <DataFromHook />
        <AsyncAwait />
        <SearchFilter />
      </Suspense>
    </>
  );
}

export default App;
