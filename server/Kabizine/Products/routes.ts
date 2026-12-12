import type { Express, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { readSessionId } from "../Users/routes";

export default function ProductRoutes(app: Express, db: any) {
  const findAllProducts = (req: Request, res: Response) => {
    res.json(db.products);
  };
  const findProductById = (req: Request, res: Response) => {
    const product = db.products.find(
      (p: any) => p._id === req.params.productId,
    );
    if (!product) {
      res.sendStatus(404);
      return;
    }
    res.json(product);
  };
  const createProduct = (req: Request, res: Response) => {
    // only ADMIN and CREATIVE accounts may add products
    const userId = readSessionId(req);
    const user = db.users.find((u: any) => u._id === userId);
    if (!user) {
      res.status(401).json({ message: "Please log in" });
      return;
    }
    if (user.role !== "ADMIN" && user.role !== "CREATIVE") {
      res.sendStatus(403);
      return;
    }
    const product = { friend: false, ...req.body, _id: uuidv4() };
    db.products.push(product);
    res.json(product);
  };
  const deleteProduct = (req: Request, res: Response) => {
    const user = db.users.find((u: any) => u._id === readSessionId(req));
    if (!user) {
      res.status(401).json({ message: "Please log in" });
      return;
    }
    if (user.role !== "ADMIN") {
      res.sendStatus(403);
      return;
    }
    const index = db.products.findIndex(
      (p: any) => p._id === req.params.productId,
    );
    if (index < 0) {
      res.sendStatus(404);
      return;
    }
    db.products.splice(index, 1);
    res.sendStatus(204);
  };
  app.get("/api/products", findAllProducts);
  app.get("/api/products/:productId", findProductById);
  app.post("/api/products", createProduct);
  app.delete("/api/products/:productId", deleteProduct);
}
