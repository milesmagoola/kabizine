import type { Express, Request, Response } from "express";
import crypto from "node:crypto";
import UsersDao from "./dao";

// stateless signed cookie
const SECRET = process.env.SESSION_SECRET || "kabizine-dev-secret";
const COOKIE = "kz_session";
const PROD = process.env.NODE_ENV === "production";
const sign = (id: string) =>
  crypto.createHmac("sha256", SECRET).update(id).digest("hex");
export const readSessionId = (req: Request): string | null => {
  const raw = (req.headers.cookie || "")
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return null;
  const [id, sig] = decodeURIComponent(raw.slice(COOKIE.length + 1)).split(".");
  if (!id || !sig) return null;
  const expected = sign(id);
  return sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
    ? id
    : null;
};
const setSession = (res: Response, id: string) =>
  res.cookie(COOKIE, `${id}.${sign(id)}`, {
    httpOnly: true,
    sameSite: PROD ? "none" : "lax",
    secure: PROD,
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });

const INVITE_CODE = process.env.INVITE_CODE || "kabilito";

const withoutPassword = (user: any) => {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
};

export default function UserRoutes(app: Express, db: any) {
  const dao = UsersDao(db);
  const getCurrentUser = (req: Request) => {
    const id = readSessionId(req);
    return id ? dao.findUserById(id) : null;
  };

  const signin = (req: Request, res: Response) => {
    const { username, password } = req.body;
    const currentUser = dao.findUserByCredentials(username, password);
    if (!currentUser) {
      res.status(401).json({ message: "Wrong username or password" });
      return;
    }
    setSession(res, currentUser._id);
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
    const currentUser = dao.createUser({
      username,
      password,
      role,
      favoriteColor: favoriteColor || "#F66B26",
      favoriteImage: favoriteImage || "",
      joined: new Date().toISOString().slice(0, 10),
      badges: [],
      causes: [],
    });
    setSession(res, currentUser._id);
    res.json(withoutPassword(currentUser));
  };

  const signout = (req: Request, res: Response) => {
    res.clearCookie(COOKIE, { sameSite: PROD ? "none" : "lax", secure: PROD });
    res.sendStatus(200);
  };

  const profile = (req: Request, res: Response) => {
    const currentUser = getCurrentUser(req);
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
    const currentUser = getCurrentUser(req);
    if (!currentUser) {
      res.status(401).json({ message: "Please log in again" });
      return;
    }
    if (currentUser._id !== userId) {
      res.sendStatus(403);
      return;
    }
    const { role, _id, joined, badges, causes, ...updates } = req.body;
    if (
      typeof updates.favoriteImage === "string" &&
      updates.favoriteImage.startsWith("data:") &&
      !/^data:image\/(png|jpe?g|gif|webp);base64,/.test(updates.favoriteImage)
    ) {
      res.status(400).json({ message: "Unsupported image type" });
      return;
    }
    res.json(withoutPassword(dao.updateUser(userId, updates)));
  };

  const deleteUser = (req: Request, res: Response) => {
    const currentUser = getCurrentUser(req);
    const userId = req.params.userId as string;
    if (!currentUser) {
      res.status(401).json({ message: "Please log in again" });
      return;
    }
    // users may delete their own account; admins may delete anyone
    if (currentUser._id !== userId && currentUser.role !== "ADMIN") {
      res.sendStatus(403);
      return;
    }
    if (!dao.deleteUser(userId)) {
      res.sendStatus(404);
      return;
    }
    if (currentUser._id === userId) {
      res.clearCookie(COOKIE, { sameSite: PROD ? "none" : "lax", secure: PROD });
    }
    res.sendStatus(204);
  };

  const home = (req: Request, res: Response) => {
    const currentUser = getCurrentUser(req);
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
  app.delete("/api/users/:userId", deleteUser);
  app.get("/api/home", home);
  app.post("/api/newsletter", subscribe);
}
