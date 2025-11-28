import React from "react";
import Todo from "./components/Todo";

function App() {
  return (
    <div>
      <h1>My Todos</h1>
      <Todo title="Learn React Basics" />
      <Todo title="Master JavaScript" />
      <Todo title="Practice Coding Daily" />
    </div>
  );
}

export default App;
