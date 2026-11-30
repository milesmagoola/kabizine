const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

const a = 34;
const b = 23;

<a
  id="wd-query-parameter-add"
  href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}
>
  Add {a} + {b}
</a>;
<a
  id="wd-query-parameter-subtract"
  href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}
>
  Subtract {a} - {b}
</a>;
<a
  id="wd-query-parameter-multiply"
  href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}
>
  Multiply {a} * {b}
</a>;
<a
  id="wd-query-parameter-divide"
  href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}
>
  Divide {a} / {b}
</a>;
