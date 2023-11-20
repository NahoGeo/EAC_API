const Client = require("../models/Client")
const HttpCodes = require('../sevices/HttpCodes');
const clientsCtrl = {}

clientsCtrl.getClients = async (req, res) => {

    let response = {
        message: 'Clientes empresariales obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    }
    try {
        response.data = await Client.find()
        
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
        response.data = await Client.findById(id)
        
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