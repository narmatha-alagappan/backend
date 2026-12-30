var express = require('express');
var router = express.Router();
const usercontroller=require('../controllers/usercontroller');
const usercollection = require('../models/user');
const verifytoken=require('../verifytoken');
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
// router.post('/createuser',usercontroller.createuser)
// router.get('/getusers',usercontroller.getusers)
// router.get('/getuser/:id',usercontroller.getuser)
// router.put('/updateuser/:id',usercontroller.updateuser)
// router.delete('/deleteuser/:id',usercontroller.deleteuser)
router.post('/registeruser',usercontroller.register)
router.post('/login',usercontroller.login)
router.get('/getusers',usercontroller.getusers)
router.get('/getfilteredusers',usercontroller.getfilteredusers)
router.get('/getprofile',verifytoken,usercontroller.getprofile)
module.exports = router;
