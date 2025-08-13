const express = require("express")
const app = express()
const dotenv=require("dotenv").config()
const connectDb=require("./config/connectionDb")
const cors=require("cors")

const PORT=process.env.PORT ||3000
connectDb()
app.use(express.json())

app.use(cors())  // Move cors middleware before routes
app.use("/user", require("./routes/user"))
// Use the car routes
app.use('/car', require("./routes/car"))

app.listen(PORT, (err) => {
  console.log(`Server is running on port ${PORT}`)
});
