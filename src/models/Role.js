const { Schema, model } = require('mongoose')

const RoleSchema = new Schema({
    role: String
},{
    timestamps: true
})

module.exports = model('Role', RoleSchema)