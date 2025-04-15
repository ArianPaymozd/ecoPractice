import * as dotenv from 'dotenv';

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

export const verifyToken = async (req, res, next) => {
    try {
      const authData = await fetch(`${process.env.NODE_ECOSPHERE_SERVER}/api/jwt`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "Authorization": req.headers.authorization
        },
      })
      if (authData.ok) {
          const auth = await authData.json()
          req.user = auth.user
          req.auth = auth.auth
          next()
      } else {
          res.status(401).json({authorized: false, message: "Unauthorized Request"})
      }

    } catch (error) {
      console.error(error)
    }
}