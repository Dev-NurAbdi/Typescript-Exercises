import { useState } from "react";

interface User {
  username: string;
  email: string;
}

interface Todo {
  id: number;
  task: string;
  done: boolean;
}

function App() {
  // Counter State
  const [count, setCount] = useState<number>(0);
  // User State
  const [date, setDate] = useState<User | null>(null);
  // Todo State
  const [todos, setTodos] = useState<Todo[]>([]);
  // Add Todo Function
  const addTodo = () => {
    const newTodo: Todo = {
      id: Date.now(),
      task: "Learn TypeScript",
      done: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };
  return (
    <>

      {/* Counter */}
      <section>
        <h1>Counter</h1>
        <button onClick={() => setCount(count + 1)}>Increment +</button>
        <button onClick={() => setCount(count - 1)}>Decrement -</button>
        <p>{count}</p>
      </section>
      <hr />


      {/* User Information */}
      <section>
        <h1>User Information</h1>
        <button
          onClick={() =>
            setDate({
              username: "Nur Abdi",
              email: "Nur@gmail.com",
            })
          }
        >
          View User Information
        </button>
        <button onClick={() => setDate(null)}>Clear User Information</button>
        {date && (
          <div>
            <p>{date.username}</p>
            <p>{date.email}</p>
          </div>
        )}
      </section>

      <hr />


      {/* Todo List */}
      <section>
        <h1>My Todo List</h1>
        <button onClick={addTodo}>Add Todo</button>
        {todos.map((todo) => (
          <div key={todo.id}>
            <p>{todo.task}</p>
            <p>{todo.done ? "Completed" : "Pending"}</p>
          </div>
        ))}
      </section>
    </>
  );
}

export default App;
