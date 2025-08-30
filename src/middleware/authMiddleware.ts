import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }

  // Add user information to request object
  (req as any).user = decoded;
  next();
};

export const authorize = (req: Request, res: Response, next: NextFunction) => {
  // In a real application, you would check if the user has the required permissions
  // For this example, we'll just allow all authenticated users
  if (!(req as any).user) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  next();
};
