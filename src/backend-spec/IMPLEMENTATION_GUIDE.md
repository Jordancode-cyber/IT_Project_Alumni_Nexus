# Express + MongoDB Implementation Guide
## AlumniConnect Backend

This guide provides step-by-step instructions to implement the AlumniConnect backend using Express.js and MongoDB Atlas.

---

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account
- Git for version control
- Postman or similar API testing tool

---

## Project Setup

### 1. Initialize Project

```bash
mkdir alumniconnect-backend
cd alumniconnect-backend
npm init -y
```

### 2. Install Dependencies

```bash
# Core dependencies
npm install express mongoose dotenv cors helmet morgan

# Authentication
npm install bcryptjs jsonwebtoken

# Validation
npm install express-validator joi

# Security
npm install express-rate-limit express-mongo-sanitize xss-clean hpp

# Utilities
npm install compression cookie-parser

# Development dependencies
npm install --save-dev nodemon typescript @types/node @types/express @types/bcryptjs @types/jsonwebtoken ts-node
```

### 3. Project Structure

```
alumniconnect-backend/
├── src/
│   ├── config/
│   │   ├── database.ts          # MongoDB connection
│   │   └── constants.ts         # App constants
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── adminController.ts
│   │   ├── alumniController.ts
│   │   ├── mentorshipController.ts
│   │   ├── sessionController.ts
│   │   ├── eventController.ts
│   │   └── availabilityController.ts
│   ├── middleware/
│   │   ├── auth.ts              # JWT verification
│   │   ├── errorHandler.ts      # Global error handler
│   │   ├── validate.ts          # Request validation
│   │   └── rateLimiter.ts       # Rate limiting
│   ├── models/
│   │   ├── User.ts
│   │   ├── Registration.ts
│   │   ├── AlumniProfile.ts
│   │   ├── MentorshipRequest.ts
│   │   ├── Session.ts
│   │   ├── Event.ts
│   │   ├── Availability.ts
│   │   └── RefreshToken.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   ├── adminRoutes.ts
│   │   ├── alumniRoutes.ts
│   │   ├── mentorshipRoutes.ts
│   │   ├── sessionRoutes.ts
│   │   ├── eventRoutes.ts
│   │   └── availabilityRoutes.ts
│   ├── services/
│   │   ├── authService.ts       # Authentication logic
│   │   ├── emailService.ts      # Email notifications
│   │   └── tokenService.ts      # JWT token generation
│   ├── utils/
│   │   ├── AppError.ts          # Custom error class
│   │   ├── catchAsync.ts        # Async error wrapper
│   │   └── validators.ts        # Custom validators
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   └── app.ts                   # Express app setup
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── server.ts                    # Entry point
```

---

## Environment Configuration

### `.env.example`

```env
# Server
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumniconnect?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-characters
JWT_REFRESH_EXPIRES_IN=30d

# Admin Credentials
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
ADMIN_EMAIL=admin@alumniconnect.edu

# CORS
CORS_ORIGIN=http://localhost:3001,https://yourdomain.com

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000

# Email (optional - for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=AlumniConnect <noreply@alumniconnect.edu>

# Frontend URL
FRONTEND_URL=http://localhost:3001
```

---

## Core Implementation Files

### 1. Database Connection (`src/config/database.ts`)

```typescript
import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI!;
    
    await mongoose.connect(mongoURI);
    
    console.log('✅ MongoDB connected successfully');
    
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }
};
```

### 2. User Model (`src/models/User.ts`)

```typescript
import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  userType: 'student' | 'alumni' | 'admin';
  role?: string;
  registrationNumber?: string;
  profile: {
    program?: string;
    graduationYear?: number;
    bio?: string;
    profileImage?: string;
    phoneNumber?: string;
    linkedIn?: string;
    github?: string;
    twitter?: string;
  };
  isEmailVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 8,
      select: false,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    userType: {
      type: String,
      required: [true, 'User type is required'],
      enum: ['student', 'alumni', 'admin'],
    },
    role: {
      type: String,
    },
    registrationNumber: {
      type: String,
      sparse: true,
      match: [/^\d{4}\/[A-Z]{2,4}\/\d{3}$/, 'Invalid registration number format'],
    },
    profile: {
      program: String,
      graduationYear: Number,
      bio: String,
      profileImage: String,
      phoneNumber: String,
      linkedIn: String,
      github: String,
      twitter: String,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: Date,
  },
  {
    timestamps: true,
  }
);

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ registrationNumber: 1 });
userSchema.index({ userType: 1 });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
```

### 3. Authentication Middleware (`src/middleware/auth.ts`)

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { AppError } from '../utils/AppError';

