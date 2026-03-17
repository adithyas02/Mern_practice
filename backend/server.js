const express = require("express");
const app = express();
app.use(express.json());
const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);

app.get("/",(req,res) => {
    res.send("Backend is running ");
});

app.listen(5000,() =>{
    console.log("Backend is running on port 5000");
});