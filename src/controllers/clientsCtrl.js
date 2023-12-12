const Client = require("../models/Client")
const HttpCodes = require('../sevices/HttpCodes');
const clientsCtrl = {}

clientsCtrl.getClients = async (req, res) => {
    let { limit, skip, filter } = req.query
    skip = Number(skip)
    let response = {
        message: 'Clientes empresariales obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    }
    try {
        let length = (await Client.find()).length
        let clients = await Client.find({}, { 'password': 0 }).limit(limit).skip(skip)
        filter ? response.data = clients.filter(filter) : response.data = clients
        response.length = length

    } catch (err) {
        response.error = true
        response.data = err
        response.message = 'Error al obtener de BD'
    }
    res.json(response).status(response.status);
}

clientsCtrl.getClient = async (req, res) => {
    const { id } = req.params

    let response = {
        message: 'Cliente empresarial obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }
    try {
        response.data = await Client.findById(id, { 'password': 0 })

    } catch (err) {
        response.error = true
        response.data = err
        response.message = 'Error al obtener de BD'
    }
    res.json(response).status(response.status);

}

clientsCtrl.editClient = (req, res) => {
    const { id } = req.params
    const { name, lastname, email } = req.body
    res.json([req.body, { "status": "edited" }]);
}

clientsCtrl.deleteClient = (req, res) => {
    const { id } = req.params
    res.json({ "id": `${id}` }, { "status": "deleted" });
}

module.exports = clientsCtrl