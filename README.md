# User Management Web App with Admin Gmail OAuth

This is a simple web application to manage user records. Access to the admin panel is protected by Google OAuth.

## 🚀 Getting Started

### 1. Google Cloud Console Setup (OAuth Credentials)
To make the login work, you need to create a project in the Google Cloud Console:

1.  **Create a Project**:
    - Go to [Google Cloud Console](https://console.cloud.google.com/).
    - Click on the project dropdown (top left) and select **"New Project"**.
    - Give it a name (e.g., `user-management-app`) and click **Create**.

2.  **Configure OAuth Consent Screen**:
    - Go to **APIs & Services** > **OAuth consent screen**.
    - Select **External** (unless you have a Google Workspace organization) and click **Create**.
    - Fill in the required app information:
        - **App name**: `User Management App`
        - **User support email**: Your email.
        - **Developer contact info**: Your email.
    - Click **Save and Continue** through the scopes and test users sections.

3.  **Create OAuth Credentials**:
    - Go to **APIs & Services** > **Credentials**.
    - Click **+ Create Credentials** > **OAuth client ID**.
    - Select **Web application** as the Application type.
    - **Authorized JavaScript origins**: 
        - `http://localhost:3000`
        - `https://your-app-name.onrender.com` (when deployed)
    - **Authorized redirect URIs**:
        - `http://localhost:3000/auth/google/callback`
        - `https://your-app-name.onrender.com/auth/google/callback` (when deployed)
    - Click **Create**. Copy the **Client ID** and **Client Secret**.

### 2. MongoDB Atlas Setup (Cloud Database)
Since the app uses MongoDB Atlas for permanent data storage:

1.  **Create an Account**:
    - Sign up for a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2.  **Build a Cluster**:
    - Create a **Shared (Free)** cluster.
    - Choose your preferred region (e.g., AWS / US-East-1).
3.  **Configure Network Access**:
    - Go to **Network Access** $\rightarrow$ **Add IP Address**.
    - Select **"Allow Access From Anywhere"** (`0.0.0.0/0`). This is required for cloud hosting like Render.
4.  **Create Database User**:
    - Go to **Database Access** $\rightarrow$ **Add New Database User**.
    - Set a username and password (keep these safe!).
5.  **Get Connection String**:
    - Go to **Database** $\rightarrow$ **Connect** $\rightarrow$ **Connect your application**.
    - Copy the connection string (it looks like `mongodb+srv://<username>:<password>@cluster...`).
    - Replace `<password>` with your actual database user password.

### 3. Environment Configuration
Create a `.env` file in the root directory and add your credentials:

```env
PORT=3000
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
SESSION_SECRET=a_long_random_secret_string_here
MONGODB_URI=your_mongodb_atlas_connection_string_here
```

### 4. Running the Application
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Access the app at `http://localhost:3000`.

## 🛠️ Features
- **Admin Authentication**: Secure login using Gmail OAuth.
- **User CRUD**:
    - Add new users with username, mobile, address, and Aadhar card number.
    - View a comprehensive list of all registered users.
    - Update existing user details.
    - Delete users from the database.
- **Database**: Cloud-hosted MongoDB Atlas backend for permanent persistence.
- **UI**: Responsive design using Bootstrap 5.
