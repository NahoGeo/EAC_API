const HttpCodes = require('../sevices/HttpCodes');
const fs = require('fs')
const Product = require("../models/Product");

let HOST = {
    ip: `http://${process.env.IP}:${process.env.PORT}`,
    localhost: `http://${process.env.HOST}:${process.env.PORT}`,
    ngrok: `https://${process.env.NGROK_HOST}`
}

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
    } catch (err) {
        console.log(err)
        response.message = 'Error al obtener de BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.status(response.status).json(response)

}

productsCtrl.createProduct = async (req, res) => {
    let { filename } = req.file;
    let { imgUrl, imgName, title, description } = req.body
    imgUrl = `${HOST.ip}/${filename}`
    imgName = filename

    let response = {
        message: 'Producto guardado',
        error: false,
        data: {},
        status: HttpCodes.OK
    };

    try {
        let result = new Product({ imgUrl, imgName, title, description })
        response.data = await result.save()
    } catch (err) {
        console.log(err)
        response.message = 'Error al guardar en BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.status(response.status).json(response)
}

productsCtrl.editProduct = async (req, res) => {
    let { id } = req.params
    let { imgUrl, imgName, title, description } = req.body

    let response = {
        message: 'Producto editado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Product.findByIdAndUpdate(id, { imgUrl, imgName, title, description })
        console.log('data sent: ', response.data)
    } catch (err) {
        console.log(err)
        response.message = 'Error al guardar en BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.status(response.status).json(response)
}

productsCtrl.editProductImg = async (req, res) => {
    let { id } = req.params
    let { filename } = req.file;
    let { imgUrl, imgName, title, description } = req.body
    imgUrl = `${HOST.ip}/${filename}`
    imgName = filename

    let response = {
        message: 'Producto editado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Product.findByIdAndUpdate(id, { imgUrl, imgName, title, description })
        fs.unlinkSync(`./multimedia/products/${response.data.imgName}`)
    } catch (err) {
        console.log(err)
        response.message = 'Error al guardar en BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.status(response.status).json(response)
}

productsCtrl.deleteProduct = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Producto eliminado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Product.findByIdAndDelete(id)
        fs.unlinkSync(`./multimedia/products/${response.data.imgName}`)
        res.status(response.status).json(response)
    } catch (err) {
        console.log(err)
        response.message = 'Error al eliminar de BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
        res.status(response.status).json(response)
    }
}

module.exports = productsCtrl