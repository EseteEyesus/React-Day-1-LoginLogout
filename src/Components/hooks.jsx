import React, { useState } from "react";

function Hooks() {
  const [count, setCount] = useState(0); // useState to store count value
  const [person, setperson] = useState({
    name: "ebo",
    age: "21",
    dep: "cs",
  });
  const Increment = () => {
    setCount((count) => count + 1);
  };
  const sewu = () => {
    setperson((person) => ({
      ...person,
      name: "kido",
      age:"24"
    }))
}
  return (
    <>
      <h2>{ count}</h2>
      <h1 onClick={Increment}> Add</h1>
      <h1>Name:{ person.name}</h1>
      <h2>Age :{ person.age}</h2>
      <h3>Dep :{ person.dep}</h3>
      <button onClick={sewu}>change dep</button>
    </>
  );
}

export default Hooks;
