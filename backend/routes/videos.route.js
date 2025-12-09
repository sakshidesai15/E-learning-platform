const express = require('express');
const courseModel = require('../models/courses.model');
const { UserModel } = require('../models/users.models');
const { VideoModel } = require('../models/video.model');
const { auth } = require('../middlewares/users.middleware');
const videoRoute = express.Router();
videoRoute.use(auth);
// ================== GET ALL VIDEOS (Admin / Teacher) ==================
videoRoute.get('/', async (req, res) => {
    const { user } = req.query;

    try {
        if (req.body.role === 'admin') {
            const videos = await VideoModel.find({});
            return res.status(200).json(videos);
        }

        if (user) {
            const videos = await VideoModel.find({ teacherId: user });
            return res.status(200).json(videos);
        }

        return res.status(401).json({ error: "You don't have access to videos" });

    } catch (err) {
        res.status(400).json({ message: 'Something went wrong', error: err.message });
    }
});


// ================== FIXED: COURSE VIDEOS ROUTE (User Access) ==================
videoRoute.get('/courseVideos/:courseId', async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const course = await courseModel
            .findById(courseId)
            .populate('videos');

        return res.status(200).json({ course });

    } catch (err) {
        res.status(400).json({ message: 'Something Went Wrong', error: err.message });
    }
});


// ================== SINGLE VIDEO (KEEP AFTER courseVideos) ==================
videoRoute.get('/:videoID', async (req, res) => {
    try {
        const video = await VideoModel.findById(req.params.videoID);
        return res.status(200).json({ video });
    } catch (err) {
        res.status(400).json({ message: 'Something Went Wrong', error: err.message });
    }
});


// ================== ADD VIDEO ==================
videoRoute.post('/add/:courseId', async (req, res) => {
    try {
        if (req.body.role === 'admin' || req.body.role === 'teacher') {

            const exists = await VideoModel.findOne({
                title: req.body.title,
                link: req.body.link
            });

            if (exists) {
                return res.status(400).json({ error: 'Video already exists' });
            }

            const video = new VideoModel({
                ...req.body,
                courseId: req.params.courseId,
                teacher: req.body.username,
                teacherId: req.body.userId
            });

            await video.save();

            await courseModel.findByIdAndUpdate(req.params.courseId, {
                $push: { videos: video._id }
            });
            return res.status(201).json({ message: 'Video Added', video });

        } else {
            return res.status(401).json({ error: "You don't have access to add videos" });
        }
    } catch (err) {
        res.status(400).json({ message: 'Something Went Wrong', error: err.message });
    }
});
module.exports = { videoRoute };
