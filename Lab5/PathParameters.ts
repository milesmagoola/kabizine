export default function PathParameters(app: {
  get: (
    arg0: string,
    arg1: { (req: any, res: any): void; (req: any, res: any): void },
  ) => void;
}) {
  const add = (
    req: { params: { a: any; b: any } },
    res: { send: (arg0: string) => void },
  ) => {
    const { a, b } = req.params;
    const sum = parseInt(a) + parseInt(b);
    res.send(sum.toString());
  };
  const subtract = (
    req: { params: { a: any; b: any } },
    res: { send: (arg0: string) => void },
  ) => {
    const { a, b } = req.params;
    res.send((parseInt(a) - parseInt(b)).toString());
  };

  const multiply = (
    req: { params: { a: any; b: any } },
    res: { send: (arg0: string) => void },
  ) => {
    const { a, b } = req.params;
    const product = parseInt(a) * parseInt(b);
    res.send(product.toString());
  };
  const divide = (
    req: { params: { a: any; b: any } },
    res: { send: (arg0: string) => void },
  ) => {
    const { a, b } = req.params;
    res.send((parseInt(a) / parseInt(b)).toString());
  };

  app.get("/lab5/add/:a/:b", add);
  app.get("/lab5/subtract/:a/:b", subtract);
  app.get("/lab5/multiply/:a/:b", multiply);
  app.get("/lab5/divide/:a/:b", divide);
}
