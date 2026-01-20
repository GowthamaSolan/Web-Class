const { MongoClient } = require('mongodb')

const mongourl = process.env.mongourl

const client = new MongoClient(mongourl)

 const connectDB =  async  ()=>{
    try {
        console.log("Hello")
        await client.connect()
        const db = client.db("Users")
        const adminCollection = db.collection("admin")
        console.log("DB Connected")
        return adminCollection
    } catch (error) {
        console.log("DB connect Error:",error)
    }
}
module.exports = connectDB