const Rating = require("../models/Rating");
const Configs = require("../models/Configs");
const HttpCodes = require('../sevices/HttpCodes');

let ratingCtrl = []

function averageRating(ratings) {
    if (ratings.length === 0) return 0;

    const total = ratings.reduce((sum, rating) => sum + rating, 0);
    const average = total / ratings.length;

    return average.toFixed(1); // Redondear a 1 decimal
}

ratingCtrl.getRatings = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Rating list obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        let ratingList = await Rating.find({ prodId: id })
        if (!ratingList) {
            response.message = 'El rating no existe'
            response.error = true
            response.status = HttpCodes.NotFound
        } else {
            response.data = ratingList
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

ratingCtrl.getRating = async (req, res) => {
    let { id } = req.params

    let response = {
        message: 'Rating obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        let totalRate = {}
        let ratingList = await Rating.find({ prodId: id })
        let ratings = []
        let average = 0
        if (ratingList.length == 0) {
            response.message = 'El rating no existe'
            response.error = true
            response.status = HttpCodes.NotFound
        } else {
            for (let rating of ratingList) {
                ratings.push(rating.rate)
            }
            average = averageRating(ratings)

            totalRate = {
                totalRating: ratingList.length,
                average,
                fiveStarts: ratingList.find((rate)=> rate.rate),
                fourStarts: () => {
                    let total = 0
                    for (let ratelist of ratingList) {
                        ratelist.rate == 4 ? total + 1 : total + 0
                    }
                    return total
                },
                threeStarts: () => {
                    let total = 0
                    for (let ratelist of ratingList) {
                        ratelist.rate == 3 ? total + 1 : total + 0
                    }
                    return total
                },
                twoStarts: () => {
                    let total = 0
                    for (let ratelist of ratingList) {
                        ratelist.rate == 2 ? total + 1 : total + 0
                    }
                    return total
                },
                oneStarts: () => {
                    let total = 0
                    for (let ratelist of ratingList) {
                        ratelist.rate == 1 ? total + 1 : total + 0
                    }
                    return total
                }
            }
            response.data = totalRate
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

ratingCtrl.setRating = async (req, res) => {
    let { userId, prodId, rate, comment } = req.params

    let response = {
        message: 'Rating obtenido',
        error: false,
        data: {},
        status: HttpCodes.OK
    }

    try {
        response.data = await Rating.create(userId, prodId, rate, comment)
        if (!response.data) {
            response.message = 'No se pudo crear el rating'
            response.error = true
            response.status = HttpCodes.BadRequest
        } else {
            response.message = 'Rating guardado'
            response.status = HttpCodes.Created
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

module.exports = ratingCtrl