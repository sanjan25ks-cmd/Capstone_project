
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


// MONGODB CONNECTION


mongoose.connect("mongodb+srv://sanjanaks177_db_user:Bl5VoJeFTGodoGwq@cluster0.tiikhds.mongodb.net/StudyplannerDB")
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });


// USER SCHEMA


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", userSchema);


// STUDY SESSION SCHEMA


const studySessionSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true
    },
    topic: {
        type: String,
        required: true
    },
    studyDate: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    reminderTime: {
        type: String
    },
    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    }
});

const StudySession = mongoose.model(
    "StudySession",
    studySessionSchema
);


// HOME API


app.get("/", (req, res) => {
    res.send("Smart Study Planner Backend is Running Successfully!");
});


// USER REGISTRATION API
// POST /register


app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully!",
                   });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// USER LOGIN API
// POST /login


app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({ email });

        if (!user || user.password !== password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login Successful!",
            
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL USERS API
// GET /users


app.get("/users", async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            message: "Users Retrieved Successfully!",
            totalUsers: users.length,
            users: users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// ===============================
// GET USER BY ID API
// GET /users/:id
// ===============================

app.get("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "User Retrieved Successfully!",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ADD STUDY SESSION API
// POST /sessions


app.post("/sessions", async (req, res) => {
    try {
        const {
            subject,
            topic,
            studyDate,
            duration,
            reminderTime
        } = req.body;

        if (!subject || !topic || !studyDate || !duration) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const newSession = new StudySession({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime
        });

        await newSession.save();

        res.status(201).json({
            message: "Study Session Added Successfully!",
           
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// ===============================
// GET ALL STUDY SESSIONS API
// GET /sessions
// ===============================

app.get("/sessions", async (req, res) => {
    try {
        const sessions = await StudySession.find();

        res.status(200).json({
            message: "Study Sessions Retrieved Successfully!",
            totalSessions: sessions.length,
            sessions: sessions
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET STUDY SESSION BY ID API
// GET /sessions/:id


app.get("/sessions/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid Study Session ID"
            });
        }

        const session = await StudySession.findById(id);

        if (!session) {
            return res.status(404).json({
                message: "Study Session Not Found"
            });
        }

        res.status(200).json({
            message: "Study Session Retrieved Successfully!",
            session: session
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// UPDATE STUDY SESSION API
// PUT /sessions/:id


app.put("/sessions/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const updatedSession = await StudySession.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedSession) {
            return res.status(404).json({
                message: "Study Session Not Found"
            });
        }

        res.status(200).json({
            message: "Study Session Updated Successfully!",
            
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE STUDY SESSION API
// DELETE /sessions/:id


app.delete("/sessions/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deletedSession = await StudySession.findByIdAndDelete(id);

        if (!deletedSession) {
            return res.status(404).json({
                message: "Study Session Not Found"
            });
        }

        res.status(200).json({
            message: "Study Session Deleted Successfully!",
            
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// PROGRESS TRACKING API
// GET /progress


app.get("/progress", async (req, res) => {
    try {
        const sessions = await StudySession.find();

        const completedSessions = sessions.filter(
            (session) => session.status === "Completed"
        );

        const pendingSessions = sessions.filter(
            (session) => session.status === "Pending"
        );

        const totalStudyMinutes = sessions.reduce(
            (total, session) => total + session.duration,
            0
        );

        const completedStudyMinutes = completedSessions.reduce(
            (total, session) => total + session.duration,
            0
        );

        res.status(200).json({
            message: "Progress Retrieved Successfully!",
            totalSessions: sessions.length,
            completedSessions: completedSessions.length,
            pendingSessions: pendingSessions.length,
            totalStudyMinutes: totalStudyMinutes,
            completedStudyMinutes: completedStudyMinutes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// REMINDER API
// GET /reminders


app.get("/reminders", async (req, res) => {
    try {
        const sessions = await StudySession.find({
            status: "Pending"
        });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dueToday = sessions.filter((session) => {
            const sessionDate = new Date(session.studyDate);
            return sessionDate >= today && sessionDate < tomorrow;
        });

        const overdue = sessions.filter((session) => {
            const sessionDate = new Date(session.studyDate);
            sessionDate.setHours(0, 0, 0, 0);
            return sessionDate < today;
        });

        const upcoming = sessions.filter((session) => {
            const sessionDate = new Date(session.studyDate);
            return sessionDate >= tomorrow;
        });

        res.status(200).json({
            message: "Reminders Retrieved Successfully!",
            dueToday: dueToday,
            overdue: overdue,
            upcoming: upcoming
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// PATCH - UPDATE STUDY SESSION STATUS
// PATCH /api/sessions/:id/status

app.patch("/sessions/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid Study Session ID"
            });
        }

        if (!["Pending", "Completed"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Pending or Completed"
            });
        }

        const updatedSession = await StudySession.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedSession) {
            return res.status(404).json({
                message: "Study Session Not Found"
            });
        }

        res.status(200).json({
            message: "Study Session Status Updated Successfully!",
            session: updatedSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// SERVER PORT


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
