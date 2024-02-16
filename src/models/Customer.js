const { Schema, model } = require('mongoose')
const bcrypt = require('bcryptjs')

const CustomerSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        unique: true,
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phoneNumber: Number
},{
    timestamps: true,
    versionKey: false
})

CustomerSchema.methods.encryptPassword = async password => {
    const salt = await bcrypt.genSalt()
    return await bcrypt.hash(password, salt)
}

CustomerSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

module.exports = model('Customer', CustomerSchema)