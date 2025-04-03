import mongoose, { set } from 'mongoose';
import OrgSchema from '../models/orgModel.js';
import nodemailer from 'nodemailer'
import * as dotenv from 'dotenv';
import { checkRole, userExists, getUserInfo, setUserOTP } from './userController.js';
import Stripe from 'stripe';
import { readFile } from 'fs/promises';
import AWS from 'aws-sdk';
import { addTimestamp } from './timestampController.js';
import { addUserToAllProjects, removeUserFromAllProjects } from './permissionsControllers.js';
import RolesSchema from '../models/rolesModel.js';
import { addRole } from './roleControllers.js';
import Org2Schema from '../models/org2Model.js';
import { getOrgProjectsHelper } from './projectController.js';
import User2Schema from '../models/user2Model.js';
import Folder2Schema from '../models/folder2Model.js';



AWS.config.update({
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
});

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

const stripe = new Stripe(process.env.NODE_STRIPE_KEY);

const Org2 = mongoose.model('Org2', Org2Schema);
const Roles = mongoose.model('Roles', RolesSchema);
const User2 = mongoose.model('User2', User2Schema);
const Folder2 = mongoose.model('Folder2', Folder2Schema);

  
export const getCustomerID = async (req, res) => {
  const org = await Org2.findOne({ orgCode: req.body.orgCode })
  return res.json(org.customerID)
}


export const getCustomerIDHelper = async (orgCode) => {
  const org = await Org2.findOne({ orgCode: orgCode })
  return org.customerID
}


export async function addOrg(req, res) {
  const customer = await stripe.customers.create({
    description: req.body.orgName,
    name: req.body.orgName,
    email: req.body.owner
  });
  const ownerInfo = await getUserInfo(req.body.owner)
  ownerInfo.role = 0
  ownerInfo.orgCode = req.body.orgCode
  ownerInfo.assignedUser_ecoSnap = false
  ownerInfo.assignedUser_ecoScan = false
  ownerInfo.assignedUser_ecoDocs = false
  ownerInfo.trial = false
  req.body.customerID = customer.id
  req.body.licenses_nextPayment_ecoSnap = 0
  req.body.licenses_nextPayment_ecoScan = 0
  req.body.licenses_nextPayment_ecoDocs = 0
  req.body.licenses_available_ecoSnap = 0
  req.body.licenses_available_ecoScan = 0
  req.body.licenses_available_ecoDocs = 0
  req.body.licenses_total_ecoSnap = 0
  req.body.licenses_total_ecoScan = 0
  req.body.licenses_total_ecoDocs = 0
  req.body.minimumLicenses_ecoSnap = 0
  req.body.minimumLicenses_ecoScan = 0
  req.body.minimumLicenses_ecoDocs = 0
  let newOrg = new Org2(req.body);
  let newRole = new Roles(ownerInfo);
  await newOrg.save();
  await newRole.save();
  res.json(newOrg)
}




export async function addOrgFunction(org) {
  const customer = await stripe.customers.create({
    description: org.orgName,
    name: org.orgName,
    email: org.owner
  });
  const ownerInfo = await getUserInfo(org.owner)
  ownerInfo.role = 0
  ownerInfo.orgCode = org.orgCode
  ownerInfo.assignedUser_ecoSnap = false
  ownerInfo.assignedUser_ecoScan = false
  ownerInfo.assignedUser_ecoDocs = false
  ownerInfo.trial = false
  org.customerID = customer.id
  org.licenses_nextPayment_ecoSnap = 0
  org.licenses_nextPayment_ecoScan = 0
  org.licenses_nextPayment_ecoDocs = 0
  org.licenses_available_ecoSnap = 0
  org.licenses_available_ecoScan = 0
  org.licenses_available_ecoDocs = 0
  org.licenses_total_ecoSnap = 0
  org.licenses_total_ecoScan = 0
  org.licenses_total_ecoDocs = 0
  org.minimumLicenses_ecoSnap = 0
  org.minimumLicenses_ecoScan = 0
  org.minimumLicenses_ecoDocs = 0
  let newOrg = new Org2(org);
  let newRole = new Roles(ownerInfo);
  await newOrg.save();
  await newRole.save();
  return newOrg
}

