const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const module = {
  id: 1,
  name: "NodeJS Module",
  description: "Create a NodeJS server with ExpressJS",
  course: "CS 4550",
};

export default function WorkingWithRemoteObjects(app: { get: any }) {
  const getAssignment = (
    req: any,
    res: {
      json: (arg0: {
        id: number;
        title: string;
        description: string;
        due: string;
        completed: boolean;
        score: number;
      }) => void;
    },
  ) => {
    res.json(assignment);
  };
  app.get("/lab5/assignment", getAssignment);

  const getAssignmentTitle = (
    req: any,
    res: { json: (arg0: string) => void },
  ) => {
    res.json(assignment.title);
  };
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment", getAssignment);

  const setAssignmentTitle = (
    req: { params: { newTitle: any } },
    res: {
      json: (arg0: {
        id: number;
        title: string;
        description: string;
        due: string;
        completed: boolean;
        score: number;
      }) => void;
    },
  ) => {
    const { newTitle } = req.params;
    assignment.title = newTitle;
    res.json(assignment);
  };
  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);

  const getModule = (
    req: any,
    res: {
      json: (arg0: {
        id: number;
        name: string;
        description: string;
        course: string;
      }) => void;
    },
  ) => {
    res.json(module);
  };
  app.get("/lab5/module", getModule);

  const getModuleName = (req: any, res: { json: (arg0: string) => void }) => {
    res.json(module.name);
  };
  app.get("/lab5/module/name", getModuleName);

  const setModuleName = (
    req: { params: { newName: any } },
    res: {
      json: (arg0: {
        id: number;
        name: string;
        description: string;
        course: string;
      }) => void;
    },
  ) => {
    const { newName } = req.params;
    module.name = newName;
    res.json(module);
  };
  app.get("/lab5/module/name/:newName", setModuleName);
}
