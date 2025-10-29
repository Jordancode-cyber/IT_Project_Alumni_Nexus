# Flutter Frontend Integration Guide
## Connecting to Express + MongoDB Backend

This guide shows how to integrate your Flutter app with the AlumniConnect Express backend.

---

## Flutter Dependencies

Add these to your `pubspec.yaml`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  
  # HTTP & Networking
  http: ^1.1.0
  dio: ^5.4.0
  
  # State Management
  provider: ^6.1.1
  # OR
  riverpod: ^2.4.9
  # OR
  bloc: ^8.1.3
  
  # Storage
  shared_preferences: ^2.2.2
  flutter_secure_storage: ^9.0.0
  
  # JSON Serialization
  json_annotation: ^4.8.1
  
  # UI
  cached_network_image: ^3.3.1
  flutter_svg: ^2.0.9
  
dev_dependencies:
  flutter_test:
    sdk: flutter
  build_runner: ^2.4.7
  json_serializable: ^6.7.1
```

---

## Project Structure

```
lib/
├── main.dart
├── config/
│   ├── api_config.dart
│   └── app_config.dart
├── models/
│   ├── user.dart
│   ├── alumni.dart
│   ├── mentorship_request.dart
│   ├── session.dart
│   └── event.dart
├── services/
│   ├── api_service.dart
│   ├── auth_service.dart
│   ├── alumni_service.dart
│   ├── mentorship_service.dart
│   └── storage_service.dart
├── providers/
│   ├── auth_provider.dart
│   ├── alumni_provider.dart
│   └── mentorship_provider.dart
├── screens/
│   ├── splash_screen.dart
│   ├── login_screen.dart
│   ├── admin_login_screen.dart
│   ├── registration_screen.dart
│   ├── dashboard_screen.dart
│   ├── alumni_directory_screen.dart
│   └── profile_screen.dart
└── widgets/
    ├── alumni_card.dart
    └── custom_button.dart
```

---

## 1. API Configuration

### `lib/config/api_config.dart`

```dart
class ApiConfig {
  // Base URL - Update for production
  static const String baseUrl = 'http://localhost:3000/api/v1';
  // For Android Emulator use: http://10.0.2.2:3000/api/v1
  // For iOS Simulator use: http://localhost:3000/api/v1
  // For Production: https://your-domain.com/api/v1
  
  static const String productionUrl = 'https://api.alumniconnect.edu/api/v1';
  
  // Get current base URL based on environment
  static String get currentBaseUrl {
    const environment = String.fromEnvironment('ENV', defaultValue: 'dev');
    return environment == 'production' ? productionUrl : baseUrl;
  }
  
  // Endpoints
  static const String login = '/auth/login';
  static const String signup = '/auth/signup';
  static const String adminLogin = '/admin/login';
  static const String studentLogin = '/student-login';
  static const String registerStudent = '/register-student';
  static const String alumni = '/alumni';
  static const String mentorshipRequest = '/mentorship/request';
  static const String mentorshipRequests = '/mentorship/requests';
  static const String sessions = '/sessions';
  static const String events = '/events';
  static const String availability = '/availability';
  
  // Timeouts
  static const Duration connectTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
}
```

---

## 2. Models

### `lib/models/user.dart`

```dart
import 'package:json_annotation/json_annotation.dart';

part 'user.g.dart';

@JsonSerializable()
class User {
  final String id;
  final String email;
  final String name;
  final String userType;
  final String? registrationNumber;
  final UserProfile? profile;
  final bool isEmailVerified;
  final bool isActive;
  final DateTime? lastLogin;
  final DateTime createdAt;
  final DateTime updatedAt;

  User({
    required this.id,
    required this.email,
    required this.name,
    required this.userType,
    this.registrationNumber,
    this.profile,
    this.isEmailVerified = false,
    this.isActive = true,
    this.lastLogin,
    required this.createdAt,
    required this.updatedAt,
  });

  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);
  Map<String, dynamic> toJson() => _$UserToJson(this);
}

