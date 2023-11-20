const Customer = require('../models/Customer');
const HttpCodes = require('../sevices/HttpCodes');

const customersCtrl = {}

customersCtrl.getCustomers = async (req, res) => {
    try {
        let customers = await Customer.find()//.populate('role')
        res.json(customers).status(200);
    } catch (err) {
        res.json({ 'Error del servidor': err }).status(500)
    }
}

customersCtrl.getCustomer = async (req, res) => {
    let { id } = req.params
    try {
        let customer = await Customer.findById(id)
        res.json(customer).status(200);
    } catch (err) {
        res.json({ 'Error del servidor': err }).status(500)
    }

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