export const renameOrg = async (req, res) => {
  await Org2.findOneAndUpdate(
    { orgCode: req.body.orgCode },
    {$set: { orgName: req.body.orgName }}
  )
  res.end()
}

export const deleteOrg = async (req, res) => {
  const myBucket = new AWS.S3({
    params: { Bucket: process.env.ECOSPHERE_BUCKET },
    region: process.env.ECOSPHERE_REGION,
  });
  const projects = await getOrgProjectsHelper(req.body.orgCode)
  const projectIDs = projects.map(project => project.projectID)
  await fetch(`${process.env.NODE_ECOSNAP_SERVER}/station/delete-org`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': req.headers.authorization
    },
    body: JSON.stringify({projects: projectIDs})
  })
  AWS.config.update({ region: process.env.ECOSPHERE_REGION });
  let bucketParams = {
    Bucket: process.env.ECOSPHERE_BUCKET,
    Prefix: `${req.body.orgCode}/`,
  };
  const deleteParams = {
    Bucket: process.env.ECOSPHERE_BUCKET,
    Delete: { Objects: [] },
  };
  try {
    myBucket.listObjects(bucketParams, function (err, listedObjects) {
      listedObjects.Contents.forEach(({ Key }) => {
        deleteParams.Delete.Objects.push({ Key });
      });
      if (deleteParams.Delete.Objects.length) {
        myBucket.deleteObjects(deleteParams, function (err, data) {
          if (err) console.log(err, err.stack); // an error occurred
        });
      }
    });
  } catch (error) {
    console.log(error)
  }
  const users = await Roles.find({ orgCode: req.body.orgCode })
  for (const user of users) {
    const info = await User2.findOne({ userEmail: user.email })
    if (info.lastOrg === req.body.orgCode) {
      const userOrg = Roles.findOne({ email: user.email, role: 0 })
      await User2.findOneAndUpdate(
        { email: user.email },
        { lastOrg: userOrg.orgCode }
      )
    }
  }
  await Folder2.deleteMany({ orgCode: req.body.orgCode })
  await Roles.deleteMany({ org: req.body.orgCode })
  await Org2.deleteOne({ orgCode: req.body.orgCode })
  res.end()
}

export const updateMinimumHelper = async (orgCode, app, quantity) => {
  const org = await Org2.findOne({ orgCode: orgCode })
  const newRemaining = (quantity - org[`minimumLicenses_${app}`]) + org[`licenses_available_${app}`]
  const newTotal = quantity + (org[`licenses_total_${app}`] - org[`minimumLicenses_${app}`])
  await Org2.findOneAndUpdate(
    { orgCode: orgCode },
    { $set: {[`minimumLicenses_${app}`]: quantity, [`licenses_total_${app}`]: newTotal, [`licenses_available_${app}`]: newRemaining} }
  )

}

