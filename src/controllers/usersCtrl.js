const User = require("../models/User");
const HttpCodes = require('../sevices/HttpCodes');

const userCtrl = {}

userCtrl.getUsers = async (req, res) => {
    let response = {
        message: 'Usuarios obtenidos',
        error: false,
        data: {},
        status: 200
    };
    try {
        let customers = await User.find().populate('role')
        response.data = customers
    } catch (err) {
        response.message = 'Error del servidor'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.json(response).status(response.status)
}

userCtrl.getUser = async (req, res) => {
    let { id } = req.params
    let response = {
        message: 'Usuario obtenido',
        error: false,
        data: {},
        status: 200
    };
    try {
        let customers = await User.findById(id).populate('role')
        response.data = customers
    } catch (err) {
        response.message = 'Error del servidor'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.json(response).status(response.status)
}

userCtrl.editUser = (req, res) => {
    try {
        res.json({user: `user edited: ${req.params.id}`})
    } catch (err) {
        console.log(err)
    }
}

userCtrl.deleteUser = (req, res) => {
    try {
        res.json({users: `user deleted: ${req.params.id}`})
    } catch (err) {
        console.log(err) 
    }
}

module.exports = userCtrl