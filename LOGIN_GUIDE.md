# Login System - Quick Guide

## Overview
Your Disaster Preparedness Education System now uses Firebase Authentication for Sign Up and Login, along with emergency access.

## How It Works

### 1. **Login Page** (`login.html`)
- This is now your entry point
- Users must sign up first, then login with registered credentials
- Login supports "Remember me" with Firebase persistence

### 2. **Sign Up + Login Flow**
1. Open `login.html`
2. Click **Register here**
3. Create account using name, email, and password
4. Return to login and sign in using the same email/password

### 3. **Emergency Access**
- Red "Emergency Access" button on login page
- Bypasses login requirement
- Redirects directly to Emergency Guidelines
- Shows "Emergency" badge in navigation
- Perfect for urgent situations!

## Features

### Authentication
- Firebase email/password authentication
- User credentials are securely managed by Firebase Auth
- Optional "Remember Me" feature (Firebase LOCAL persistence)
- All pages except login require authentication

### User Interface
- User info displayed in navigation bar
- Shows username and access type
- Logout button available on all pages
- Emergency users see special "Emergency" badge

### Security Flow
1. User visits any page → Redirected to login.html
2. User can either:
   - Sign up with email/password, then login → Access all pages
   - Click "Emergency Access" → Direct access to emergency guidelines
3. Once authenticated, user can navigate all pages freely
4. Logout clears session and redirects to login

## File Structure

### New Files Created
- `login.html` - Login page with emergency access
- `auth.js` - Authentication logic and session management

### Modified Files
- `styles.css` - Added login page styling
- All HTML pages - Added authentication script

## Customization

### Configure Firebase
Edit `auth.js` and replace placeholders in `firebaseConfig`:
```javascript
const firebaseConfig = {
   apiKey: "YOUR_FIREBASE_API_KEY",
   authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
   projectId: "YOUR_FIREBASE_PROJECT_ID",
   appId: "YOUR_FIREBASE_APP_ID"
};
```

### Firebase Console Setup
1. Create a Firebase project at console.firebase.google.com
2. Add a Web app and copy config values
3. Go to Authentication -> Sign-in method
4. Enable Email/Password provider

### Change Emergency Redirect
Edit `auth.js` in `emergencyAccess()`:
```javascript
window.location.href = 'emergency-guidelines.html';
```

### Customize Access Control
- Emergency access can be limited to specific pages
- Session duration can be configured
- Can add role-based access if needed

## Testing

1. Open `login.html` in your browser
2. Register a new account from **Register here**
3. Login with the same account credentials
4. Navigate to different pages (should stay logged in)
5. Click logout
6. Try "Emergency Access" button
7. Should redirect to emergency guidelines page

## Notes
- Firebase must be configured before login/signup can work
- Credentials are not stored in local files; they are stored in Firebase Auth
- For production, also validate Firebase tokens on backend APIs
- Session data stored in sessionStorage/localStorage
- Emergency access provides full site access with special badge
