const WebConfig = require("../models/Configs");
const User = require("../models/User");
const HttpCodes = require('../sevices/HttpCodes');

const webConfigCtrl = {}

webConfigCtrl.getTopProdStatus = async (req, res) => {
    
    let { userId } = req.query

    let response = {
        message: 'Estado obtenido',
        error: false,
        data: {},
        status: 200
    };

    try {
        let webConfigs = await WebConfig.find()
        if (webConfigs === null || webConfigs === undefined || webConfigs.length === 0) {
            if(userId){
                let userExist = await User.findById(userId)
                if (userExist._id) {
                    let result =  new WebConfig({'showTopProducts': false})
                    response.data = await result.save()
                } else {
                    response.message = 'Unauthorized User'
                    response.error = true
                    response.status = HttpCodes.Unauthorized
                }
            }else{
                response.message = 'There is not a previous configuration'
                response.error = true
                response.status = HttpCodes.NotFound
            }
        }else{
            response.data = webConfigs[0]
        }
    } catch (err) {
        response.message = 'Error del servidor'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.json(response).status(response.status)
}

webConfigCtrl.setTopProdStatus = async (req, res) => {
    console.log(req.body)
    let { userId, configsId, topProdStatus } = req.body

    let response = {
        message: 'Estado actualizado',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    console.log(userId, configsId, topProdStatus)

    try {
        let userExist = await User.findById(userId)
        if (userExist._id) {
            await WebConfig.findByIdAndUpdate(configsId, {'showTopProducts': topProdStatus})
            response.data = await WebConfig.findById(configsId)
        } else {
            console.log('on else => userExist value: ', userExist)
            response.message = 'Unauthorized User'
            response.error = true
            response.status = HttpCodes.Unauthorized
        }
    } catch (err) {
        response.message = 'Error del servidor'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.json(response).status(response.status)
}

module.exports = webConfigCtrl