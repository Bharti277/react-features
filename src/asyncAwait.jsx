import React, { useEffect } from "react";

const AsyncAwait = () => {
  const promiseFn = () => {
    let friend = new Promise((resolve, reject) => {
      let chocolate = true;
      if (chocolate) {
        resolve("i have chocolate");
      } else {
        reject("i dont have chocolate");
      }
    });
    friend
      .then((resolve) => console.log("resolve", resolve))
      .catch((reject) => console.log("reject", reject));
  };

  useEffect(() => {
    promiseFn();
  }, []);
  return <div>AsyncAwait</div>;
};

export default AsyncAwait;
