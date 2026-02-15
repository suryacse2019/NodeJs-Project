require('dotenv/config');
const db = require("./db");
const { usersTable } = require("./drizzle/schema");

 

async function getAllUsers() {
  const users = await db.select().from(usersTable);
  console.log("Users in DB", users);
  return users;
}

getAllUsers();


// async function createUser({ id, name, email }) {
//   await db.insert(usersTable).values({
//     id,
//     name,
//     email,
//   });

//   console.log("User created:", { id, name, email });
// }

// create users
// createUser({ id: 1, name: "Piyush", email: "piyush@example.com" });
// createUser({ id: 2, name: "Hitesh", email: "hitesh@example.com" });
// createUser({ id: 3, name: "Suraj", email: "suraj@example.com" });