
import jwt from 'jsonwebtoken'
import * as dotenv from 'dotenv';
import mongoose from 'mongoose';
import User2Schema from '../models/user2Model.js';
import Org2Schema from '../models/org2Model.js';

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

const User2 = mongoose.model('User2', User2Schema);

const Org2 = mongoose.model('Org2', Org2Schema);

export const verifyToken = (req, res, next) => {
  try {
    if (req.headers && req.headers.authorization && req.headers.authorization.split(' ')[0] === 'JWT') {
      jwt.verify(req.headers.authorization.split(' ')[1], process.env.API_SECRET, async function (err, decode) {
        if (err) return res.status(401).json({authorized: false, message: "Unauthorized Request"});
        const user = await User2.findOne({
            userEmail: decode.userEmail
          })
          .exec()
          if (user !== null) {
              req.user = user;
              req.auth = req.headers.authorization.split(' ')[1]
              next();
          }else {
              res.status(401).json({authorized: false, message: "Invalid Token"});
          }
      });
    } else {
      res.status(401).json({authorized: false, message: "Unauthorized Request"});
    }
  } catch (error) {
    console.log(error)
  }
};

export const verifyTokenRoute = async (req, res) => {
  if (req.headers && req.headers.authorization && req.headers.authorization.split(' ')[0] === 'JWT') {
    jwt.verify(req.headers.authorization.split(' ')[1], process.env.API_SECRET, async function (err, decode) {
      if (err) res.status(401).json({authorized: false, message: "Unauthorized Request"});
      const user = await User2.findOne({
          userEmail: decode.userEmail
        })
        .exec()
        if (user !== null) {
          const resBody = {}
            resBody.user = user;
            resBody.auth = req.headers.authorization.split(' ')[1]
            res.json(resBody);
        }else {
            res.status(401).json({authorized: false, message: "Invalid Token"});
        }
    });
  } else {
    res.status(401).json({authorized: false, message: "Unauthorized Request"});
  }
};

export const verifyLicense = async (req, res, next) => {
  if (req.user && req.user.userEmail && req.user.orgCode) {
    const org = await Org2.findOne({orgCode: req.user.orgCode})
    if (org.assignedUsers.includes(req.user.userEmail)) {
      next()
    } else {
      res.status(401).json({authorized: false, message: "License Required"});
    }
  } else {
    res.status(401).json({authorized: false, message: "License Required"});
  }
}
