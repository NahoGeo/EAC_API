const HttpCodes = require('../sevices/HttpCodes');
let HOST = {
    ip : `http://${process.env.IP}:${process.env.PORT}`,
    localhost: `http://${process.env.HOST}:${process.env.PORT}`,
    ngrok: `https://${process.env.NGROK_HOST}`
}
const fs = require('fs')
const Product = require("../models/Product");

const productsCtrl = {}

productsCtrl.getProducs = async (req, res) => {
    let response = {
        message: 'Productos obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    try {
        response.data = await Product.find()
        res.status(response.status).json(response)
    } catch (err) {
        console.log(err)
        response.message = 'Error al obtener de BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
        res.status(response.status).json(response)
    }
}

productsCtrl.getProduct = async (req, res) => {
    const { id } = req.params
    let response = {
        message: 'Productos obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    try {
        response.data = await Product.findById(id)
        if (!response.data) {
            response.message = 'No se encontró el producto'
            response.error = true
            response.status = HttpCodes.NotFound
        }
        res.status(response.status).json(response)
    } catch (err) {
        console.log(err)
        response.message = 'Error al obtener de BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
        res.status(response.status).json(response)
    }
    res.json(
        [
            {
                "id": `${id}`,
                "title": "product"
            }
        ]
    );

}

productsCtrl.createProduct = async (req, res) => {
    const { imgUrl, title, description } = req.body
    let { filename } = req.file;
    imgUrl = `${HOST.ip}/${filename}`
    let response = {
        message: 'Producto guardado',
        error: false,
        data: {},
        status: HttpCodes.OK
    };

    try {
        let result = new Product({ imgUrl, title, description })
        response.data = await result.save()
        res.status(response.status).json(response)

    } catch (err) {
        console.log(err)
        response.message = 'Error al guardar en BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
        res.status(response.status).json(response)
    }
    res.json([req.body, { "status": "added" }]);
}

productsCtrl.editProduct = (req, res) => {
    const { id } = req.params
    const { title, description, image } = req.body
    res.json([req.body, { "status": "edited" }]);
}

productsCtrl.deleteProduct = (req, res) => {
    const { id } = req.params
    res.json({ "id": `${id}` }, { "status": "deleted" });
}

module.exports = productsCtrl