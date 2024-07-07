const Carousel = require("../models/Carousel");
const Configs = require("../models/Configs");
const User = require("../models/User");
const HttpCodes = require('../sevices/HttpCodes');
const fs = require('fs')

const carouselCtrl = {}

let HOST = {
    ip: `http://${process.env.IP}:${process.env.PORT}`,
    localhost: `http://${process.env.HOST}:${process.env.PORT}`,
    ngrok: `https://${process.env.NGROK_HOST}`
}

carouselCtrl.getCarousels = async (req, res) => {
    let { page } = req.params

    let response = {
        message: 'Imagen(es) obtenida(os)',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        let carouselList = await Carousel.find()
        if (carouselList.length === 0) {
            response.message = 'There is not images uploded'
        } else {
            switch (page) {
                case 'home':
                    let asCarousel = await Configs.findOne({ configName: 'asCarousel' })
                    if (!asCarousel.status) {
                        for (let carousel of carouselList) {
                            if (carousel.selected) {
                                response.data = carousel
                            } else {
                                response.message = 'There is not a image selected'
                            }
                        }
                    } else {
                        response.data = carouselList
                    }
                    break;
                case 'home-config':
                    response.data = carouselList
                    break;

                default:
                    response.data
                    break;
            }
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

carouselCtrl.getCarousel = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Carousel obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Carousel.findById(id)
        if (!response.data) {
            response.message = 'El carousel no existe'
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

carouselCtrl.selectMainImg = async (req, res) => {
    let { userId } = req.params
    let imgChanges = req.body

    let response = {
        message: 'Selección actualizada',
        error: false,
        data: [],
        status: HttpCodes.OK
    };
    
    try {
        let userExist = await User.findById(userId)
        if (userExist._id) {
            for (let image of imgChanges) {
                await Carousel.findByIdAndUpdate(image._id, image)
                response.data.push(await Carousel.findById(image._id))
            }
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

carouselCtrl.createCarousel = async (req, res) => {
    let { filename } = req.file;
    let { imgUrl, imgName, title, description } = req.body
    imgUrl = `${HOST.ip}/${filename}`
    imgName = filename

    let response = {
        message: 'Carousel guardado',
        error: false,
        data: {},
        status: HttpCodes.Created
    }

    try {
        let result = new Carousel({ imgUrl, imgName, title, description })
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
        response.message = 'Error al editar en BD'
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
        response.message = 'Error al editar en BD'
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
    } catch (err) {
        console.log(err)
        response.message = 'Error al eliminar de BD'
        response.error = true
        response.data = err
        response.status = HttpCodes.ServerError
    }

    res.status(response.status).json(response)
}

module.exports = carouselCtrl