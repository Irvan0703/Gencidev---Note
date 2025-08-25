import { Request, Response, NextFunction } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export interface AuthRequest extends Request {
  userId?: number
}

interface JwtPayloadWithUserId extends JwtPayload {
  userId: number
}

export const authenticateJWT = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authorization header missing or invalid' })
    return
  }

  const token = authHeader.split(' ')[1]!

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as unknown as JwtPayloadWithUserId

    if (decoded.userId) {
      req.userId = decoded.userId
      next()
    } else {
      res.status(401).json({ error: 'Invalid token payload' })
    }
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      res.status(401).json({ error: 'Token expired' })
    } else {
      res.status(401).json({ error: 'Invalid token' })
    }
  }
}