export const updateMinimum = async (req, res) => {
  await updateMinimumHelper(req.body.orgCode, req.body.app, req.body.quantity)
  res.end()
}

  export async function sendInvite(req, res){
    const authorized = await checkRole(req.body.admin, 1, req.body.orgCode)
    if (!authorized) {
      return res.status(400).json("Unauthorized Request")
    }
    const user = await userExists(req.body.userEmail)
    if (!user) {
      return res.status(400).json("User does not exist")
    }
    const org = await Org2.findOne({orgCode: req.body.orgCode})
    const OTP = await setUserOTP(req.body.userEmail)
    let transport = nodemailer.createTransport({
      host: 'smtp.office365.com',
      port: 587,
      auth: {
        user: 'support@ecoanalytics.com',
        pass: 'xzbjwzntczrqdyth',
      }
    });
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Sandbox</title>
          <meta charset="UTF-8" />
          <link rel="stylesheet" href="src/styles.css" />
          <link
            href="https://fonts.googleapis.com/css?family=Poppins"
            rel="stylesheet"
          />
          <style>
            body {
              font-family: Poppins;
              background: #1e1e1e;
              padding: 48px;
            }
            
            .text {
              font-size: 13.5px;
              font-family: Poppins;
              color: #f1f1f1;
            }
            
            .button {
              background-color: #76b1cc;
              border-radius: 999px;
              width: 288px;
              height: 45px;
              border-color: #76b1cc;
              color: #f1f1f1;
              display: flex;
              justify-content: center;
              align-items: center;
              text-decoration: none;
              font-weight: 600; 
              font-size: 14px
            }
          </style>
          <!--[if mso]>
            <style type="text/css">
              body {
                font-family: Verdana !important;
              }
            </style>
          <![endif]-->
        </head>

        <body style="height: 361px; width: 320px, margin: auto">
          <div style="display: flex; justify-content: center; margin-bottom: 44px">   
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMQAAAAcCAYAAAA+yxApAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAyASURBVHgB7VzLbhvXGf5nSMtCNmWfwCM46TbSope0MTJ6AklPIGqVGLEjEb4AXplcGfAFlOOmjleinkD0E2iEJGiTFhCzj0v2CcqgbSBLJKffN/wPdTia4UVXS9AHCHM79/Pf/0M5X/4U5mUMOCLNVkaCwpTTlEucKcrlstdut9f29vaWHjx40JBLHBlZx5E1GRNXRCq4LMk5wtOnT5dxmTbPjuNs3blzpyLnEGCEXKfTWcbfCh5z8o7gyZMnfjabbRQKhYa8Y3i57Xuy1/ajh3bYuPnRt0FSuawcBh05V1BJuhp77UuXsc8NSHBg5IeYiy/vGJ49e7YWhmEeY+M4C/fu3VuVM8batp/bbbWWw46Tl92WZ947TljAJUiq4/YKidTCUJZG+dtzpSDnCJCkfvwdNs8jgck5AplBuox86oBQmU77xnUkM5hnHeeZ4qvv/jj9dre9HXakKE7YAFNEFg2eS5/+4btUZt3XEI40v7juVOQCApu1mPQeG0czKpBzgkwmU4AEJrHNyylBzbM19EufMdFMhplU0++R+YZ1PVP/ksyQybqb2Pj1q1ezxbd7rUXHDctkBphKxUF1XbngoLkk+1J1PfbZ54bLOQFs8xqY4tR8N/pdYIY6BMpABsS4mig3K13hUnVdd1bOCC//6ntghoftVmc2zEgVzLAhoRSdMBzKDMThfIhzBGxUT32DmIqQZB/KvnOda7VaeVzP3N4dFSQ+2OsNmnxyggAzkAlW0c9I5e/fv1/D5cwYwaDT2c3Bxy1lrmSWcfXDTrg+OZldWJoJRtJaJ8IQDOUiejUHMyxZ+joS3J5ySkmfvqqH01Bty6EjXt+HUJrYm9dfvD+2WefrNWD0A/bua6h0O9o0J2MyBLUKGGkajmNg3j169MibnJxskmBlDLDeuCFTECnLe3KCwLrkRmWGOMBMi3fv3l2XEwLX315ne+3fe2+i8csvu97VK5nCqExg41gZYq0e5v7bicK4XRWbtp5hRKQHGOJFPYSKVuJMqAsmm3/xJpxrubI0Sh5EnT2vW9eJNgj27qra4QY+y9nEPag9mANz0Dpg+K6TBmnNtlbQT44RFkpvPFcQ0i2ltYMyefVrfD6DgDg+1gvQfkkZN4oojZtjQFsbkhKKxbgLlOQq/Zfj39EfpTwZjgLDi33zUW/TPKPMFtasaJdRf8P4OIkMYULGqO9Lf4Ag4B6lhcJ1nblunq4zBGRYYx1cy3jH/laUCWqmHsOt4du9+UzGvQb+JpP/y804tYlMJkhimGNjiJf10PtfR7hgnnmHyFUjsXBHnsdfgdAfCiMCCvBDEw5O03r29Hb+Skemy/VwZhhTgLgWjZTDfZVXShFsbCDWZmBRuYFBUhtKPHMsQ6I37eHKdjZ1Y3tQBixiw3LY3L5onHFQjU1O5xP3Vf3sa9hyHu02xMqZjANqvyRzin1R6us9ryyXs79zTriasUjCvDyrvMTmFeVF2KYy9wEwUoUyGynmHvsk0y3DtJ21NQDebSuTEgH+jMnoW+u/iPaLph59CSfTWkO4lYIF0aXufDjqsB3K23ZLvv7hRiVsZ+BbBA3TV3Z/wuKDKPtWgQSNEOtQwiMztMEMhmhxbTgdWbr1gRPICGD9lsUMqFu4/YHTZ8aAAbwM+sCYPPaT7cgKXhfT2uQmgbjyUXuOU7EXWKWKbxXvW8wYSLyLcQJRZmMbzylZ9b4XzcLzCtos2W2CGMoWMzTQxkxs4ze0v0MxAwEmnEI7XDtbAzTR1xS+NbVMBZcKyoXWWGZNQk3zNhuxcXCOr635N8yYycRDhhW1iflvWkz4HNpvFRrbQ/9lq69pmKO9vVVtar7VYIrN2m3SB9Qwb58/6LrtafDAFm638P0adsRzqCHsOUEAOW7bf/nDjdLN331T4auBGiIivG4DwaByrTbMpH2bv9Z2ZbZwffTQG+pPiwocXFZvxZiBAFM2wBSzYIR6VM6Va4PaxOL3NsneSILaApvITTCbk+pc0xHHt0ZCbB1qOEOCNuqZBMY59wjRblOJLG++4X7BEKjV19IoxDUMGjwgc/bmFy9DaU3TQ1Gys8tqsq3bvhZQi5tICk9GAI+YyH5Yliblin5qYCyz+P5vU1bD4UXeYx89Sxv1rZeOuahBhjXbH+x0wqZkoKnameAzSwMQDMu62cwKWv1EGWXt1d8/vvbpb78t9cKuNFHwIbD/6K3D+Q1kGJyu+UHNcPu6MzPuOafQ2jD0+2NaOTKFVcmTQW1q7oHSD1Kl2tdOVyr32bi6mAf7xKKTEBLMgILFDKaNWqxMb17Y8BWrXEOjMpIwrgPvxwXbwfz7zFKVuj3QxDFjSbLbITRG2kOs7QwuzweV0aSeb/W9Hh+v3gZsC2NfsD7b4/CZEY8nVDl+9el644iOZrRB7G6r/vX3N+qvvv944y9/+9PKq3/cmHcn3JxMQGi02gugo6gOE3hgioc9DeE6Urt13TlS2Mx1340kl0pjn/e0NY1pMAT+48ePp5MIVcH3nnnApjZkPHxobjRKlIaxhEkaNHhAojdSeRnrskrii2mrkhwR0Eimr0SAGX3b50gKYKCNXyeZrJiH0eYR6Gehrbw61XTEX4N5GUGsxOsy7wBfogKziOb8vEs/EP5DNJLdliBfYRdvgoF+vpCJOTVVxoY614nA4v8sRwDa9uQUkaAlckZLmNxMmnY4RF+NQd9jpldaG820tk1Ez4b6Igx0MItep+bQJGwf6DB/9vtvpqKjG06iwG4yg311IjvFIx0XMjFnokvc8Lh6toHvlNrz1nPPdj1h5OQUkKIlKsepHU4DZFqMO8C4i2IFLmxQc/DMGsrNJDHXzY8ip7nCA387Oy1l0GzjZsy/OFaGCMOTTRaNAjv3AAQpjmAENR1srZAbNScxLhjStB69eHLpJMD2MZ/nVkCA4dEol3Bc2mEU0ES0TaZxkpFmP1QL5RkNJOHbeRyrH8+OUCVBcw9B2vfjMpm6djdDt/XwxE46MvE3rAy1g7kHsQ909nSRA/udc3InNbes+yjTLacAagmx8zn7wuI0tUNgP2BM+bSCttkDM4jBjE1NykXgnpGRGX6l30Fzyg544P4TOQKOhyFCa3Hhrf/5TVgep3omsx9ZCR15yLxEvAyZ4T8d2XeuOgejUZS69kG0AQ7y/tCRcY29Sjvw1xfmNUkuG5BcuViZa1Y/1di3crwfPsd9DRBPkl8zssmVElE7Vu0Qn4ed8CMo4W2ipdBKWmOTqzAZcdwH2l7RZgoDzo3zQHsLckywE3PTL/4Zbg6tESLJ05bS57/ZDzHeft+pfvkmLEAplrtFZAVMkZb95ZmkLdYxLz6fcmovfgoDhm+Z+0CSro4kYdWxJBuy4L5jJf7amYM5g1jsXYaZP5phPZB0U6ezYJXzEn6UQ9u8j8ixMR/G2ppHXYZnmxxHLEPOPMAmIltLZFxGuDRW78XaXGZExRCwjqVPu0xMTCzb440jIQo0VDug35qVp4iObmgizCNBY41+ND8C0nW3ccD0RHlK8oi+qKXwvI15lXZ3dwOML4e/OZPpxl/EwLpmvF9UpvDM0ZZYf31JVzkCnHh2ehToIbsDksvOJg9rA/kKJ1Y3l7XPQaX1TWZwZQE5iR5DKpFEZ10SqlQZbbE3R7PYZXMcI6WrKjapREIaUC5g0s8KDR4YOyUjw4P8LYOoDR8OPqkaSMKPgFBnFm0tDhhLlSHIJMmv61M342E2W4ZA14h1EteHyTUGLDQQkbRnka3OeRsCBpMURzBJg3g2GuPYjo2DexpZCGCQX0n3jFMuKfs/Lg5lMoGUE00RJs6YpQbVrg+pHyTUbYJJFpgMDFPOQLFelAWfSkyA5SUZ3Cw/qfwAZojqYcOnh5TzNaEXhQCTCijx53d2duhEN/S3AgfWh2eJVIo29Qc2TDYV1EZeAtM1h4xl3jri0AdqQetxJN+BRIV+k8py7ZllX8JcPEkXYNGaUKOYFwxwKGM34oX1LFXJZgYdR8MKH9e07jwZi388IqPMUDkqM0TjSLLXB2EHnD9qJjqp7VHrU2NMWlLh5lTygTEDRi7SviUdy6YEJJHKADASMqhdu+1h5eJRFWP6qM/As0ZVPXjIIyFB0saOOpZYP9RKPBznjaod4uM0P8HFeGtxv2zceRvQRFSGipKcg/w9PW6/wpMAPHWgp46juozepa3XYeDIJS409HAcTVFK4aXz+p9GTgsX/iekl5BjzUpfdFwyxAWGagdPH89FVvqscckQFxuX2mFMXDLExUZJozKX2mFE/B/xAb1n/EwGHAAAAABJRU5ErkJggg=="
              alt=""
            />
          </div>

          <div
            style="
              margin: 0px auto 68px auto;
              width: 250px;
            "
          >
            <div>
              <p class="text">You’ve received an invite to join ${org.orgName}!</p>
            </div>

            <div style="margin-top: 30px">
              <p class="text">Respond by clicking the link below.</p>
            </div>
          </div>

          <div style="display: flex; justify-content: center">
            <a class="button" target='_blank' href="${process.env.NODE_ECOSPHERE_SERVER}/invite/${org.orgName}/${req.body.orgCode}/${req.body.userEmail}/${OTP}/${req.body.role}">Open Link</a>
          </div>
        </body>
      </html>
    `
    const message = {
        from: '"EcoAnalytics" <support@ecoanalytics.com>', // Sender address
        replyTo: 'noreply@ecoanalytics.com',         // List of recipients
        sender: 'noreply@ecoanalytics.com',
        to: req.body.userEmail,         // List of recipients
        subject: 'Invite', // Subject line
        html: html,
        text: 'Invite plain text'
    };
    transport.sendMail(message, function(err, info) {
        if (err) {
          console.log(err)
          return res.status(400).json("Please Try Again")
        } else {
          res.send("Joined")
        }
    });
  }

  export async function joinOrg(req, res) {
   const userInfo = await getUserInfo(req.body.userEmail)
    if (userInfo.OTP) await setUserOTP(req.body.userEmail, true)
    userInfo.role = req.body.role
    await addRole(userInfo.email, userInfo.name, req.body.orgCode, req.body.role)
    if (req.body.role === 0) {
      await Org2.findOneAndUpdate(
        { orgCode: req.body.orgCode },
        { $set: { owner: req.body.userEmail } }
      );
    }
    await addUserToAllProjects(userInfo.email, req.body.orgCode, req.body.role)
    res.json('joined')
  }
  

  export async function updateOrgLogo(req, res) {
    console.log("BODY", req.body)
    const {orgCode, fileName} = JSON.parse(req.body.data)
    const myBucket = new AWS.S3({
      params: { Bucket: process.env.ECOSPHERE_BUCKET },
      region: process.env.ECOSPHERE_REGION,
    });
    const data = await readFile(req.file.path);
    AWS.config.update({ region: process.env.ECOSPHERE_REGION });
    let bucketParams = {
      Bucket: process.env.ECOSPHERE_BUCKET,
      Prefix: `${orgCode}/`,
    };
    const deleteParams = {
      Bucket: process.env.ECOSPHERE_BUCKET,
      Delete: { Objects: [] },
    };
    try {
      myBucket.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
          deleteParams.Delete.Objects.push({ Key });
        });
        if (deleteParams.Delete.Objects.length) {
          myBucket.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
          });
        }
      });
    } catch (error) {
      console.log(error)
    }
    const params = {
      Body: data,
      Bucket: process.env.ECOSPHERE_BUCKET,
      Key: `${orgCode}/logo/${fileName}`,
    };
    const upload = new AWS.S3({ apiVersion: '2006-03-01' })
      .putObject(params)
      .promise();
    await upload;
  
    const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
    const url = myBucket.getSignedUrl('getObject', signedParams);
    const imageLink = url;
    await Org2.findOneAndUpdate(
      { orgCode: orgCode },
      { logo: imageLink }
    );
    await addTimestamp({app: "ecosphere", orgCode: orgCode, action: "update", key: "logo", value: imageLink})
    res.json(imageLink)
  }

  export async function leaveOrg(req, res) {
    const roleInfo = await Roles.findOne({ orgCode: req.body.orgCode, email: req.body.userEmail })
    await Roles.deleteOne(
      { orgCode: req.body.orgCode, email: req.body.userEmail }
    );
    const org = await Org2.findOne({orgCode: req.body.orgCode})
    let scanAvailable = org[`licenses_available_ecoScan`]
    let snapAvailable = org[`licenses_available_ecoSnap`]
    let docsAvailable = org[`licenses_available_ecoDocs`]
    if (roleInfo.assignedUser_ecoScan === true) {
      scanAvailable += 1
    }
    if (roleInfo.assignedUser_ecoSnap === true) {
      snapAvailable += 1
    }
    if (roleInfo.assignedUser_ecoDocs === true) {
      docsAvailable += 1
    }
    await Org2.findOneAndUpdate(
      { orgCode: req.body.orgCode },
      { $set: { [`licenses_available_ecoScan`]: scanAvailable, [`licenses_available_ecoSnap`]: snapAvailable, [`licenses_available_ecoDocs`]: docsAvailable } }
    )
    await removeUserFromAllProjects(req.body.userEmail, req.body.orgCode)
    res.json('left')
  }

  export const updateLicense = async (customerID, quantity, app, nextPayment = 0, lastPayment = 0) => {
    console.log("NEXTPAYMENT", nextPayment, typeof nextPayment)
      const originalOrg = await Org2.findOne({ customerID: customerID })
    if (quantity === 0) {
      const minimum = originalOrg[`minimumLicenses_${app}`] ? originalOrg[`minimumLicenses_${app}`] : 0
      const available = originalOrg[`licenses_available${app}`] < minimum ? originalOrg[`licenses_available${app}`] : minimum
      const updatedOrg = await Org2.findOneAndUpdate(
        { customerID: customerID },
        { $set: { [`licenses_total_${app}`]: minimum, [`licenses_available_${app}`]: available, [`licenses_nextPayment_${app}`]: 0, [`licenses_lastPayment_${app}`]: 0 } },
        { new: true }
      );
      await Roles.updateMany(
        { orgCode: updatedOrg.orgCode },
        { $set: { [`assignedUser_${app}`]: false } }
      )
      return updatedOrg
    } else {
      const newQuantity = originalOrg[`minimumLicenses_${app}`] ? originalOrg[`minimumLicenses_${app}`] + quantity : quantity
      const org = await Org2.findOneAndUpdate(
        { customerID: customerID },
        { $set: { [`licenses_total_${app}`]: newQuantity } },
        {new: true}
      );
      if (nextPayment !== 0) {
        await Org2.findOneAndUpdate(
          { customerID: customerID },
          { $set: { [`licenses_nextPayment_${app}`]: nextPayment }},
          {new: true}
        );
      }
      if (lastPayment !== 0) {
        await Org2.findOneAndUpdate(
          { customerID: customerID },
          { $set: { [`licenses_lastPayment_${app}`]: lastPayment }},
          {new: true}
        );
      }
      const assigned = await Roles.find({ orgCode: org.orgCode, [`assignedUser_${app}`]: true })
      const updatedOrg = await Org2.findOneAndUpdate(
        { customerID: customerID },
        { $set: { [`licenses_available_${app}`]: newQuantity - assigned.length } },
        { new: true }
      );
      return updatedOrg
    }
  }

  export const getOrgLicenses = async (req, res) => {
    const org = await Org2.findOne({customerID: req.body.customerID})
    const users = await Roles.find({orgCode: org.orgCode})
    const assigned = {
      ecoScan: users.filter(user => user.assignedUser_ecoScan === true),
      ecoSnap: users.filter(user => user.assignedUser_ecoSnap === true),
      ecoDocs: users.filter(user => user.assignedUser_ecoDocs === true)
    }
    const licenses = {
      lastPayment: {
        ecoScan: org.licenses_lastPayment_ecoScan,
        ecoSnap: org.licenses_lastPayment_ecoSnap,
        ecoDocs: org.licenses_lastPayment_ecoDocs
      },
      nextPayment: {
        ecoScan: org.licenses_nextPayment_ecoScan,
        ecoSnap: org.licenses_nextPayment_ecoSnap,
        ecoDocs: org.licenses_nextPayment_ecoDocs
      },
      available: {
        ecoScan: org.licenses_available_ecoScan,
        ecoSnap: org.licenses_available_ecoSnap,
        ecoDocs: org.licenses_available_ecoDocs
      },
      total: {
        ecoSnap: org.licenses_total_ecoSnap,
        ecoScan: org.licenses_total_ecoScan,
        ecoDocs: org.licenses_total_ecoDocs
      }
    }
    if (org) {
      return res.json({licenses: licenses, assignedUsers: assigned, users: users})
    } else {
      return res.status(400).json("No Org Found")
    }
  }

  export const getOrgUsers = async (orgCode) => {
    const users = await Roles.find({orgCode: orgCode})
    if (users) {
      return users
    } else {
      return null
    }
  }

  export const getUserOrgsHelper = async (userEmail) => {
    const orgs = []
    const roles = await Roles.find({ email: userEmail })
    for (const org of roles) {
      const orgInfo = await Org2.findOne({ orgCode: org.orgCode })
      if (orgInfo) {
        
        orgs.push(orgInfo)
      }
    }
    return orgs
  }

  export const distributeLicenses = async (req, res) => {
    const {user, customerID, app} = req.body
    try {
      const org = await Org2.findOne({ customerID: customerID })
      const users = await Roles.find({ orgCode: org.orgCode })
      const assigned = users.filter(i => i[`assignedUser_${app}`] === true)
      const status = assigned.some(i => i.email === user.email)
      const newAvailable = !status ? org[`licenses_available_${app}`] - 1 : org[`licenses_available_${app}`] + 1
      console.log("NEW AVAILABLE", newAvailable, org[`licenses_total_${app}`])
      if (parseInt(newAvailable) < 0 && status === false) {
        return res.status(402).json(`Too many distributed licenses, you can only assign ${org[`licenses_total_${app}`]} licenses`)
      } else {
        await Roles.findOneAndUpdate(
          { orgCode: org.orgCode, email: user.email },
          { $set: { [`assignedUser_${app}`]: !status } }
        )
        await Org2.findOneAndUpdate(
          { customerID: customerID },
          { $set: { [`licenses_available_${app}`]: newAvailable  } },
          { new: true }
        );
      }
      return res.json({status: "success"})
    } catch (error) {
      console.log(error)
      return res.status(400).json("Error")
    }
  }

