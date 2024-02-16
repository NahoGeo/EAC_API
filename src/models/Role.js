const { Schema, model } = require('mongoose')

const RoleSchema = new Schema({
    role: String
},{
    timestamps: true,
    versionKey: false
})

module.exports = model('Role', RoleSchema)