const env = require('dotenv').config()
const { urlencoded } = require("body-parser")
const express = require("express")
const session = require("express-session")
const userRoute = require("./routes/userroutes")
const adminRoute = require('./routes/adminRoutes')
const connectDB  = require('./config/connectDB')
const app = express()


app.set('view engine',"ejs")
app.use(urlencoded())

app.use(session({
    secret:"secret-key",
    resave:false,
    saveUninitialized:true
}))


app.use(userRoute)
app.use(adminRoute)

const port = process.env.PORT

app.listen(port,()=>{
    connectDB()
    console.log(`Server started on ${port}`)
})







// let pr1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("pr1")
//     },5000)
// })

// let pr2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("pr2")
//     },2000)
// })

// let pr3 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("pr3")
//     },3000)
// })

// Promise.allSettled([pr1,pr2,pr3])
// .then(data=>{
//     console.log(data)
// })
// .catch(err=>{
//     console.log(err)
// })


// console.log("Start")

// let tm = setTimeout(()=>{
//     console.log("Hello1")
// },2000)

// let m = setImmediate(()=>{
//     console.log("Hello2")
// })

// console.log("End")


