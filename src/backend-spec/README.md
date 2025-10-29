# AlumniConnect Backend Specification
## Express.js + MongoDB Atlas + Flutter Frontend

This directory contains the complete backend API specification for the AlumniConnect application using Express.js and MongoDB Atlas, with integration guide for Flutter frontend.

---

## 📁 Documentation Files

### 1. [API_SPECIFICATION.md](./API_SPECIFICATION.md)
Complete REST API documentation including:
- All API endpoints with request/response examples
- Authentication & authorization flows
- Error handling
- Rate limiting
- CORS configuration
- WebSocket events (optional)

**Use this for:** Understanding what endpoints to implement and how they should behave.

---

### 2. [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
MongoDB collections and schemas:
- Users collection
- Registrations collection  
- Alumni profiles collection
- Mentorship requests collection
- Sessions collection
- Events collection
- Availability collection
- Refresh tokens collection
- Data validation rules
- Indexes for performance
- Sample documents
- Seeding data scripts

**Use this for:** Setting up your MongoDB database structure.

---

### 3. [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
Step-by-step backend implementation:
- Project setup & dependencies
- Project structure
- Environment configuration
- Core implementation files:
  - Database connection
  - Models with Mongoose
  - Controllers
  - Middleware (auth, error handling)
  - Routes
  - Services
- Running the application
- Testing with Postman
- Deployment guide
- Security checklist

**Use this for:** Building the Express.js backend from scratch.

---

### 4. [FLUTTER_INTEGRATION.md](./FLUTTER_INTEGRATION.md)
Flutter frontend integration:
- Flutter dependencies
- Project structure
- API configuration
- Models with JSON serialization
- API service layer
- Authentication service
- Storage service
- State management (Provider)
- Example screens
- Error handling
- Testing connection
- Production checklist

**Use this for:** Connecting your Flutter app to the backend.

---

## 🚀 Quick Start

### Backend Setup

1. **Prerequisites**
   ```bash
   # Install Node.js 18+
   # Create MongoDB Atlas account
   ```

2. **Create Project**
   ```bash
   mkdir alumniconnect-backend
   cd alumniconnect-backend
   npm init -y
   ```

3. **Install Dependencies**
   ```bash
   npm install express mongoose dotenv cors helmet morgan bcryptjs jsonwebtoken
   npm install --save-dev nodemon typescript @types/node @types/express
   ```

