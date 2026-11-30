"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import { FaTrash } from "react-icons/fa6";
import { FaPencilAlt, FaPlusCircle } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;

  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAssignment();
  }, []);

  const [todos, setTodos] = useState([]);
  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTodos();
  }, []);

  const removeTodo = async (todo) => {
    setTodos(await client.removeTodo(todo));
  };

  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };

  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };

  const editTodo = (todo) => {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)),
    );
  };
  const updateTodo = async (todo) => {
    await client.updateTodo(todo);
    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
  };

  const [errorMessage, setErrorMessage] = useState(null);
  const deleteTodo = async (todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
    } catch (error) {
      setErrorMessage(error.response.data.message);
    }
  };

  return (
    <>
      <h4>Assignment</h4>
      <a
        id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment`}
      >
        Get Assignment
      </a>
      <a
        id="wd-retrieve-assignment-title"
        href={`${HTTP_SERVER}/lab5/assignment/title`}
      >
        Get Title
      </a>
      <a
        id="wd-update-assignment-title"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
      <input
        id="wd-assignment-title"
        value={assignment.title}
        onChange={() => updateTitle()}
      />

      {todos.map((todo) => (
        <li key={todo.id}>
          <input type="checkbox" defaultChecked={todo.completed} />
          <span className={todo.completed ? "line-through" : ""}>
            {todo.title}
          </span>
          <FaTrash
            onClick={() => removeTodo(todo)}
            id="wd-remove-todo"
            className="cursor-pointer text-red-600"
          />
          <FaPlusCircle
            onClick={createNewTodo}
            id="wd-create-todo"
            className="cursor-pointer text-green-600"
          />
          <FaPlusCircle
            onClick={postNewTodo}
            id="wd-post-todo"
            className="cursor-pointer text-blue-600"
          />
          <TiDelete
            onClick={() => deleteTodo(todo)}
            id="wd-delete-todo"
            className="cursor-pointer text-2xl text-red-600"
          />
          <FaPencilAlt
            onClick={() => editTodo(todo)}
            className="cursor-pointer text-blue-600"
          />
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={(e) =>
              updateTodo({ ...todo, completed: e.target.checked })
            }
          />
        </li>
      ))}

      {errorMessage && (
        <p
          id="wd-todo-error-message"
          className="rounded bg-red-100 px-3 py-2 text-red-800"
        >
          {errorMessage}
        </p>
      )}
    </>
  );
}
