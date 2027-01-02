import dns from "node:dns";

dns.setServers(["8.8.8.8"]);
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDB from "./src/config/db.js";
dotenv.config();
import authRoutes from "./src/routes/auth.routes.js";
import organizationRoutes from "./src/routes/organization.routes.js";
import invitationRoutes from "./src/routes/invitation.routes.js";
import employeeRoutes from "./src/routes/employee.routes.js";
import projectRoutes from "./src/routes/project.routes.js";
import taskRoutes from "./src/routes/task.routes.js";
import commentRoutes from "./src/routes/comment.routes.js";
import attachmentRoutes from "./src/routes/attachment.routes.js";
import activityRoutes from "./src/routes/activity.routes.js";

const app = express();

//security
app.use(helmet());

app.use(
    cors({
        origin:process.env.CLIENT_URL,
        credentials:true
    })
);

app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.use(cookieParser());

// health check api
app.get("/api/v1/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Worksphere Backend is running"
    });
});

app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/organizations",organizationRoutes);
app.use("/api/v1/invitations", invitationRoutes);
app.use("/api/v1/employees", employeeRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/tasks",commentRoutes);
app.use("/api/v1/tasks", attachmentRoutes);
app.use("/api/v1/activities", activityRoutes);

// Server Port
const PORT = process.env.PORT || 8000;

const startServer = async ()=>{
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`worksphere Server running on port ${PORT}`)
        })
    }catch(error){
        console.log("Server startup Failed:",error.message);
        process.exit(1);
    }

};

startServer();