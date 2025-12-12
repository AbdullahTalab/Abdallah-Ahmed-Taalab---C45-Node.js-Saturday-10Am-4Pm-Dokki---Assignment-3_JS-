// // ===============================================================================================[PART 2-1 ]

// const http = require("http");
// const fs = require("fs");
// const readline = require("readline");

// const server = http.createServer((req, res) => {
//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", async () => {
//       const newUser = JSON.parse(body);

//       const rl = readline.createInterface({
//         input: fs.createReadStream("users.json"),
//         crlfDelay: Infinity,
//       });

//       let emailExists = false;

//       for await (const line of rl) {
//         const user = JSON.parse(line);
//         if (user.email === newUser.email) {
//           emailExists = true;
//           break;
//         }
//       }

//       if (emailExists) {
//         res.writeHead(200, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "Email already exists." }));
//       }

//       fs.appendFileSync("users.json", JSON.stringify(newUser) + "\n");

//       res.writeHead(200, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//   } else {
//     res.writeHead(404, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ message: "Route not found" }));
//   }
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

// // ===============================================================================================[PART 2-2 ]

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "user.json");

// function readUsersFile() {
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data);
// }

// function writeUsersFile(data) {
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
// }

// const server = http.createServer((req, res) => {
//   if (req.method === "PATCH " && req.url.startsWith("/user/")) {
//     const id = req.url.split("/")[2];
//     let body = "";
//     req.on("data", (chunk) => {
//       body += chunk;
//     });
//     req.on("end", () => {
//       const updateData = JSON.parse(body);
//       const users = readUsersFile();

//       const userIndex = users.findIndex((u) => u.id == id);

//       if (userIndex === -1) {
//         res.writeHead(404, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "User ID not found" }));
//       }
//       users[userIndex] = { ...users[userIndex], ...updateData };
//       writeUsersFile(users);

//       res.writeHead(200, { "content-type": "application/json" });

//       return res.end(JSON.stringify({ message: "User updated successfully " }));
//     });
//     return;
//   }
//   res.writeHead(404, { "content-type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

// // ===============================================================================================[PART 2-3 ]

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "user.json");

// function readUsersFile() {
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data);
// }

// function writeUsersFile(data) {
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
// }

// const server = http.createServer((req, res) => {
//   console.log(req.method, req.url);
//   if (req.method === "DELETE" && req.url.startsWith("/user/")) {
//     const id = req.url.split("/")[2];
//     const users = readUsersFile();

//     const userIndex = users.findIndex((n) => u.id == id);

//     if (userIndex === -1) {
//       res.writeHead(400, { "content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found" }));
//     }
//     users.splice(userIndex, 1);
//     writeUsersFile(users);

//     res.writeHead(200, { "content-type": "application/json" });
//     return res.end(JSON.stringify({ message: "User deleted successfully" }));
//   }

//   res.writeHead(404, { "content-type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found " }));
// });
// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

// // ===============================================================================================[PART 2-4 ]

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "user.json");

// function readUsersFile() {
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data);
// }

// const server = http.createServer((req, res) => {
//   if (req.method === "GET" && req.url === "/user") {
//     const users = readUsersFile();
//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify(users));
//   }

//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

// // ===============================================================================================[PART 2-5 ]

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "user.json");

// function readUsersFile() {
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data);
// }

// const server = http.createServer((req, res) => {
//   console.log(req.method, req.url);

//   if (req.method === "GET" && req.url.startsWith("/user/")) {
//     const id = req.url.split("/")[2];
//     const users = readUsersFile();

//     const user = users.find((u) => u.id == id);

//     if (!user) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User not found." }));
//     }

//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify([user]));
//   }

//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
