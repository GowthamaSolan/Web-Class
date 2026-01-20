

 const adminHomePage = async(req , res, next)=>{
    try {
        if(req.session.adminLogin){
            res.render("admin/adminhome")
        } else {
            res.redirect("/admin/login")
        }
    } catch (error) {
        console.log("Admin Home page error:",error)
    }
}

 const adminLoginPage = async(req,res,next)=>{
    try {
        if(req.session.adminLogin){
            res.redirect('/admin')
        } else {
            res.render("admin/adminLogin")
        }
    } catch (error) {
        console.log(error)
    }
}

const adminLogin = async(req,res,next)=>{
    try {
        const { username, password } = req.body;
        
        // Simple hardcoded credentials check (in production, use database)
        const adminUsername = "gowtham";
        const adminPassword = "g12345";
        
        if(username === adminUsername && password === adminPassword) {
            req.session.adminLogin = true;
            res.redirect("/admin")
        } else {
            res.render("admin/adminLogin", { message: "Invalid username or password" })
        }
    } catch (error) {
        console.log("Admin Login error:", error)
        res.render("adminLogin", { message: "An error occurred during login" })
    }
}

module.exports = {
    adminHomePage,
    adminLoginPage,
    adminLogin
}
