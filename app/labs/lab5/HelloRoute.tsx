import { useEffect, useState } from "react";
import * as client from "./client";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  const fetchHello = async () => {
    const response = await fetch("/api/lab5/hello");
    const data = await response.json();
    setHello(data);
  };

  return useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchHello();
  }, []);
}