interface JwtPayload {
  id: string;
  email: string;
  userType: string;
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // 1. Get token from header
    let token: string | undefined;
    
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('Not authorized. Please login.', 401));
    }

    // 2. Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtPayload;

    // 3. Check if user still exists
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return next(new AppError('User no longer exists.', 401));
    }

    if (!user.isActive) {
      return next(new AppError('User account is deactivated.', 401));
    }

    // 4. Grant access
    req.user = user;
    next();
  } catch (error) {
    next(new AppError('Invalid token. Please login again.', 401));
  }
};

export const restrictTo = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.userType)) {
      return next(
        new AppError('You do not have permission to perform this action', 403)
      );
    }
    next();
  };
};
```

### 4. Authentication Controller (`src/controllers/authController.ts`)

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { AppError } from '../utils/AppError';
import { catchAsync } from '../utils/catchAsync';

const signToken = (id: string, email: string, userType: string): string => {
  return jwt.sign(
    { id, email, userType },
    process.env.JWT_SECRET!,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    }
  );
};

const createSendToken = (user: any, statusCode: number, res: Response) => {
  const token = signToken(user._id, user.email, user.userType);

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      userType: user.userType,
    },
  });
};

export const signup = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password, name, userType, profile } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('Email already registered', 409));
    }

    // Create user
    const user = await User.create({
      email,
      password,
      name,
      userType,
      profile,
      isEmailVerified: true, // Auto-verify for now
    });

    createSendToken(user, 201, res);
  }
);

export const login = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    // Check if email and password exist
    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    // Find user and include password
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password', 401));
    }

    if (!user.isActive) {
      return next(new AppError('Your account has been deactivated', 401));
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    createSendToken(user, 200, res);
  }
);
```

### 5. Admin Controller (`src/controllers/adminController.ts`)

```typescript
import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Registration } from '../models/Registration';
import { AppError } from '../utils/AppError';
import { catchAsync } from '../utils/catchAsync';
import jwt from 'jsonwebtoken';

const signToken = (id: string, email: string, userType: string): string => {
  return jwt.sign(
    { id, email, userType },
    process.env.JWT_SECRET!,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    }
  );
};

export const adminLogin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { username, password } = req.body;

    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'root';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '110022';

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      return next(new AppError('Invalid admin credentials', 401));
    }

    // Find or create admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@alumniconnect.edu';
    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      admin = await User.create({
        email: adminEmail,
        password: ADMIN_PASSWORD,
        name: 'Administrator',
        userType: 'admin',
        role: 'admin',
        isEmailVerified: true,
        isActive: true,
      });
    }

    const token = signToken(admin._id.toString(), admin.email, admin.userType);

    res.status(200).json({
      success: true,
      message: 'Admin authenticated successfully',
      email: adminEmail,
      token,
      user: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        userType: admin.userType,
        role: admin.role,
      },
    });
  }
);

export const getRegistrations = catchAsync(
  async (req: Request, res: Response) => {
    const registrations = await Registration.find().sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      registrations,
    });
  }
);

export const approveRegistration = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { registrationNumber, email } = req.body;

    const registration = await Registration.findOne({ registrationNumber });

    if (!registration) {
      return next(new AppError('Registration not found', 404));
    }

    // Update registration status
    registration.status = 'approved';
    registration.email = email;
    registration.approvedAt = new Date();
    await registration.save();

    // Create user account
    const user = await User.create({
      email,
      password: registrationNumber, // Use reg number as default password
      name: registration.name,
      userType: registration.category.toLowerCase(),
      registrationNumber,
      profile: {
        program: registration.program,
        graduationYear: registration.yearRegistered,
      },
      isEmailVerified: true,
      isActive: true,
    });

    res.status(200).json({
      success: true,
      message: 'Registration approved successfully',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        registrationNumber: user.registrationNumber,
      },
    });
  }
);

export const rejectRegistration = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { registrationNumber } = req.body;

    const registration = await Registration.findOne({ registrationNumber });

    if (!registration) {
      return next(new AppError('Registration not found', 404));
    }

    registration.status = 'rejected';
    registration.rejectedAt = new Date();
    await registration.save();

    res.status(200).json({
      success: true,
      message: 'Registration rejected successfully',
    });
  }
);
```

### 6. Error Handler (`src/middleware/errorHandler.ts`)

