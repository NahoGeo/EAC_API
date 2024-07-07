const { Schema, model } = require('mongoose')

const ProductSchema = new Schema({
    imgUrl: {
        type: String,
        required: true
    },
    imgName: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
},{
    timestamps: true,
    versionKey: false
})

module.exports = model('Product', ProductSchema)