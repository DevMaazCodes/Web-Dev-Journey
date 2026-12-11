//we use require to import modules like we did to import slugify in backend intro that is common js
//used type="module" for setting the type to module i.e ecmascript in the package.json file
import slugify from "slugify" //the module import syntax for ecma script
let x="big string"
console.log(slugify(x))
import {a,b} from "./myscript.js" //these are named imports thus we needto specify the exact name for importing the named ones, we use {} to write the names of the module to be imported
console.log(a, b)
import number from "./myscript.js" //we dont need to use {} here as we are giving the name of the module imported as its been exported as default
console.log(number)


// let a =require ("./myscript.js") this is how we import in common js
// console.log(a)