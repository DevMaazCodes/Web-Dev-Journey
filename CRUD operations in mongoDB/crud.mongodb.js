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