const { Router } = require('express');
const signCtrl = require('../controllers/signCtrl');
const router = Router();

router.get('/roles', signCtrl.getRoles)
router.post('/sign-up/customer', signCtrl.signUpCustomer);
router.post('/sign-up/client', signCtrl.signUpClient);
router.post('/sign-up/user', signCtrl.signUpUser);
router.post('/sign-in/customer', signCtrl.signInCustomer);
router.post('/sign-in/client', signCtrl.signInClient);
router.post('/sign-in/user', signCtrl.signInUser);
router.post('/out', signCtrl.signOut);

module.exports = router;