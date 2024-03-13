const { Schema, model } = require('mongoose')

const CarouselSchema = new Schema({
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
    },
    selected: Boolean
},{
    timestamps: true,
    versionKey: false
})

module.exports = model('Carousel', CarouselSchema)