let todos = [
  {
    id: 1,
    title: "Task 1",
    completed: false,
    description: "This is the first task",
  },
  {
    id: 2,
    title: "Task 2",
    completed: true,
    description: "This is the second task",
  },
  {
    id: 3,
    title: "Task 3",
    completed: false,
    description: "This is the third task",
  },
  {
    id: 4,
    title: "Task 4",
    completed: true,
    description: "This is the fourth task",
  },
];

const getTodos = (
  req: { query: { completed: any } },
  res: {
    json: (
      arg0: {
        id: number;
        title: string;
        completed: boolean;
        description: string;
      }[],
    ) => void;
  },
) => {
  const { completed } = req.query;
  if (completed !== undefined) {
    const completedBool = completed === "true";
    res.json(todos.filter((t) => t.completed === completedBool));
    return;
  }
  res.json(todos);
};

const getTodoById = (
  req: { params: { id: any } },
  res: {
    json: (
      arg0:
        | { id: number; title: string; completed: boolean; description: string }
        | undefined,
    ) => void;
  },
) => {
  const { id } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));
  res.json(todo);
};

const createNewTodo = (
  req: any,
  res: {
    json: (
      arg0: {
        id: number;
        title: string;
        completed: boolean;
        description: string;
      }[],
    ) => void;
  },
) => {
  const newTodo = {
    id: new Date().getTime(),
    title: "New Task",
    completed: false,
    description: "This is a new task",
  };
  todos.push(newTodo);
  res.json(todos);
};

const removeTodo = (
  req: { params: { id: any } },
  res: {
    json: (
      arg0: {
        id: number;
        title: string;
        completed: boolean;
        description: string;
      }[],
    ) => void;
  },
) => {
  const { id } = req.params;
  const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
  todos.splice(todoIndex, 1);
  res.json(todos);
};

const updateTodoTitle = (
  req: { params: { id: any; title: any } },
  res: {
    json: (arg0: { id: number; title: string; completed: boolean }[]) => void;
  },
) => {
  const { id, title } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));
  if (todo !== undefined) {
    todo.title = title;
    res.json(todos);
  }
};

const updateTodoCompleted = (
  req: { params: { id: any; completed: any } },
  res: {
    json: (arg0: { id: number; title: string; completed: boolean }[]) => void;
  },
) => {
  const { id, completed } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));
  if (todo !== undefined) {
    todo.completed = completed === "true";
    res.json(todos);
  }
};

const updateTodoDescription = (
  req: { params: { id: any; description: any } },
  res: {
    json: (arg0: { id: number; title: string; completed: boolean }[]) => void;
  },
) => {
  const { id, description } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));
  if (todo !== undefined) {
    todo.description = description;
    res.json(todos);
  }
};

const postNewTodo = (
  req: { body: any },
  res: { json: (arg0: any) => void },
) => {
  const newTodo = { ...req.body, id: new Date().getTime() };
  todos.push(newTodo);
  res.json(newTodo);
};

const deleteTodo = (
  req: { params: { id: any } },
  res: {
    status: (arg0: number) => {
      (): any;
      new (): any;
      json: { (arg0: { message: string }): void; new (): any };
    };
    sendStatus: (arg0: number) => void;
  },
) => {
  const { id } = req.params;
  const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
  if (todoIndex === -1) {
    res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
    return;
  }
  todos.splice(todoIndex, 1);
  res.sendStatus(200);
};
const updateTodo = (
  req: { params: { id: any }; body: any },
  res: {
    status: (arg0: number) => {
      (): any;
      new (): any;
      json: { (arg0: { message: string }): void; new (): any };
    };
    sendStatus: (arg0: number) => void;
  },
) => {
  const { id } = req.params;
  const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
  if (todoIndex === -1) {
    res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
    return;
  }
  todos = todos.map((t) => (t.id === parseInt(id) ? { ...t, ...req.body } : t));
  res.sendStatus(200);
};

export default function WorkingWithRemoteArrays(app: {
  [x: string]: any;
  get: (
    arg0: string,
    arg1: {
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
      (req: any, res: any): void;
    },
  ) => void;
}) {
  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos/:id", getTodoById);
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id", getTodoById);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);
  app.get("/lab5/todos/create", createNewTodo);
  app.post("/lab5/todos", postNewTodo);
  app.delete("/lab5/todos/:id", deleteTodo);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.put("/lab5/todos/:id", updateTodo);
}
