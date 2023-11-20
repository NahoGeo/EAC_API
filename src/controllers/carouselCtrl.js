const Carousel = require("../models/Carousel")
const HttpCodes = require('../sevices/HttpCodes');
let HOST = {
    ip : `http://${process.env.IP}:${process.env.PORT}`,
    localhost: `http://${process.env.HOST}:${process.env.PORT}`,
    ngrok: `https://${process.env.NGROK_HOST}`
}
const fs = require('fs')

const carouselCtrl = {}

carouselCtrl.getCarousels = async (req, res) => {

    let response = {
        message: 'Carousels obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.find()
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

carouselCtrl.getCarousel = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Carousels obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.findById(id)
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

carouselCtrl.createCarousel = async (req, res) => {
    let { filename } = req.file;
    console.log(req.file)
    let { imgUrl, imgName, title, description } = req.body
    imgUrl = `${HOST.ip}/${filename}`
    imgName = filename

    let response = {
        message: 'Carousel guardado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        let result = new Carousel({ imgUrl, imgName, title, description })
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
}

carouselCtrl.editCarousel = async (req, res) => {
    let { id } = req.params
    let { imgUrl, imgName, title, description } = req.body

    let response = {
        message: 'Carousel editado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.findByIdAndUpdate(id, { imgUrl, imgName, title, description })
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

carouselCtrl.editCarouselImg = async (req, res) => {
    let { id } = req.params
    let { filename } = req.file;
    let { imgUrl, imgName, title, description } = req.body
    imgUrl = `${HOST.ip}/${filename}`
    imgName = filename

    let response = {
        message: 'Carousel editado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.findByIdAndUpdate(id, { imgUrl, imgName, title, description })
        fs.unlinkSync(`./multimedia/carousel/${response.data.imgName}`)
    } catch (err) {
        console.log(err)
        response.message = 'Error al guardar en BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }
    res.status(response.status).json(response)
}

carouselCtrl.deleteCarousel = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Carousel eliminado',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.findByIdAndDelete(id)
        fs.unlinkSync(`./multimedia/carousel/${response.data.imgName}`)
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

module.exports = carouselCtrl