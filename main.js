// ===============================================================================================[1]
// const fs = require("fs");

// function readFileInChunks(path) {
//   const stream = fs.createReadStream(path, {
//     encoding: "utf-8",
//     highWaterMark: 16 * 1024,
//   });

//   stream.on("data", (chunk) => {
//     console.log("<<<<< New Chunk >>>>>");
//     console.log(chunk);
//   });

//   stream.on("end", () => {
//     console.log("Finished Reading File ");
//   });

//   stream.on("error", (err) => {
//     console.error("Error Reading File", err);
//   });

// }

// readFileInChunks("./big.txt");

// ===============================================================================================[2]

// const fs = require("fs");

// function copyFileUsingStreams(source, destination) {
//   const readable = fs.createReadStream(source, { encoding: "utf-8" });

//   const writable = fs.createWriteStream(destination, { encoding: "utf-8" });

//   readable.pipe(writable);

//   writable.on("finish", () => {
//     console.log("File copied using streams ");
//   });

//   readable.on("error", (err) => console.error("Read Error", err));
//   writable.on("error", (err) => console.error("Write Error", err));

// }

// copyFileUsingStreams("./source.txt", "./dest.txt");

// ===============================================================================================[3]

// const fs = require("fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// function compressFile(source, destination) {
//   const readable = fs.createReadStream(source);
//   const gzip = zlib.createGzip();
//   const writable = fs.createWriteStream(destination);

//   pipeline(readable, gzip, writable, (err) => {
//     if (err) {
//       console.error("Pipeline failed:", err);
//     } else {
//       console.log("File compressed successfully !");
//     }
//   });
// }

// compressFile("./data.txt", "./data.txt.gz");

// ===============================================================================================[PART3]
// ===============================================================================================[1]
// The Event Loop is the core mechanism in Node.js that handles asynchronous operations.
// It allows Node.js (which is single-threaded) to perform non-blocking tasks by managing callbacks,
//  timers, I/O operations, and promises in different phases.

// ===============================================================================================[2]
// Libuv is a C/C++ library used by Node.js to provide:

// The Event Loop

// A Thread Pool

// Asynchronous I/O

// Its main role is enabling non-blocking I/O and allowing Node.js to offload heavy tasks to background threads.

// ===============================================================================================[3]
// 1-JavaScript code requests an asynchronous operation (e.g., readFile).

// 2-The request is passed to Libuv.

// 3-Libuv handles the operation:

// * If it’s I/O → handled asynchronously by the OS.

// * If it's heavy work → executed in the Thread Pool.

// 4-When the operation completes, Libuv notifies the Event Loop.

// 5-The Event Loop pushes the callback back into the Call Stack when it becomes free.

// ===============================================================================================[4]
// Call Stack :	Executes synchronous JavaScript code line by line.
// Event Queue :	Stores callbacks waiting to be executed after async operations finish.
// Event Loop :	Continuously checks the Call Stack; if it’s empty, it moves callbacks from the Event Queue to the Stack.

// ===============================================================================================[5]
// The Thread Pool is a group of background threads (default size = 4) used by Node.js to handle expensive operations such as:

// * File system operations

// * crypto hashing

// * zlib compression

// * DNS lookups
// [SET UV_THREADPOOL_SIZE=8]

// ===============================================================================================[6]

// 1=> Blocking Code

// Runs directly on the Call Stack.

// Blocks the entire thread until it finishes.

// Example:

// fs.readFileSync()
 
// 2=> Non-Blocking Code

// Sent to Libuv for asynchronous execution.

// Event Loop runs callback when the task finishes.

// Example:

// fs.readFile()