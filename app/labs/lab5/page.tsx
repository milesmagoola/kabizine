import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import WorkingWithRemoteObjectsAsynchronously from "./WorkingWithRemoteObjectsAsync";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <a id="wd-welcome-link" href="http://localhost:4000/lab5/welcome">
        Welcome
      </a>
      <WorkingWithRemoteObjects />
      <WorkingWithRemoteArrays />
      <WorkingWithRemoteObjectsAsynchronously />
    </div>
  );
}
