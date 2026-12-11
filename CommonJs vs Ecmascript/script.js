//we use require to import modules like we did to import slugify in backend intro that is common js
//used type="module" for setting the type to module i.e ecmascript in the package.json file
import slugify from "slugify" //the module import syntax for ecma script
let a="big string"
console.log(slugify(a))