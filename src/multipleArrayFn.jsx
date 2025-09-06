import React, { useEffect } from "react";

const MultipleArrayFn = () => {
  const fnArray = [
    function fn(a, b) {
      return a + b;
    },
    function fn(a, b) {
      return a - b;
    },

    function fn(a, b) {
      return a * b;
    },

    function fn(a, b) {
      return a / b;
    },
  ];

  const mainFn = () => {
    let result = fnArray.map((fn) => fn(5, 50));
    console.log(result, "result");
  };

  useEffect(() => {
    mainFn();
  }, []);
  return <div>MultipleArrayFn</div>;
};

export default MultipleArrayFn;
