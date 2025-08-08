// Building the database
db.inventory.insertMany([
  {
    item: "journal",
    qty: 25,
    tags: ["blank", "red"],
    size: { h: 14, w: 21, uom: "cm" },
  },
  {
    item: "mat",
    qty: 85,
    tags: ["gray"],
    size: { h: 27.9, w: 35.5, uom: "cm" },
  },
  {
    item: "mousepad",
    qty: 25,
    tags: ["gel", "blue"],
    size: { h: 19, w: 22.85, uom: "cm" },
  },
]);

db.inventory.find().sort({ qty: -1 }); //Descending Order of qty
db.inventory.find().sort({ qty: 1 }); //Ascending Order of qty

db.inventory.find().skip(1); //Skip First document
db.inventory.find().skip(2); //Skip First 2 document

db.inventory.find().limit(1); //Limit the number of documents in the output to 1
db.inventory.find().limit(2); //Limit the number of documents in the output to 2


// Achieving Pagination using MongoDB find and limit
// 1 to 10
no = 8;
db.blogs
  .find()
  .skip((pageNo - 1) * no)
  .limit(no);
pageNo = 1;
db.blogs.find().skip(0).limit(8);
pageNo = 2;
db.blogs.find().skip(8).limit(8);
