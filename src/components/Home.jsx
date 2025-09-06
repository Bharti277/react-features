import React, { useEffect } from "react";
import { getUsers } from "../helpers/getAllUser";
import { addTwoNumber, multiplyTwoNumber } from "../helpers/addTwoNumber";

const Home = () => {
  const [num, setNum] = React.useState(0);
  const addTwoNumberHelper = () => {
    let sum = addTwoNumber(3, 5);
    setNum(sum);
    console.log(sum, "sum");
  };

  const getHelpersData = async () => {
    let data = await getUsers("users");
    console.log(data, "helper");
  };

  useEffect(() => {
    getHelpersData();
  }, []);

  const multiplyTwoNumberHelper = () => {
    let multiply = multiplyTwoNumber(3, 5);
    console.log(multiply, "multiply");
  };
  return (
    <div>
      {num}
      <button onClick={addTwoNumberHelper}>add number</button>
      <button onClick={multiplyTwoNumberHelper}>multiply numer</button>
    </div>
  );
};

export default Home;
