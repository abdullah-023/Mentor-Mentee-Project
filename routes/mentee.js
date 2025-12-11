const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const mentee = require("../models/mentee");
const mentor = require("../models/mentor");
const doubt = require("../models/doubt");
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const checkAuth = require('../middleware/checkAuth')

let userId = "";

router.post('/login', async(req, res) => {
    const { email, password } = req.body;
    await mentee.findOne({ email })
        .then(menteeResult => {
            if (!menteeResult) {
                console.log("User does not exist!")
                return res.status(401).json({
                    msg: "User does not exist!!"
                })
            }

            bcryptjs.compare(password, menteeResult.password, (err, isMatch) => {
                if (!isMatch) {
                    return res.status(401).json({
                        msg: 'Invalid Password !!'
                    })
                }

                const token = jwt.sign(
                    {
                        name: menteeResult.name,
                        menteeId: menteeResult._id,
                        email: menteeResult.email
                    },
                    process.env.JWt_SECRET,
                    { expiresIn: '1d' }
                );
                userId = menteeResult._id;

                res.status(200).json({
                    name: menteeResult.name,
                    menteeId: menteeResult._id,
                    email: menteeResult.email,
                    year: menteeResult.year,
                    branch: menteeResult.branch,
                    phone: menteeResult.phone,
                    token: token
                });

            })
        })
        .catch((err) => {
            console.log(err);
        })
});


router.post('/askDoubt', checkAuth, async (req, res) => {
    const decodedMentee = req.user;
    const newDoubt = new doubt({
        menteeId: decodedMentee.menteeId,
        menteeName: decodedMentee.name,
        doubt: req.body.heading,
        body: req.body.body
    });

    await newDoubt.save()
        .then((result) => {
            res.status(200).json({
                messege: `${result.doubt} - doubt submitted successfully.`,
            })
        })
        .catch((err) => {
            res.status(500).json({
                error: err
            })
        })
}
);

router.get('/getDoubts', async(req, res) =>{
    if(userId === "") return res.status(401).json({"message":"login expired"});
    await doubt.find({menteeId : userId}).select('doubt body createdAt')
    .then(result => {
        if(!result) return res.status(404).json({
            'messege':"No doubts exist"
        })

        res.status(200).json({
            data : result,
        })
    })        
    .catch(error =>{
        console.log(error);
    });
})


module.exports = router;