const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const mentor = require("../models/mentor");
const mentee = require("../models/mentee");
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const checkAuth = require('../middleware/checkAuth')
const env = require('dotenv').config()


router.post('/signup', async (req, res) => {
    const { email, password } = req.body;
    const existingMentor = await mentor.findOne({ email });

    if (existingMentor) {
        return res.status(400).json({
            msg: "User with same email already exists!"
        });
    }

    const hashedPassword = await bcryptjs.hash(password, 8);

    const newMentor = new mentor({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        password: hashedPassword,
        experience: req.body.experience,
    });
    newMentor.save()
        .then(result => {
            res.status(200).json({
                newMentor: result
            })
        })
        .catch((err) => {
            console.log(err);
            res.status(500).json({
                error: err
            })
        })
});


router.post('/login', (req, res) => {
    const { email, password } = req.body;
    mentor.findOne({ email })
        .then(mentorResult => {
            if (!mentorResult) {
                return res.status(404).json({
                    msg: "User does not exist!"
                })
            }

            bcryptjs.compare(password, mentorResult.password, (err, isMatch) => {
                if (!isMatch) {
                    return res.status(401).json({
                        msg: 'Invalid Password !!'
                    })
                }
                const token = jwt.sign(
                    {
                        id: mentorResult._id,
                        email: mentorResult.email,
                        name: mentorResult.name,
                    },
                    process.env.JWT_SECRET,
                    { expiresIn: '30d' }
                );

                res.status(200).json({
                    name: mentorResult.name,
                    mentorId: mentorResult._id,
                    email: mentorResult.email,
                    phone: mentorResult.phone,
                    experience: mentorResult.experience,
                    token: token
                });

            })
        })
        .catch((err) => {
            console.log(err);
        })
});

router.post('/addNewMentee', checkAuth, async (req, res) => {
    const { user } = req;
    if(!user) res.end(401);
    
    const existingMentee = await mentee.findOne({ email: req.body.email });
    if (existingMentee) {
        return res.status(400).json({
            msg: 'Mentee already registered.',
        });
    }

    const hashedPassword = await bcryptjs.hash(req.body.password, 8);

    const newMentee = new mentee({
        mentorId: req.user.id,
        name: req.body.name,
        branch: req.body.branch,
        year: req.body.year,
        email: req.body.email,
        phone: req.body.phone,
        password: hashedPassword,
    });

    newMentee.save()
        .then((result) => {
            res.status(200).json({
                newMentee: result,
            })
        })
        .catch((err) => {
            console.log(err);
            res.status(500).json({
                error: err
            })
        })
}
);

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({ message: "Invalid ID format" });
        }
        const removedMentee = await mentee.findByIdAndDelete(id);

        if (!removedMentee)
            return res.status(403).json({ msg: 'deletion failed!' });

        res.status(200).send({
            removedMentee: id,
            message: "Mentee removed successfully.",
        });
    }
    catch (error) {
        res.status(500).send(error);
    }
});

//for admin dashboard only
router.get('/getAllMentors', async (req, res) => {
    mentor.find().select("name email createdAt")
        .then(result => {
            res.status(200).json({
                mentorList: result,
            })
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            })
        })
});

// Get all mentees
router.get('/getAllMentees', checkAuth, (req, res) => {

    // const token = req.headers.authorization.split(" ")[1];
    // const verify = jwt.verify(token,'nkjdkfj');

    // const callingMentor = mentorId; //mentor.find({mentorId : verify.mentorId});
    // console.log(callingMentor); 

    mentee.find({ mentorId: req.user.id }).select("mentorName name branch year email phone")
        .then(result => {
            res.status(200).json({
                menteeList: result,
            })
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            })
        })
});


module.exports = router;

