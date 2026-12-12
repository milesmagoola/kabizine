import { v4 as uuidv4 } from "uuid";

export default function UsersDao(db: any) {
  const findUserByCredentials = (username: string, password: string) =>
    db.users.find(
      (user: any) => user.username === username && user.password === password,
    );
  const findUserByUsername = (username: string) =>
    db.users.find((user: any) => user.username === username);
  const findUserById = (userId: string) =>
    db.users.find((user: any) => user._id === userId);
  const findNewestUser = () =>
    [...db.users].sort((a: any, b: any) => b.joined.localeCompare(a.joined))[0];
  const createUser = (user: any) => {
    const newUser = { ...user, _id: uuidv4() };
    db.users.push(newUser);
    return newUser;
  };
  const updateUser = (userId: string, updates: any) => {
    const user = findUserById(userId);
    if (user) Object.assign(user, updates);
    return user;
  };
  const findAllUsers = () => db.users;
  const findUsersByRole = (role: string) =>
    db.users.filter((user: any) => user.role === role);
  const deleteUser = (userId: string) => {
    const index = db.users.findIndex((user: any) => user._id === userId);
    if (index < 0) return false;
    db.users.splice(index, 1);
    return true;
  };
  return {
    findAllUsers,
    findUsersByRole,
    deleteUser,
    findUserByCredentials,
    findUserByUsername,
    findUserById,
    findNewestUser,
    createUser,
    updateUser,
  };
}
