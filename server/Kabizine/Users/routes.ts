import type { Express, Request, Response } from "express";
import UsersDao from "./dao";

const INVITE_CODE = process.env.INVITE_CODE || "kabilito";

const withoutPassword = (user: any) => {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
};

export default function UserRoutes(app: Express, db: any) {
  const dao = UsersDao(db);
  let currentUser: any = null;

  const signin = (req: Request, res: Response) => {
    const { username, password } = req.body;
    currentUser = dao.findUserByCredentials(username, password);
    if (!currentUser) {
      res.status(401).json({ message: "Wrong username or password" });
      return;
    }
    res.json(withoutPassword(currentUser));
  };

  const signup = (req: Request, res: Response) => {
    const { username, password, favoriteColor, favoriteImage, inviteCode } =
      req.body;
    if (!username || !password) {
      res.status(400).json({ message: "Username and password required" });
      return;
    }
    if (dao.findUserByUsername(username)) {
      res.status(400).json({ message: "Username already in use" });
      return;
    }
    const role =
      inviteCode && inviteCode === INVITE_CODE ? "CREATIVE" : "FRIEND";
    currentUser = dao.createUser({
      username,
      password,
      role,
      favoriteColor: favoriteColor || "#F66B26",
      favoriteImage: favoriteImage || "",
      joined: new Date().toISOString().slice(0, 10),
      badges: [],
      causes: [],
    });
    res.json(withoutPassword(currentUser));
  };

  const signout = (req: Request, res: Response) => {
    currentUser = null;
    res.sendStatus(200);
  };

  const profile = (req: Request, res: Response) => {
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(withoutPassword(currentUser));
  };

  const findUserById = (req: Request, res: Response) => {
    const user = dao.findUserById(req.params.userId as string);
    if (!user) {
      res.sendStatus(404);
      return;
    }
    res.json(withoutPassword(user));
  };

  const updateUser = (req: Request, res: Response) => {
    const userId = req.params.userId as string;
    if (!currentUser || currentUser._id !== userId) {
      res.sendStatus(403);
      return;
    }
    const { role, _id, ...updates } = req.body;
    currentUser = dao.updateUser(userId, updates);
    res.json(withoutPassword(currentUser));
  };

  const home = (req: Request, res: Response) => {
    const byDate = (a: any, b: any) => b.date.localeCompare(a.date);
    const donations = [...db.donations].sort(byDate);
    res.json({
      latestIssue: db.issues[0],
      newestMember: withoutPassword(dao.findNewestUser()),
      latestDonation: donations[0],
      myLatestDonation: currentUser
        ? donations.find((d: any) => d.userId === currentUser._id) || null
        : null,
    });
  };

  const subscribe = (req: Request, res: Response) => {
    // bookmarked- save the email somewhere
    res.json({
      message: "Thank you for subscribing to the KABIZINE newsletter!",
      email: req.body.email,
    });
  };

  app.post("/api/users/signin", signin);
  app.post("/api/users/signup", signup);
  app.post("/api/users/signout", signout);
  app.get("/api/users/profile", profile);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.get("/api/home", home);
  app.post("/api/newsletter", subscribe);
}
