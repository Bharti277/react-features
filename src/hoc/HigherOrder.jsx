import React from "react";

const HigherOrder = (title, Component, req) => {
  const api = `https://jsonplaceholder.typicode.com/${req}`;
  return function HOC() {
    const [data, setData] = React.useState([]);

    const fetchData = async () => {
      try {
        const response = await fetch(api);
        const data = await response.json();
        console.log(data, "users");

        setData(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    React.useEffect(() => {
      fetchData();
    }, []);

    return (
      <div>
        <h2>{title}</h2>
        <Component data={data} />
      </div>
    );
  };
};

export default HigherOrder;
