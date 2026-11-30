import UsersDao from "./Dao";
export default function UserRoutes(
  app: {
    post: (
      arg0: string,
      arg1: {
        (req: any, res: any): void;
        (req: any, res: any): void;
        (req: any, res: any): void;
      },
    ) => void;
    get: (arg0: string, arg1: (req: any, res: any) => void) => void;
  },
  db: any,
) {
  const dao = UsersDao(db);
  let currentUser = null;
  const signin = (
    req: { body: { username: any; password: any } },
    res: { json: (arg0: any) => void },
  ) => {
    const { username, password } = req.body;
    currentUser = dao.findUserByCredentials(username, password);
    res.json(currentUser);
  };
  app.post("/api/users/signin", signin);
  const signout = (req: any, res: any) => {};
  const profile = (req: any, res: any) => {};
  const signup = (
    req: { body: { username: any } },
    res: {
      status: (arg0: number) => {
        (): any;
        new (): any;
        json: { (arg0: { message: string }): void; new (): any };
      };
      json: (arg0: any) => void;
    },
  ) => {
    const user = dao.findUserByUsername(req.body.username);
    if (user) {
      res.status(400).json({ message: "Username already in use" });
      return;
    }
    currentUser = dao.createUser(req.body);
    res.json(currentUser);
  };
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.get("/api/users/profile", profile);
}
