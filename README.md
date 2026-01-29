# 🎓 Find-a-Study-Buddy Platform

A full-stack web application that helps students find compatible study partners for classes and projects.

## 📋 Features

- **User Authentication**: Secure login with college email and JWT-based authentication
- **User Profiles**: Create and manage personal profiles with class listings
- **Class Management**: Browse, join, and create classes
- **Smart Search**: Find students enrolled in the same classes
- **Connection System**: Send and manage connection requests with other students
- **Real-Time Chat**: WebSocket-powered instant messaging with study buddies
- **Responsive Design**: Beautiful Material-UI interface that works on all devices

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.io** - Real-time chat
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
Study/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context (Auth, Socket)
│   │   ├── pages/         # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── server.js          # Entry point
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd "c:\Users\Meghana SH\Desktop\Study"
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Configure Backend Environment**
   - Copy `.env.example` to `.env`:
     ```bash
     copy .env.example .env
     ```
   - Update the `.env` file with your configuration:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/study-buddy
     JWT_SECRET=your_secret_key_here
     CLIENT_URL=http://localhost:3000
     ```

4. **Setup Frontend**
   ```bash
   cd ..\client
   npm install
   ```

5. **Configure Frontend Environment**
   - Copy `.env.example` to `.env`:
     ```bash
     copy .env.example .env
     ```
   - Update if needed (default values should work):
     ```
     REACT_APP_API_URL=http://localhost:5000/api
     REACT_APP_SOCKET_URL=http://localhost:5000
     ```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start Backend Server** (in `server` directory)
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

3. **Start Frontend** (in `client` directory, new terminal)
   ```bash
   npm start
   ```
   Application will open at http://localhost:3000

## 📖 Usage Guide

### 1. Registration
- Navigate to http://localhost:3000/register
- Fill in your details with a valid college email
- Create a strong password

### 2. Profile Setup
- After login, go to Profile page
- Add your major, year, and bio
- This helps others find and connect with you

### 3. Add Classes
- Visit the Classes page
- Search for existing classes or create new ones
- Add classes you're enrolled in

### 4. Find Study Buddies
- Use the Search page to find students
- Filter by name, major, or year
- View students in your classes

### 5. Connect
- Send connection requests to potential study partners
- Manage received and sent requests in Connections page
- Accept/reject incoming connection requests

### 6. Chat
- Once connected, start chatting in real-time
- Share study plans, discuss assignments
- Coordinate study sessions

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes with middleware
- Input validation with express-validator
- CORS configuration

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/search` - Search users
- `POST /api/users/classes` - Add class to profile
- `DELETE /api/users/classes/:classId` - Remove class

### Classes
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get class by ID
- `POST /api/classes` - Create new class
- `GET /api/classes/:id/students` - Get students in class

### Connections
- `POST /api/connections/request` - Send connection request
- `GET /api/connections/received` - Get received requests
- `GET /api/connections/sent` - Get sent requests
- `GET /api/connections` - Get accepted connections
- `PUT /api/connections/:id/accept` - Accept request
- `PUT /api/connections/:id/reject` - Reject request
- `DELETE /api/connections/:id` - Delete connection

### Chat
- `GET /api/chat/conversations` - Get all conversations
- `POST /api/chat/conversations` - Create conversation
- `GET /api/chat/conversations/:id/messages` - Get messages
- `POST /api/chat/messages` - Send message
- `PUT /api/chat/messages/:id/read` - Mark as read

## 🚢 Deployment

### Backend (Render/Heroku)

1. Create account on Render or Heroku
2. Create new Web Service
3. Connect your GitHub repository
4. Set environment variables
5. Deploy

### Frontend (Vercel/Netlify)

1. Create account on Vercel or Netlify
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variables
6. Deploy

### Database (MongoDB Atlas)

1. Create free cluster on MongoDB Atlas
2. Whitelist your IP or allow all IPs (0.0.0.0/0)
3. Create database user
4. Get connection string
5. Update `MONGODB_URI` in backend `.env`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Email verification for college emails
- [ ] OAuth integration (Google Login)
- [ ] Profile pictures upload
- [ ] Study group creation (multi-user chats)
- [ ] Calendar integration for study sessions
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Video call integration
- [ ] Study session scheduling
- [ ] File sharing in chat
- [ ] Rating system for study partners

## 🐛 Known Issues

- Socket.io reconnection on network issues needs improvement
- Large file attachments not yet supported in chat
- Email verification not implemented yet

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Material-UI for the beautiful components
- Socket.io for real-time functionality
- MongoDB for the flexible database

---

**Happy Studying! 📚**

For questions or support, please open an issue in the repository.
