const { Schema, model } = require('mongoose')

const WebConfigSchema = new Schema({
    configName: {
        unique: true,
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
})

module.exports = model('WebConfig', WebConfigSchema)