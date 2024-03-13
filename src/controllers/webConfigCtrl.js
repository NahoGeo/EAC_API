const WebConfig = require("../models/Configs");
const User = require("../models/User");
const HttpCodes = require('../sevices/HttpCodes');

const webConfigCtrl = {}

webConfigCtrl.getWebConfigs = async (req, res) => {

    let response = {
        message: 'Configuraciones obtenidas',
        error: false,
        data: {},
        status: 200
    };

    try {
        let webConfigs = await WebConfig.find()
        if (!webConfigs || webConfigs.length === 0) {

            let setConfigs = [
                {
                    configName: 'asCarousel',
                    status: false
                },
                {
                    configName: "topProd",
                    status: false
                }
            ]
            response.data = await WebConfig.insertMany(setConfigs)
        } else {
            response.data = webConfigs
        }
    } catch (err) {
        response.message = 'Error del servidor'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.json(response).status(response.status)
}

webConfigCtrl.setCarouselStatus = async (req, res) => {
    let { userId } = req.params
    let asCarouselConfig = req.body

    let response = {
        message: 'Estado actualizado',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    console.log(userId, asCarouselConfig)

    try {
        let userExist = await User.findById(userId)
        if (userExist._id) {
            await WebConfig.findByIdAndUpdate(asCarouselConfig._id, asCarouselConfig)
            response.data = await WebConfig.findById(asCarouselConfig._id)
        } else {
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

webConfigCtrl.setTopProdStatus = async (req, res) => {
    let { userId } = req.params
    let topProdConfig = req.body

    let response = {
        message: 'Estado actualizado',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    console.log(userId, topProdConfig)

    try {
        let userExist = await User.findById(userId)
        if (userExist._id) {
            await WebConfig.findByIdAndUpdate(topProdConfig._id, topProdConfig)
            response.data = await WebConfig.findById(topProdConfig._id)
        } else {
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