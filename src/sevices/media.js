const multer = require("multer");
const mediaSvc = {};

const carousel = multer.diskStorage({
    filename: (req, file, cb) => {
        const ext = file.originalname.split('.').pop();
        const fileName = Date.now() + '_' + file.originalname;
        cb(null, `${fileName}`);
    },
    destination: (req, file, cb) => {
        cb(null, './multimedia/carousel')
    }
});

const products = multer.diskStorage({
    filename: (req, file, cb) => {
        const ext = file.originalname.split('.').pop();
        const fileName = Date.now() + '_' + file.originalname;
        cb(null, `${fileName}`);
    },
    destination: (req, file, cb) => {
        cb(null, './multimedia/products')
    }
});

const galeryImgs = multer.diskStorage({
    filename: (req, file, cb) => {
        const ext = file.originalname.split('.').pop();
        const fileName = Date.now() + '_' + file.originalname;
        cb(null, `${fileName}`);
    },
    destination: (req, file, cb) => {
        cb(null, './multimedia/galery-imgs')
    }
});

const galeryVideos = multer.diskStorage({
    filename: (req, file, cb) => {
        const ext = file.originalname.split('.').pop();
        const fileName = Date.now() + '_' + file.originalname;
        cb(null, `${fileName}`);
    },
    destination: (req, file, cb) => {
        cb(null, './multimedia/galery-videos')
    }
});


mediaSvc.uploadCarousel = multer({ storage: carousel });
mediaSvc.uploadProducts = multer({ storage: products });
mediaSvc.uploadImgs = multer({ storage: galeryImgs });
mediaSvc.uploadVideos = multer({ storage: galeryVideos });

module.exports = mediaSvc