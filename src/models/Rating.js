const { Schema, model } = require('mongoose')

const RatingSchema = new Schema({
    userId: {
        type: String,
        required: true
    },
    prodId: {
        type: String,
        required: true
    },
    rate: {
        type: Number,
        required: true
    },
    comment: {
        type: String,
        required: false
    }
},{
    timestamps: true,
    versionKey: false
})

module.exports = model('Rating', RatingSchema)