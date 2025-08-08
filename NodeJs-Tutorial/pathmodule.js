const path = require("path");

const a1 = path.basename("C:\\temp\\myfile.html");
const a2 = path.dirname("C:\\temp\\myfile.html");
const a3 = path.extname(__filename);
const a4 = path.join("/user", "docs", "file.txt");
const a5 = path.resolve("user", "docs");
const a6 = path.normalize("/user/docs/../file.txt");
const a7 = path.isAbsolute("/home/user");
const a8 = path.relative("/data/orig", "/data/orig/docs/file.txt");
const a9 = path.parse("/home/user/file.txt");
const a10 = path.format({
  dir: "/home/user",
  base: "file.txt",
});
const a11 = path.sep;
const a12 = path.delimiter;

console.log(a1);
console.log(a2);
console.log(__filename, a3);
console.log(a4);
console.log(a5);
console.log(a6);
console.log(a7);
console.log(a8);
console.log(a9);
console.log(a10);
console.log(a11);
console.log(a12);
