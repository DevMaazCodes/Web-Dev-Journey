import path from "path"
let myPath="c:\\Users\\Mohammad Maaz\\Documents\\Web-Dev-Journey\\Working with files in node\\path.js"
console.log(path.dirname(myPath)) //returns the directory of myPath
console.log(path.extname(myPath))//returns the extension name om myPath file
console.log(path.join("c:","Web-Dev-Journey\\Working with files in node\\path.js")) //joins two string to make a path
//many other functions are also included in the path module which can be explored further upon need from its docs