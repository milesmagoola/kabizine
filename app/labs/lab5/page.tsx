import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import WorkingWithRemoteObjectsAsynchronously from "./WorkingWithRemoteObjectsAsync";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <a
        id="wd-welcome-link"
        href="https://github.com/milesmagoola/webdev-server/tree/A5"
      >
        Server Github
      </a>
      <a id="wd-welcome-link-2" href="https://webdev-server-rt4b.onrender.com">
        Server Render
      </a>
      <WorkingWithRemoteObjects />
      <WorkingWithRemoteArrays />
      <WorkingWithRemoteObjectsAsynchronously />
    </div>
  );
}
