const { Schema, model } = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new Schema({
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
    role: {type: Schema.Types.ObjectId, ref: 'Role'}
},{
    timestamps: true,
    versionKey: false
})

UserSchema.methods.encryptPassword = async password => {
    const salt = await bcrypt.genSalt()
    return await bcrypt.hash(password, salt)
}

UserSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

module.exports = model('User', UserSchema)