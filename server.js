import app from "./app.js";
import cvRoutes from "./routes/cv.route.js";
import cors  from "cors"

app.use(cors())
app.use("/api/cv", cvRoutes);

app.get("/",(req,res)=>{
    res.json({message:"response is okk"})
})
app.listen((process.env.PORT || 3000), () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
} )
