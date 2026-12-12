const fs= require(`fs`) //fs is a inbuilt module to play with files in js
console.log("started")
fs.writeFileSync("newFile.txt","This is a new file")
console.log("ended")