import fs from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'
let a = await fs.readdir("./Exercise 15 clear the clutter/files")
console.log(a)
a.forEach(async(e)=>{
   let paths=path.extname(e)
   let currFolder=paths.split(".")[1]
   if(!existsSync(`${import.meta.dirname}//fileFolder/${currFolder}`)){
    await fs.mkdir(`${import.meta.dirname}/fileFolder/${currFolder}`)
   }
   fs.rename(`${import.meta.dirname}/files/${e}`,`${import.meta.dirname}/fileFolder/${currFolder}/${e}`)
})