// mentor.find(): mentor list:  Query {
//   _mongooseOptions: {},
//   _transforms: [],
//   _hooks: Kareem { _pres: Map(0) {}, _posts: Map(0) {} },
//   _executionStack: null,
//   mongooseCollection: Collection {
//     collection: Collection { s: [Object], client: [MongoClient] },
//     Promise: [Function: Promise],
//     modelName: 'Mentor',
//     _closed: false,
//     opts: {
//       autoIndex: true,
//       autoCreate: true,
//       autoSearchIndex: false,
//       schemaUserProvidedOptions: {},
//       capped: false,
//       Promise: undefined,
//       '$wasForceClosed': undefined
//     },
//     name: 'mentors',
//     collectionName: 'mentors',
//     conn: NativeConnection {
//       base: [Mongoose],
//       collections: [Object],
//       models: [Object],
//       config: {},
//       replica: false,
//       options: null,
//       otherDbs: [],
//       relatedDbs: {},
//       states: [Object: null prototype],
//       _readyState: 1,
//       _closeCalled: undefined,
//       _hasOpened: true,
//       plugins: [],
//       id: 0,
//       _queue: [],
//       _listening: false,
//       _lastHeartbeatAt: 1740261651307,
//       _connectionOptions: [Object],
//       _connectionString: 'mongodb+srv://dineshgupta:dinesh%237068@cluster0.gf0ft.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
//       client: [MongoClient],
//       '$initialConnection': [Promise],
//       db: [Db],
//       host: 'cluster0-shard-00-00.gf0ft.mongodb.net',
//       port: 27017,
//       name: 'test',
//       [Symbol(mongoose:defaultConnection)]: true
//     },
//     queue: [],
//     buffer: false,
//     emitter: EventEmitter {
//       _events: [Object: null prototype] {},
//       _eventsCount: 0,
//       _maxListeners: undefined,
//       [Symbol(shapeMode)]: false,
//       [Symbol(kCapture)]: false
//     }
//   },
//   model: Model { Mentor },
//   schema: Schema {
//     obj: {
//       _id: [Function],
//       name: [Object],
//       email: [Object],
//       password: [Object],
//       experience: [Object],
//       createdAt: [Object]
//     },
//     paths: {
//       _id: [SchemaObjectId],
//       name: [SchemaString],
//       email: [SchemaString],
//       password: [SchemaString],
//       experience: [SchemaString],
//       createdAt: [SchemaDate],
//       __v: [SchemaNumber]
//     },
//     aliases: {},
//     subpaths: {},
//     virtuals: { id: [VirtualType] },
//     singleNestedPaths: {},
//     nested: {},
//     inherits: {},
//     callQueue: [],
//     _indexes: [],
//     _searchIndexes: [],
//     methods: {},
//     methodOptions: {},
//     statics: {},
//     tree: {
//       _id: [Function],
//       name: [Object],
//       email: [Object],
//       password: [Object],
//       experience: [Object],
//       createdAt: [Object],
//       __v: [Function: Number],
//       id: [VirtualType]
//     },
//     query: {},
//     childSchemas: [],
//     plugins: [ [Object], [Object], [Object], [Object], [Object] ],
//     '$id': 1,
//     mapPaths: [],
//     s: { hooks: [Kareem] },
//     _userProvidedOptions: {},
//     options: {
//       strict: true,
//       strictQuery: false,
//       bufferCommands: true,
//       capped: false,
//       versionKey: '__v',
//       optimisticConcurrency: false,
//       minimize: true,
//       autoIndex: null,
//       discriminatorKey: '__t',
//       shardKey: null,
//       read: null,
//       validateBeforeSave: true,
//       validateModifiedOnly: false,
//       _id: true,
//       id: true,
//       typeKey: 'type',
//       pluralization: true
//     },
//     '$globalPluginsApplied': true
//   },
//   op: 'find',
//   options: {},
//   _conditions: {},
//   _fields: undefined,
//   _updateDoc: undefined,
//   _path: undefined,
//   _distinctDoc: undefined,
//   _collection: NodeCollection {
//     collection: Collection {
//       collection: [Collection],
//       Promise: [Function: Promise],
//       modelName: 'Mentor',
//       _closed: false,
//       opts: [Object],
//       name: 'mentors',
//       collectionName: 'mentors',
//       conn: [NativeConnection],
//       queue: [],
//       buffer: false,
//       emitter: [EventEmitter]
//     },
//     collectionName: 'mentors'
//   },
//   _traceFunction: undefined,
//   '$useProjection': true