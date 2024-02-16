const { Schema, model } = require('mongoose')

const CompanySchema = new Schema({
    logoIcon: {
        type: String,
        required: true
    },
    logo: {
        type: String,
        required: true
    },
    secondLogo: {
        type: String,
        required: false
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    phoneCode: {
        type: Number,
        required: true
    },
    phoneNumber: {
        type: Number,
        required: true
    }
},{
    timestamps: true,
    versionKey: false
})

module.exports = model('Company', CompanySchema)