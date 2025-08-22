var express = require('express');
var router = express.Router();
const ctrl=require('../controllers/main');
router.get('/',ctrl.index);
router.get('/about',ctrl.about);
router.get('/contact',ctrl.contact);

module.exports = router;
