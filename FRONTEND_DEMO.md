# Frontend Demo Instructions

## 🚀 Quick Start

1. **Start the frontend only:**
   ```powershell
   .\start-frontend-only.ps1
   ```

2. **Open your browser:**
   - Go to: http://localhost:3000

## 👤 Demo Accounts

The system comes with pre-created demo accounts:

### Student Account
- **Email:** student@demo.com
- **Password:** password123
- **Role:** Student

### Industry Account  
- **Email:** industry@demo.com
- **Password:** password123
- **Role:** Industry

### Admin Account
- **Email:** admin@demo.com
- **Password:** password123
- **Role:** Admin

## 🔧 How It Works

- **No Backend Required:** All authentication uses localStorage
- **Persistent Data:** User accounts and profiles are saved in browser storage
- **Role-Based Navigation:** Login redirects to appropriate dashboard based on role
- **Mock Authentication:** Simulates real authentication without API calls

## 📝 Create New Accounts

You can also create new accounts:

1. Click "Create a new account" on the login page
2. Choose your role (Student or Industry)
3. Fill in the registration form
4. Click "Create account"
5. You'll be automatically logged in and redirected to your dashboard

## 🎯 What You Can Test

### Student Features
- Profile setup and management
- View internship recommendations
- Apply for internships
- Track application status
- View statistics

### Industry Features
- Company profile setup
- Post internship opportunities
- View candidate applications
- Manage applications
- View hiring statistics

### Admin Features
- System dashboard
- User management
- Reports and analytics
- System health monitoring

## 🔄 Reset Demo Data

To reset all demo data:
1. Open browser Developer Tools (F12)
2. Go to Application tab
3. Clear Local Storage
4. Refresh the page

## ⚠️ Important Notes

- This is a **frontend-only demo**
- No real backend or database is used
- Data is stored in browser localStorage
- Some features may show "Coming soon" or mock data
- Perfect for UI/UX demonstration and testing

## 🐛 Troubleshooting

**Login not working?**
- Check if you're using the correct demo email/password
- Clear browser cache and try again

**Page not loading?**
- Make sure the frontend is running on port 3000
- Check browser console for errors

**Data not persisting?**
- Ensure localStorage is enabled in your browser
- Check if you're in private/incognito mode (localStorage may be disabled)

## 🎉 Enjoy the Demo!

This frontend demo showcases the complete PM Internship System interface with working authentication and navigation. Perfect for presentations and user testing!
