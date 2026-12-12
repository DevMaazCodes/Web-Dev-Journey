//to solve the problem of callback hell fs/promises uses the concept of promises in which we can use await syntax
import fs from "fs/promises"
console.log(fs)
let a= await fs.readFile("newFile.txt") //this returns a promise so we wait for it to be fulfilled using await
console.log(a.toString())
console.log("reading done")