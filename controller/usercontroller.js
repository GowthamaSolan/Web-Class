const loginPage = async (req,res,next) => {
    try {
        if(req.session.login){
            res.redirect("/home")
        } else {
            res.render("index")
        }
    } catch (error) {
        console.log(error)
    }
}

const homePage = async(req,res,next)=>{
    try {
        if(req.session.login){
            res.render("home",{username:"Raj"})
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

module.exports = {
    loginPage,
    homePage,
    loginPost,
    logoutPost
}