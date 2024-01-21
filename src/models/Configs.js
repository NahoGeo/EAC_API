const { Schema, model } = require('mongoose')

const WebConfigSchema = new Schema({
    showTopProducts: Boolean
}, {
    timestamps: true
})

module.exports = model('WebConfig', WebConfigSchema)