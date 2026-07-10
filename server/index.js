const express = require("express");
const app = express();
// require("dotenv").config();
const userRoutes = require("./routes/User");
const profileRoutes = require("./routes/Profile");
const paymentRoutres = require("./routes/Payments");
const courseRoutes = require("./routes/Course");
const dbconnect = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const cloudinaryConnect = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
require("dotenv").config({ path: "./server/.env" });


const PORT = process.env.PORT || 4000;
dbconnect.dbconnect();
app.use(express.json());
app.use(cookieParser());
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/'
}));
// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173",
//       // "https://techpath-vjwt.onrender.com",
//       process.env.FRONTEND_URL,
//     ],
//     credentials: true,
//   })
// );
app.use(
  cors({
    origin: "*",
  })
);
cloudinaryConnect.cloudinaryConnect();

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutres);

app.get("/",(req,res) => 
{
    return res.json({
        success:true,
        message:"your server is up and running"
    })
})

app.listen(PORT,()=>
{
    console.log(`App is running at ${PORT}`);
})