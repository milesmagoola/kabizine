export default function QueryParameters(app: {
  get: (arg0: string, arg1: (req: any, res: any) => void) => void;
}) {
  const calculator = (
    req: { query: { a: any; b: any; operation: any } },
    res: { send: (arg0: string) => void },
  ) => {
    const { a, b, operation } = req.query;
    let result = 0;
    //let result = "0";
    switch (operation) {
      case "add":
        result = parseInt(a) + parseInt(b);
        break;
      case "subtract":
        result = parseInt(a) - parseInt(b);
        break;
      case "multiply":
        result = parseInt(a) * parseInt(b);
        break;
      case "divide":
        result = parseInt(a) / parseInt(b);
        break;
      default:
      //result = "Invalid operation";
    }
    res.send(result.toString());
  };
  app.get("/lab5/calculator", calculator);
}
