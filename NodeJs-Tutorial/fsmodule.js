const fs = require("fs");

// fs.readFile() → Asynchronous (Non-Blocking - agla code turant chalu ho jata hai)
fs.readFile("file.txt", "utf8", (err, data) => {
  console.log(err, data);
});

// fs.readFileSync() → Synchronous (Blocking - jab tak kaam khatam na ho agla code nahi chalega)
const a = fs.readFileSync("file.txt");
console.log(a.toString());

// Non-Blocking
fs.writeFile("file2.txt", "this is a data", () => {
  console.log("written to the file");
});

// Blocking
b = fs.writeFileSync("file2.txt", "this is a data2");
console.log(b);

// Add Content
fs.appendFileSync("file2.txt", "\nNew line added!");

// Rename file
// fs.renameSync("example.txt", "renamed.txt");

// Delete file
fs.unlinkSync('renamed.txt');

console.log("Finished reading file");