@JsonSerializable()
class UserProfile {
  final String? program;
  final int? graduationYear;
  final String? bio;
  final String? profileImage;
  final String? phoneNumber;
  final String? linkedIn;

  UserProfile({
    this.program,
    this.graduationYear,
    this.bio,
    this.profileImage,
    this.phoneNumber,
    this.linkedIn,
  });

  factory UserProfile.fromJson(Map<String, dynamic> json) =>
      _$UserProfileFromJson(json);
  Map<String, dynamic> toJson() => _$UserProfileToJson(this);
}
```

### `lib/models/alumni.dart`

```dart
import 'package:json_annotation/json_annotation.dart';

part 'alumni.g.dart';

@JsonSerializable()
class Alumni {
  final String id;
  final String name;
  final String email;
  final String? program;
  final int? graduationYear;
  final String? currentPosition;
  final String? company;
  final String? bio;
  final List<String>? skills;
  final bool mentoringAvailable;
  final String? profileImage;
  final String? linkedIn;
  final DateTime createdAt;
  final DateTime updatedAt;

  Alumni({
    required this.id,
    required this.name,
    required this.email,
    this.program,
    this.graduationYear,
    this.currentPosition,
    this.company,
    this.bio,
    this.skills,
    this.mentoringAvailable = false,
    this.profileImage,
    this.linkedIn,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Alumni.fromJson(Map<String, dynamic> json) => _$AlumniFromJson(json);
  Map<String, dynamic> toJson() => _$AlumniToJson(this);
}
```

---

## 3. API Service

### `lib/services/api_service.dart`

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import 'storage_service.dart';

class ApiException implements Exception {
  final String message;
  final int? statusCode;

  ApiException(this.message, [this.statusCode]);

  @override
  String toString() => message;
}

class ApiService {
  final StorageService _storage = StorageService();

  Future<Map<String, String>> _getHeaders({bool includeAuth = true}) async {
    final headers = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      final token = await _storage.getToken();
      if (token != null) {
        headers['Authorization'] = 'Bearer $token';
      }
    }

    return headers;
  }

  Future<Map<String, dynamic>> get(
    String endpoint, {
    bool requireAuth = true,
  }) async {
    try {
      final url = Uri.parse('${ApiConfig.currentBaseUrl}$endpoint');
      final headers = await _getHeaders(includeAuth: requireAuth);

      print('GET: $url');

      final response = await http
          .get(url, headers: headers)
          .timeout(ApiConfig.receiveTimeout);

      return _handleResponse(response);
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> post(
    String endpoint,
    Map<String, dynamic> data, {
    bool requireAuth = true,
  }) async {
    try {
      final url = Uri.parse('${ApiConfig.currentBaseUrl}$endpoint');
      final headers = await _getHeaders(includeAuth: requireAuth);

      print('POST: $url');
      print('Body: ${jsonEncode(data)}');

      final response = await http
          .post(
            url,
            headers: headers,
            body: jsonEncode(data),
          )
          .timeout(ApiConfig.receiveTimeout);

      return _handleResponse(response);
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> put(
    String endpoint,
    Map<String, dynamic> data, {
    bool requireAuth = true,
  }) async {
    try {
      final url = Uri.parse('${ApiConfig.currentBaseUrl}$endpoint');
      final headers = await _getHeaders(includeAuth: requireAuth);

      print('PUT: $url');

      final response = await http
          .put(
            url,
            headers: headers,
            body: jsonEncode(data),
          )
          .timeout(ApiConfig.receiveTimeout);

      return _handleResponse(response);
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> delete(
    String endpoint, {
    bool requireAuth = true,
  }) async {
    try {
      final url = Uri.parse('${ApiConfig.currentBaseUrl}$endpoint');
      final headers = await _getHeaders(includeAuth: requireAuth);

      print('DELETE: $url');

      final response = await http
          .delete(url, headers: headers)
          .timeout(ApiConfig.receiveTimeout);

      return _handleResponse(response);
    } catch (e) {
      throw _handleError(e);
    }
  }

  Map<String, dynamic> _handleResponse(http.Response response) {
    print('Response status: ${response.statusCode}');
    print('Response body: ${response.body}');

    if (response.statusCode >= 200 && response.statusCode < 300) {
      if (response.body.isEmpty) {
        return {'success': true};
      }
      return jsonDecode(response.body);
    } else {
      final error = jsonDecode(response.body);
      throw ApiException(
        error['error'] ?? 'Request failed',
        response.statusCode,
      );
    }
  }

  ApiException _handleError(dynamic error) {
    print('API Error: $error');

    if (error is ApiException) {
      return error;
    }

    if (error.toString().contains('SocketException')) {
      return ApiException('No internet connection');
    }

    if (error.toString().contains('TimeoutException')) {
      return ApiException('Request timeout. Please try again.');
    }

    return ApiException('An unexpected error occurred');
  }
}
```

---

## 4. Storage Service

### `lib/services/storage_service.dart`

```dart
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';

class StorageService {
  static final StorageService _instance = StorageService._internal();
  factory StorageService() => _instance;
  StorageService._internal();

  final _secureStorage = const FlutterSecureStorage();

  // Token storage (secure)
  Future<void> saveToken(String token) async {
    await _secureStorage.write(key: 'auth_token', value: token);
  }

  Future<String?> getToken() async {
    return await _secureStorage.read(key: 'auth_token');
  }

  Future<void> deleteToken() async {
    await _secureStorage.delete(key: 'auth_token');
  }

  // User data storage (shared preferences)
  Future<void> saveUserData(Map<String, dynamic> userData) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('user_data', jsonEncode(userData));
  }

  Future<Map<String, dynamic>?> getUserData() async {
    final prefs = await SharedPreferences.getInstance();
    final userDataString = prefs.getString('user_data');
    if (userDataString != null) {
      return jsonDecode(userDataString);
    }
    return null;
  }

  Future<void> clearUserData() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('user_data');
  }

  Future<void> clearAll() async {
    await deleteToken();
    await clearUserData();
  }
}
```

---

## 5. Authentication Service

### `lib/services/auth_service.dart`

```dart
import 'package:alumniconnect/models/user.dart';
import 'api_service.dart';
import 'storage_service.dart';
import '../config/api_config.dart';

class AuthService {
  final ApiService _api = ApiService();
  final StorageService _storage = StorageService();

  // User Login
  Future<User> login(String email, String password) async {
    final response = await _api.post(
      ApiConfig.login,
      {
        'email': email,
        'password': password,
      },
      requireAuth: false,
    );

    // Save token
    await _storage.saveToken(response['token']);

    // Save user data
    await _storage.saveUserData(response['user']);

    return User.fromJson(response['user']);
  }

  // User Signup
  Future<User> signup({
    required String email,
    required String password,
    required String name,
    required String userType,
    Map<String, dynamic>? profile,
  }) async {
    final response = await _api.post(
      ApiConfig.signup,
      {
        'email': email,
        'password': password,
        'name': name,
        'userType': userType,
        'profile': profile,
      },
      requireAuth: false,
    );

    // Save token
    await _storage.saveToken(response['token']);

    // Save user data
    await _storage.saveUserData(response['user']);

    return User.fromJson(response['user']);
  }

  // Admin Login
  Future<User> adminLogin(String username, String password) async {
    final response = await _api.post(
      ApiConfig.adminLogin,
      {
        'username': username,
        'password': password,
      },
      requireAuth: false,
    );

    // Save token
    await _storage.saveToken(response['token']);

    // Save user data
    await _storage.saveUserData(response['user']);

    return User.fromJson(response['user']);
  }

  // Student Login
  Future<Map<String, dynamic>> studentLogin(String registrationNumber) async {
    final response = await _api.post(
      ApiConfig.studentLogin,
      {'registrationNumber': registrationNumber},
      requireAuth: false,
    );

    if (response['approved'] == true) {
      // If approved, login with credentials
      return await login(
        response['email'],
        registrationNumber, // Using reg number as password
      ).then((user) => {
            'approved': true,
            'user': user,
          });
    }

    return {
      'approved': false,
      'message': response['message'],
    };
  }

  // Student Registration
  Future<void> registerStudent({
    required String name,
    required String registrationNumber,
    required String program,
    required int yearRegistered,
    required String category,
    required String gender,
  }) async {
    await _api.post(
      ApiConfig.registerStudent,
      {
        'name': name,
        'registrationNumber': registrationNumber,
        'program': program,
        'yearRegistered': yearRegistered,
        'category': category,
        'gender': gender,
      },
      requireAuth: false,
    );
  }

  // Logout
  Future<void> logout() async {
    await _storage.clearAll();
  }

  // Check if user is logged in
  Future<bool> isLoggedIn() async {
    final token = await _storage.getToken();
    return token != null;
  }

  // Get current user
  Future<User?> getCurrentUser() async {
    final userData = await _storage.getUserData();
    if (userData != null) {
      return User.fromJson(userData);
    }
    return null;
  }
}
```

---

## 6. Alumni Service

### `lib/services/alumni_service.dart`

```dart
import '../models/alumni.dart';
import 'api_service.dart';
import '../config/api_config.dart';

class AlumniService {
  final ApiService _api = ApiService();

  // Get all alumni
  Future<List<Alumni>> getAllAlumni() async {
    final response = await _api.get(ApiConfig.alumni, requireAuth: false);

    final alumniList = response['alumni'] as List;
    return alumniList.map((json) => Alumni.fromJson(json)).toList();
  }

  // Get single alumni
  Future<Alumni> getAlumni(String id) async {
    final response = await _api.get(
      '${ApiConfig.alumni}/$id',
      requireAuth: false,
    );

    return Alumni.fromJson(response['alumni']);
  }

  // Create/Update alumni profile
  Future<Alumni> saveAlumniProfile(Map<String, dynamic> profileData) async {
    final response = await _api.post(
      ApiConfig.alumni,
      profileData,
    );

    return Alumni.fromJson(response['alumni']);
  }
}
```

---

## 7. Mentorship Service

### `lib/services/mentorship_service.dart`

```dart
import '../models/mentorship_request.dart';
import 'api_service.dart';
import '../config/api_config.dart';

class MentorshipService {
  final ApiService _api = ApiService();

  // Request mentorship
  Future<MentorshipRequest> requestMentorship({
    required String alumniId,
    required String message,
  }) async {
    final response = await _api.post(
      ApiConfig.mentorshipRequest,
      {
        'alumniId': alumniId,
        'message': message,
      },
    );

    return MentorshipRequest.fromJson(response['request']);
  }

  // Get user's mentorship requests
  Future<List<MentorshipRequest>> getMyRequests() async {
    final response = await _api.get(ApiConfig.mentorshipRequests);

    final requests = response['requests'] as List;
    return requests.map((json) => MentorshipRequest.fromJson(json)).toList();
  }

  // Update request status
  Future<MentorshipRequest> updateRequestStatus({
    required String requestId,
    required String status,
  }) async {
    final response = await _api.put(
      '${ApiConfig.mentorshipRequest}/$requestId',
      {'status': status},
    );

    return MentorshipRequest.fromJson(response['request']);
  }
}
```

---

## 8. Provider (State Management)

### `lib/providers/auth_provider.dart`

```dart
import 'package:flutter/foundation.dart';
import '../models/user.dart';
import '../services/auth_service.dart';

class AuthProvider with ChangeNotifier {
  final AuthService _authService = AuthService();
  User? _user;
  bool _isLoading = false;
  String? _error;

  User? get user => _user;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isAuthenticated => _user != null;

  // Initialize - Check if user is already logged in
  Future<void> initialize() async {
    _isLoading = true;
    notifyListeners();

    try {
      final isLoggedIn = await _authService.isLoggedIn();
      if (isLoggedIn) {
        _user = await _authService.getCurrentUser();
      }
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  // Login
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _user = await _authService.login(email, password);
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Admin Login
  Future<bool> adminLogin(String username, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _user = await _authService.adminLogin(username, password);
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Student Login
  Future<Map<String, dynamic>> studentLogin(String registrationNumber) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final result = await _authService.studentLogin(registrationNumber);
      if (result['approved'] == true) {
        _user = result['user'];
      }
      _isLoading = false;
      notifyListeners();
      return result;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return {'approved': false, 'error': e.toString()};
    }
  }

  // Logout
  Future<void> logout() async {
    await _authService.logout();
    _user = null;
    notifyListeners();
  }

  void clearError() {
    _error = null;
    notifyListeners();
  }
}
```

---

## 9. Main App Setup

### `lib/main.dart`

```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'providers/auth_provider.dart';
import 'screens/splash_screen.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()..initialize()),
        // Add other providers here
      ],
      child: MaterialApp(
        title: 'AlumniConnect',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          primarySwatch: Colors.blue,
          useMaterial3: true,
        ),
        home: const SplashScreen(),
      ),
    );
  }
}
```

---

## 10. Example Login Screen

### `lib/screens/login_screen.dart`

```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  Future<void> _handleLogin() async {
    if (_formKey.currentState!.validate()) {
      final authProvider = context.read<AuthProvider>();
      
      final success = await authProvider.login(
        _emailController.text.trim(),
        _passwordController.text,
      );

      if (success && mounted) {
        Navigator.pushReplacementNamed(context, '/dashboard');
      } else if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(authProvider.error ?? 'Login failed'),
            backgroundColor: Colors.red,
          ),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Login'),
      ),
      body: Consumer<AuthProvider>(
        builder: (context, authProvider, child) {
          return Padding(
            padding: const EdgeInsets.all(16.0),
            child: Form(
              key: _formKey,
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  TextFormField(
                    controller: _emailController,
                    decoration: const InputDecoration(
                      labelText: 'Email',
                      border: OutlineInputBorder(),
                    ),
                    keyboardType: TextInputType.emailAddress,
                    validator: (value) {
                      if (value == null || value.isEmpty) {
                        return 'Please enter your email';
                      }
                      return null;
                    },
                  ),
                  const SizedBox(height: 16),
                  TextFormField(
                    controller: _passwordController,
                    decoration: const InputDecoration(
                      labelText: 'Password',
                      border: OutlineInputBorder(),
                    ),
                    obscureText: true,
                    validator: (value) {
                      if (value == null || value.isEmpty) {
                        return 'Please enter your password';
                      }
                      return null;
                    },
                  ),
                  const SizedBox(height: 24),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: authProvider.isLoading ? null : _handleLogin,
                      child: authProvider.isLoading
                          ? const CircularProgressIndicator()
                          : const Text('Login'),
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
```

---

## Testing Connection

### 1. Update API Base URL

For testing on real device/emulator:
- **Android Emulator**: `http://10.0.2.2:3000/api/v1`
- **iOS Simulator**: `http://localhost:3000/api/v1`
- **Real Device**: `http://YOUR_COMPUTER_IP:3000/api/v1`

### 2. Run Flutter App

```bash
flutter pub get
flutter run
```

### 3. Test Login Flow

1. Open app
2. Navigate to login screen
3. Enter credentials
4. Verify token is saved
5. Check if user is redirected to dashboard

---

## Error Handling Best Practices

```dart
try {
  final result = await authService.login(email, password);
  // Handle success
} on ApiException catch (e) {
  if (e.statusCode == 401) {
    // Show "Invalid credentials"
  } else if (e.statusCode == 500) {
    // Show "Server error"
  } else {
    // Show generic error
  }
} catch (e) {
  // Show "Unexpected error"
}
```

---

## Production Checklist

- ✅ Update API base URL to production
- ✅ Enable HTTPS
- ✅ Implement proper error handling
- ✅ Add loading states
- ✅ Implement token refresh logic
- ✅ Add offline support
- ✅ Implement caching
- ✅ Add analytics
- ✅ Test on real devices
- ✅ Optimize network calls

---

## Additional Resources

- [Flutter HTTP Package](https://pub.dev/packages/http)
- [Dio Package (Advanced)](https://pub.dev/packages/dio)
- [Provider State Management](https://pub.dev/packages/provider)
- [Secure Storage](https://pub.dev/packages/flutter_secure_storage)
