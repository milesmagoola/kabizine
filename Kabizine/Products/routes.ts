import type { Express, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

export default function ProductRoutes(app: Express, db: any) {
  const findAllProducts = (req: Request, res: Response) => {
    res.json(db.products);
  };
  const findProductById = (req: Request, res: Response) => {
    const product = db.products.find((p: any) => p._id === req.params.productId);
    if (!product) {
      res.sendStatus(404);
      return;
    }
    res.json(product);
  };
  const createProduct = (req: Request, res: Response) => {
    // TODO: only let ADMIN users add products (check the logged in user)
    const product = { campaignId: "f1", friend: false, ...req.body, _id: uuidv4() };
    db.products.push(product);
    res.json(product);
  };
  app.get("/api/products", findAllProducts);
  app.get("/api/products/:productId", findProductById);
  app.post("/api/products", createProduct);
}
