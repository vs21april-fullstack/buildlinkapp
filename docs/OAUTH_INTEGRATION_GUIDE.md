📄 OAuth Integration Documentation
Google & Facebook Login Setup
📌 Overview

This document explains the setup required to enable Google and Facebook login (OAuth authentication) for the application.
These login options allow users to sign in securely using their existing Google or Facebook accounts instead of creating a new password.

⚙️ What Needs to Be Set Up

To activate OAuth login, the following external accounts and configurations are required:

🔐 1. Supabase Authentication Setup

The application uses Supabase as the authentication system.

Required details from Supabase:

Authentication settings enabled for Google and Facebook providers

These settings are managed inside the Supabase dashboard.

🌐 2. Google Login Setup (Google Cloud Platform)

To enable Google login, a Google developer configuration is required.

Required Steps:
Create a project in Google Cloud Console
Configure OAuth consent screen (app name, email, and permissions)
Create OAuth credentials for a web application
Add authorized redirect URL provided by Supabase
Required Information Generated:
Google Client ID
Google Client Secret
📘 3. Facebook Login Setup (Meta Developers)

To enable Facebook login, a Facebook developer app must be created.

Required Steps:
Create an app in Meta Developers portal
Add “Facebook Login” product to the app
Configure OAuth settings
Add authorized redirect URL provided by Supabase
Required Information Generated:
Facebook App ID
Facebook App Secret
🔗 4. Connection with Supabase

Once Google and Facebook credentials are created:

They must be added inside Supabase authentication provider settings
Supabase handles the authentication flow and user session management
After setup, users can log in using Google or Facebook buttons on the application
🔄 How the Login Flow Works
User selects Google or Facebook login
User is redirected to the selected provider (Google/Facebook)
User approves login permissions
Provider sends user back to the application
System verifies authentication
User is logged in and redirected to the dashboard
📦 Deliverables Covered
Google login integration capability
Facebook login integration capability
Secure authentication flow using Supabase
Redirect-based login handling
Session-based dashboard access
⚠️ Important Notes
Google and Facebook developer accounts are required to activate this feature
Credentials must be configured correctly for login to work
Without these setups, OAuth login will not function
All authentication is securely handled through Supabase
🚀 Summary

Once the required Google and Facebook developer configurations are completed and connected with Supabase, users will be able to securely log in using their social accounts with no additional development changes required.