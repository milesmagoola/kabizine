import { v4 as uuidv4 } from "uuid";

export default function UsersDao(db: { users: any }) {
  let { users } = db;
  const findUserByCredentials = (username: any, password: any) =>
    users.find(
      (user: { username: any; password: any }) =>
        user.username === username && user.password === password,
    );

  const createUser = (user: any) => {
    const newUser = { ...user, _id: uuidv4() };
    users = [...users, newUser];
    return newUser;
  };
  const findUserByUsername = (username: any) =>
    users.find((user: { username: any }) => user.username === username);

  return { findUserByCredentials, createUser, findUserByUsername };
}
