use("CrudDB") //creates a new db
db.createCollection("about_Me") //creates a new collection in db
// db.about_Me.insertOne({

// }) if we need to insert only one data entry, for multiple use insert many as below
db.about_Me.insertMany([
    {
        "name":"Maaz",
        "age":19,
        "course":"B.tech"
    },
    {
        "name":"Rohan",
        "age":17,
        "course":"PCM"
    },
    {
        "name":"Raghav",
        "age":24,
        "course":"MBA"
    }
])
let a=db.about_Me.find({age:19}) //.find is used to read multiple data entries and the one which has the same key value given in .find(argument) is returned as a cursor
// console.log(a.toArray()) returns an array of all the data entries found using .find
// console.log(a.count()) returns the number of elements found using .find
let b=db.about_Me.findOne({age:24})//this returns only the first instance where the key value pair is matched
console.log(b)

db.about_Me.updateOne({age:19},{$set:{age:20}}) //updates the first instance of age:19 data entry to age:20
db.about_Me.updateMany({age:19},{$set:{age:20}}) //updates all instance of age:19 to age:20
db.about_Me.deleteOne({age:20}) //deletes the first instance of age:20 from the collection
db.about_Me.deleteMany({age:20}) //deletes all the data entries having age:20
db.about_Me.deleteMany({age:24})
db.about_Me.deleteMany({age:17})