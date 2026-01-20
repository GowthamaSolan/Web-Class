const express = require("express")
const app = express()
const userControlller = require("../controller/usercontroller")

app.get("/",userControlller.loginPage)
app.get("/home",userControlller.homePage)
app.post("/login",userControlller.loginPost)
app.post("/logoutpost",userControlller.logoutPost)

module.exports = app