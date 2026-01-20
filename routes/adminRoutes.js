const express = require('express')
const router = express.Router()
const { adminHomePage , adminLoginPage, adminLogin } = require('../controller/adminController')


router.get('/admin', adminHomePage)
router.get('/admin/login', adminLoginPage)
router.post('/admin/login', adminLogin)


module.exports = router
