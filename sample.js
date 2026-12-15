//console.log("Hello Node JS!!"); 
const fs = require('fs');
fs.appendFileSync("sample.txt","\n How are you")
console.log("added")
fs.writeFileSync("sample.txt","Hello Java Node!!");
console.log("File is Created"); 
const data = fs.readFileSync("sample.txt");
console.log(data); 
const df = fs.readFileSync("sample.txt","utf-8");
console.log(df); 
