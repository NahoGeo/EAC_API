const HttpCodes = require('../sevices/HttpCodes')
const Customer = require('../models/Customer');
const Client = require('../models/Client');
const User = require('../models/User');
const Role = require('../models/Role');
const signCtrl = {}

signCtrl.getRoles = async (req, res) => {
    let response = {
        message: 'Roles obtenidos',
        error: false,
        data: {},
        status: HttpCodes.OK
    };

    try {
        let result = await Role.find()
        response.data = result
    } catch (err) {
        console.error(err);
        response.error = true
        response.status(HttpCodes.ServerError)
    }
    res.status(response.status).json(response);
}

signCtrl.signUpCustomer = async (req, res) => {
    let { name, lastname, email, password } = req.body;
    let response = {
        message: 'Nueva cuenta creada',
        error: false,
        data: {},
        status: 200
    };

    try {
        let result = await Customer.findOne({ email });
        if (result) {
            response.message = 'El correo ya existe';
            response.error = true;
            response.status = HttpCodes.BadRequest
        } else {
            result = new Customer({ name, lastname, email, password });
            result.password = await result.encryptPassword(password);
            response.data = await result.save();
        }
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signUpClient = async (req, res) => {
    let { companyName, companyEmail, name, lastname, email, password } = req.body;
    let response = {
        message: 'Nueva cuenta creada',
        error: false,
        data: {},
        status: 200
    };

    try {
        let result = await Client.findOne({ email });
        if (result) {
            response.message = 'El correo ya existe';
            response.error = true;
            response.status = HttpCodes.BadRequest
        } else {
            result = new Client({ companyName, companyEmail, name, lastname, email, password });
            result.password = await result.encryptPassword(password);
            response.data = await result.save();
        }
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signUpUser = async (req, res) => {
    let { name, lastname, email, password, role } = req.body;
    let response = {
        message: 'Nueva cuenta creada',
        error: false,
        data: {},
        status: 200
    };

    try {
        let result = await User.findOne({ email });
        if (result) {
            response.message = 'El correo ya existe';
            response.error = true;
            response.status = HttpCodes.BadRequest
        } else {
            result = new User({ name, lastname, email, password, role });
            result.password = await result.encryptPassword(password);
            response.data = await result.save();
        }
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signInCustomer = async (req, res) => {
    let { email, password } = req.body;
    let response = {
        message: 'El Usuario ingresó con éxito',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    try {
        let result = await Customer.findOne({ email }, { 'password': 1 })

        if (!result) {
            response.message = 'El correo no existe';
            response.error = true;
            response.status = HttpCodes.BadRequest;
        } else {
            let passwordOk = await result.matchPassword(password);
            if (!passwordOk) {
                response.message = 'Contraseña incorrecta';
                response.error = true;
                response.status = HttpCodes.BadRequest;
            } else {
                let result2 = await Customer.findById(result._id, { 'password': 0 })
                response.data = result2;
            }
        };
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signInClient = async (req, res) => {
    let { email, password } = req.body;
    let response = {
        message: 'El Usuario ingresó con éxito',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    try {
        let result = await Client.findOne({ email }, { 'password': 1 });

        if (!result) {
            response.message = 'El correo no existe';
            response.error = true;
            response.status = HttpCodes.BadRequest;
        } else {
            let passwordOk = await result.matchPassword(password);
            if (!passwordOk) {
                response.message = 'Contraseña incorrecta';
                response.error = true;
                response.status = HttpCodes.BadRequest;
            } else {
                let result2 = await Client.findById(result._id, { 'password': 0 })
                response.data = result2;
            }
        };
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signInUser = async (req, res) => {
    let { email, password } = req.body;
    let response = {
        message: 'El Usuario ingresó con éxito',
        error: false,
        data: {},
        status: HttpCodes.OK
    };
    try {
        let result = await User.findOne({ email }, { 'password': 1 })

        if (!result) {
            response.message = 'El correo no existe';
            response.error = true;
            response.status = HttpCodes.BadRequest;
        } else {
            let passwordOk = await result.matchPassword(password);
            if (!passwordOk) {
                response.message = 'Contraseña incorrecta';
                response.error = true;
                response.status = HttpCodes.BadRequest;
            } else {
                let result2 = await User.findById(result._id, { 'password': 0 }).populate('role');
                response.data = result2;
            }
        };
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}

signCtrl.signOut = async (req, res) => {
    let { name, lastname, email, password } = req.body;
    let error = '';
    let message = '';
    let response = {
        message: 'Nueva cuenta creada',
        error: false,
        data: {},
        status: 200
    };
    try {
        let emailUser = await Customer.findOne({ email });
        if (emailUser) {
            response.message = 'El correo ya existe';
            response.error = true;
            response.status = HttpCodes.BadRequest
        } else {
            let result = new Customer({ name, lastname, email, password });
            result.password = await result.encryptPassword(password);
            await result.save();
            response.data = message;
        }
    } catch (err) {
        console.error(err);
        response.message = 'Hubo un error en el servidor';
        response.error = true;
        response.data = err
        response.status = HttpCodes.ServerError
    };
    res.status(response.status).json(response);
}



module.exports = signCtrl