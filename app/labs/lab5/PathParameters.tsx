//import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
//const [a, setA] = useState("34");
//const [b, setB] = useState("23");
const a = 34;
const b = 23;
<a id="wd-path-parameter-add" href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
  Add {a} + {b}
</a>;
<a
  id="wd-path-parameter-subtract"
  href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
>
  Subtract {a} - {b}
</a>;
<a
  id="wd-path-parameter-multiply"
  href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
>
  Multiply {a} * {b}
</a>;
<a id="wd-path-parameter-divide" href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
  Divide {a} / {b}
</a>;
