type UserRole = "admin" | "editor" | "viewer";
type User = {
  id: number | string;
  name: string;
  role: UserRole;
};
const user1: User = {
  id: 1,
  name: "Akanksha",
  role: "admin"
};

const user2: User = {
  id: "2",
  name: "Rahul",
  role: "viewer"
};
// const user3: User = {
//   id: 3,
//   name: "Priya",
//   //role: "manager"
// };
