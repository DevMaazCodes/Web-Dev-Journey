const fs= require(`fs`) //fs is a inbuilt module to play with files in js
console.log("started")
fs.writeFileSync("newFile.txt","This is a new file") //this creates a new file but we don't want to use this method as it blocks the further code after this line to run until file is created
fs.writeFile("newFile2.txt","This is another new file",()=>{
    console.log("created") 
}) //we will use write file and a callback function can be given to it which will execute once file is created but the next code after this will keep running regardless of the file creation status
//now if we do something in our callback like doing fs.readFile("file name",(error,data)=>{}) we will have another callback and doing this multiple times leads to callback hell
fs.appendFile("newFile.txt"," appending another string",(err=>{
    console.log(err) //the first argument shows if any error happened in this case its null
})
)
console.log("ended")