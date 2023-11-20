const mongoose = require('mongoose')
const mongoDbUri = `mongodb+srv://${process.env.DB_USER_NAME}:${process.env.DB_PASSWORD}@eacdatabase.esotn0z.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority`

const DbConnection = mongoose.connect(mongoDbUri).then(
    db => {
        console.log('DB connected')
    }
).catch(err => console.error(err))

module.exports = { DbConnection }