```typescript
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

const handleCastErrorDB = (err: any) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err: any) => {
  const field = Object.keys(err.keyValue)[0];
  const message = `${field} already exists. Please use another value.`;
  return new AppError(message, 409);
};

const handleValidationErrorDB = (err: any) => {
  const errors = Object.values(err.errors).map((el: any) => el.message);
  const message = `Invalid input data. ${errors.join('. ')}`;
  return new AppError(message, 400);
};

const handleJWTError = () =>
  new AppError('Invalid token. Please login again.', 401);

const handleJWTExpiredError = () =>
  new AppError('Your session has expired. Please login again.', 401);

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      error: err.message,
      status: err.status,
      stack: err.stack,
      err,
    });
  } else {
    let error = { ...err };
    error.message = err.message;

    if (err.name === 'CastError') error = handleCastErrorDB(error);
    if (err.code === 11000) error = handleDuplicateFieldsDB(error);
    if (err.name === 'ValidationError') error = handleValidationErrorDB(error);
    if (err.name === 'JsonWebTokenError') error = handleJWTError();
    if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

    if (error.isOperational) {
      res.status(error.statusCode).json({
        error: error.message,
        code: error.code,
        timestamp: new Date().toISOString(),
      });
    } else {
      console.error('ERROR 💥', err);
      res.status(500).json({
        error: 'Something went wrong',
        timestamp: new Date().toISOString(),
      });
    }
  }
};
```

### 7. Express App Setup (`src/app.ts`)

```typescript
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/authRoutes';
import adminRoutes from './routes/adminRoutes';
import alumniRoutes from './routes/alumniRoutes';
import mentorshipRoutes from './routes/mentorshipRoutes';
import sessionRoutes from './routes/sessionRoutes';
import eventRoutes from './routes/eventRoutes';
import availabilityRoutes from './routes/availabilityRoutes';

import { errorHandler } from './middleware/errorHandler';
import { AppError } from './utils/AppError';

const app: Application = express();

// Security middleware
app.use(helmet());
app.use(mongoSanitize());

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true,
  })
);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Compression
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Routes
const apiVersion = process.env.API_VERSION || 'v1';
app.use(`/api/${apiVersion}/auth`, authRoutes);
app.use(`/api/${apiVersion}/admin`, adminRoutes);
app.use(`/api/${apiVersion}/alumni`, alumniRoutes);
app.use(`/api/${apiVersion}/mentorship`, mentorshipRoutes);
app.use(`/api/${apiVersion}/sessions`, sessionRoutes);
app.use(`/api/${apiVersion}/events`, eventRoutes);
app.use(`/api/${apiVersion}/availability`, availabilityRoutes);

// Handle undefined routes
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

// Global error handler
app.use(errorHandler);

export default app;
```

### 8. Server Entry Point (`server.ts`)

```typescript
import dotenv from 'dotenv';
import app from './src/app';
import { connectDB } from './src/config/database';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;

// Connect to database
connectDB();

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});
```

---

## Running the Application

### Development Mode

```bash
# Start with nodemon (auto-reload)
npm run dev

# Or with ts-node
npx ts-node server.ts
```

### Production Mode

```bash
# Build TypeScript
npm run build

# Start server
npm start
```

### Package.json Scripts

```json
{
  "scripts": {
    "dev": "nodemon server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "seed": "ts-node src/scripts/seed.ts"
  }
}
```

---

## Testing with Postman

### 1. Create Collection
- Collection Name: AlumniConnect API
- Base URL: `{{baseUrl}}/api/v1`

### 2. Environment Variables
```
baseUrl: http://localhost:3000
token: (set automatically after login)
```

### 3. Sample Requests

**Admin Login**
```
POST {{baseUrl}}/api/v1/admin/login
Body:
{
  "username": "root",
  "password": "110022"
}
```

**Student Registration**
```
POST {{baseUrl}}/api/v1/auth/register-student
Body:
{
  "name": "Jane Smith",
  "registrationNumber": "2021/BIT/001",
  "program": "Bachelor of Information Technology",
  "yearRegistered": 2021,
  "category": "Student",
  "gender": "Female"
}
```

---

## Deployment

### MongoDB Atlas Setup

1. Create cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create database user
3. Whitelist IP addresses (0.0.0.0/0 for all)
4. Get connection string

### Deploy to Render/Railway/Vercel

1. Create new web service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

---

## Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT authentication
- ✅ Rate limiting enabled
- ✅ CORS configured
- ✅ Helmet.js for security headers
- ✅ Input sanitization
- ✅ Environment variables for secrets
- ✅ HTTPS in production

---

## Next Steps

1. Implement email notifications
2. Add file upload for profile images
3. Implement WebSocket for real-time chat
4. Add unit and integration tests
5. Set up CI/CD pipeline
6. Add API documentation with Swagger
7. Implement caching with Redis
8. Add logging with Winston
