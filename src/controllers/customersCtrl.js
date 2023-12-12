const Customer = require('../models/Customer');
const HttpCodes = require('../sevices/HttpCodes');
const customersCtrl = {}

customersCtrl.getCustomers = async (req, res) => {
    let { limit, skip, filter } = req.query
    skip = Number(skip)
    let response = {
        message: 'Clientes individuales obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    }
    try {
        let length = (await Customer.find()).length
        let customers = await Customer.find({},{ 'password': 0 }).limit(limit).skip(skip)
        filter ? response.data = customers.filter(filter) : response.data = customers
        response.length = length

    } catch (err) {
        response.error = true
        response.data = err
        response.message = 'Error al obtener de BD'
    }
    res.json(response).status(response.status);
}

customersCtrl.getCustomer = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Cliente individual obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }
    try {
        response.data = await Customer.findById(id, { 'password': 0 })

    } catch (err) {
        response.error = true
        response.data = err
        response.message = 'Error al obtener de BD'
    }
    res.json(response).status(response.status);

}

customersCtrl.editCustomer = async (req, res) => {
    let { id } = req.params
    let { name, lastname, email, password, phoneNumber } = req.body
    try {
        let result = await Customer.findByIdAndUpdate(id, { name, lastname, email, password, phoneNumber })
        res.json([result, { "status": "edited" }]).status(200);
    } catch (err) {
        res.json({ 'Error del servidor': err }).status(500)
    }
}

customersCtrl.deleteCustomer = async (req, res) => {
    let { id } = req.params
    try {
        let result = await Customer.findByIdAndDelete(id)
        res.json(result, { "status": "deleted" }).estus(200);
    } catch (err) {
        res.json({ 'Error del servidor': err }).status(500)
    }
}

module.exports = customersCtrl