const connectDB  = require('../config/connectDB')
const userCollection = require('../model/userSchema')

const loginPage = async (req,res,next) => {
    try {
        if(req.session.login){
            res.redirect("/home")
        } else {
            res.render("user/index")
        }
    } catch (error) {
        console.log(error)
    }
}

const homePage = async(req,res,next)=>{
    try {
        if(req.session.login){
            res.render("user/home",{username:"Raj"})
        } else {
            res.redirect("/")
        }
    } catch (error) {
        console.log(error)
    }
}

const loginPost = async(req,res)=>{
    try {
        if(req.body.username == "raj" && req.body.password == "123"){
            req.session.login = true
            res.redirect("/home")
        } else {
            res.redirect("/")
        }
    } catch (error) {
        console.log(error)
    }
}
const logoutPost = async(req,res)=>{
    try {
        req.session.login=false
        res.redirect("/")
    } catch (error) {
        console.log(error)
    }
}

const signUpPage = async(req,res,next)=>{
    try {
        if(req.session.login){

        } else {
            res.render('user/signup')
        }
    } catch (error) {
        console.log("Error",error)
    }
}

const signupPost = async(req,res,next)=>{
    try {
        console.log("Req.body===>",req.body)
        await userCollection.insertOne({name:req.body.Name,email:req.body.Email,phone:req.body.Phone})
        res.redirect("/signup")
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    loginPage,
    homePage,
    loginPost,
    logoutPost,
    signUpPage,
    signupPost
}