4. **Follow Implementation Guide**
   - See [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
   - Copy code examples
   - Set up environment variables
   - Configure MongoDB connection
   - Implement models, controllers, routes

5. **Run Server**
   ```bash
   npm run dev
   ```

### Flutter Frontend Setup

1. **Create Flutter Project**
   ```bash
   flutter create alumniconnect_app
   cd alumniconnect_app
   ```

2. **Add Dependencies**
   ```yaml
   # Add to pubspec.yaml
   dependencies:
     http: ^1.1.0
     provider: ^6.1.1
     shared_preferences: ^2.2.2
     flutter_secure_storage: ^9.0.0
   ```

3. **Follow Flutter Integration Guide**
   - See [FLUTTER_INTEGRATION.md](./FLUTTER_INTEGRATION.md)
   - Set up API configuration
   - Create models
   - Implement services
   - Add providers
   - Build UI screens

4. **Run App**
   ```bash
   flutter run
   ```

---

## 🔑 Key Credentials

### Admin Login
- **Username**: `root`
- **Password**: `110022`

### Environment Variables Required
```env
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key_min_32_chars
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
```

---

## 📊 Architecture Overview

```
┌─────────────────┐
│  Flutter App    │
│  (Frontend)     │
└────────┬────────┘
         │ HTTP/HTTPS
         │ JSON
         ▼
┌─────────────────┐
│  Express.js     │
│  (Backend API)  │
├─────────────────┤
│ - Controllers   │
│ - Middleware    │
│ - Routes        │
│ - Services      │
└────────┬────────┘
         │ Mongoose ODM
         ▼
┌─────────────────┐
│  MongoDB Atlas  │
│  (Database)     │
└─────────────────┘
```

---

## 🔄 Current vs New Tech Stack

### Current (React + Supabase)
- ✅ React frontend
- ✅ Supabase backend (PostgreSQL)
- ✅ Supabase Auth
- ✅ Edge Functions (Deno)

### New (Flutter + Express + MongoDB)
- 🆕 Flutter frontend (mobile-first)
- 🆕 Express.js backend (Node.js)
- 🆕 MongoDB Atlas (NoSQL)
- 🆕 JWT authentication
- 🆕 Self-hosted/deployed backend

---

## 📋 Migration Checklist

### Backend Development
- [ ] Set up Express.js project
- [ ] Configure MongoDB Atlas
- [ ] Implement User model & authentication
- [ ] Implement Registration flow
- [ ] Implement Admin endpoints
- [ ] Implement Alumni endpoints
- [ ] Implement Mentorship endpoints
- [ ] Implement Sessions endpoints
- [ ] Implement Events endpoints
- [ ] Add error handling
- [ ] Add validation
- [ ] Add security middleware
- [ ] Test all endpoints with Postman
- [ ] Deploy backend

### Flutter Development
- [ ] Create Flutter project
- [ ] Set up project structure
- [ ] Configure API service
- [ ] Implement models
- [ ] Implement authentication
- [ ] Create Splash screen
- [ ] Create Login screens (Student/Admin)
- [ ] Create Registration screen
- [ ] Create Dashboard
- [ ] Create Alumni Directory
- [ ] Create Mentorship features
- [ ] Create Calendar/Sessions
- [ ] Create Events
- [ ] Add state management
- [ ] Add error handling
- [ ] Test on emulator
- [ ] Test on real devices
- [ ] Build and release

---

## 🧪 Testing

### Backend Testing
```bash
# Use Postman or curl
curl -X POST http://localhost:3000/api/v1/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"root","password":"110022"}'
```

### Flutter Testing
```dart
// Run tests
flutter test

// Run on device
flutter run

// Build for production
flutter build apk  // Android
flutter build ios  // iOS
```

---

## 🔐 Security Considerations

1. **Password Hashing**: Using bcrypt with salt rounds
2. **JWT Tokens**: Secure token generation and validation
3. **Rate Limiting**: Prevent brute force attacks
4. **Input Validation**: Sanitize all user inputs
5. **HTTPS**: Use SSL/TLS in production
6. **Environment Variables**: Never commit secrets to Git
7. **CORS**: Configure allowed origins
8. **MongoDB Injection**: Use Mongoose and sanitization

---

## 📦 Deployment Options

### Backend
- **Render** - Free tier available
- **Railway** - Easy deployment
- **Heroku** - Reliable hosting
- **AWS EC2** - Full control
- **DigitalOcean** - VPS hosting
- **Vercel** - Serverless functions

### Flutter App
- **Google Play Store** - Android
- **Apple App Store** - iOS
- **TestFlight** - iOS beta testing
- **Firebase App Distribution** - Beta testing

### Database
- **MongoDB Atlas** - Managed MongoDB (recommended)
- Free tier: 512 MB storage
- Automatic backups
- Global clusters

---

## 🆘 Troubleshooting

### Common Backend Issues

**MongoDB Connection Failed**
```
Solution: Check MONGODB_URI, whitelist IP in Atlas
```

**CORS Error**
```
Solution: Add frontend URL to CORS_ORIGIN in .env
```

**JWT Token Invalid**
```
Solution: Check JWT_SECRET matches, token not expired
```

### Common Flutter Issues

**API Connection Failed on Android Emulator**
```
Solution: Use http://10.0.2.2:3000 instead of localhost
```

**Secure Storage Error**
```
Solution: Set minSdkVersion to 18 in android/app/build.gradle
```

**JSON Serialization Error**
```
Solution: Run flutter pub run build_runner build
```

---

## 📚 Additional Resources

### Backend
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)

### Flutter
- [Flutter Documentation](https://flutter.dev/docs)
- [Provider Package](https://pub.dev/packages/provider)
- [HTTP Package](https://pub.dev/packages/http)
- [Flutter Cookbook](https://flutter.dev/docs/cookbook)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [VS Code](https://code.visualstudio.com/) - Code editor
- [Android Studio](https://developer.android.com/studio) - Flutter IDE

---

## 📝 Notes

- This specification is based on the existing React + Supabase application
- All endpoints maintain the same functionality
- Admin credentials remain: root/110022
- Student login uses registration number as password initially
- JWT tokens expire after 24 hours (configurable)
- All dates use ISO 8601 format

---

## 💡 Next Steps

1. **Start with Backend**
   - Follow IMPLEMENTATION_GUIDE.md
   - Set up MongoDB Atlas
   - Implement core authentication
   - Test with Postman

2. **Build Flutter Frontend**
   - Follow FLUTTER_INTEGRATION.md
   - Start with authentication screens
   - Test API integration
   - Build feature by feature

3. **Deploy & Test**
   - Deploy backend to cloud
   - Update Flutter API config
   - Test on real devices
   - Submit to app stores

---

## 📞 Support

For questions or issues:
1. Check the troubleshooting section
2. Review the specific documentation files
3. Test with Postman to isolate backend issues
4. Check Flutter debug console for frontend issues

---

**Good luck building your AlumniConnect application! 🚀**
