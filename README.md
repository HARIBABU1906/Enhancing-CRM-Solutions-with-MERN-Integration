# MERN Personal Task Manager

A full-stack web application for managing personal tasks efficiently. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Real-time UI Updates**: Instant feedback on task operations
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Task Status**: Mark tasks as completed/incomplete
- **Beautiful UI**: Modern gradient design with smooth animations

## Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

## Project Structure

```
mern-task-manager/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (Login, Register, Dashboard)
│   │   ├── components/    # Reusable components (TaskForm, TaskList, TaskItem)
│   │   ├── services/      # API service layer
│   │   ├── context/       # React Context (Authentication)
│   │   ├── styles/        # CSS files
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── package.json
│
├── server/                # Express backend
│   ├── models/           # Mongoose schemas (User, Task)
│   ├── routes/           # API routes (auth, tasks)
│   ├── middleware/       # Auth middleware
│   ├── app.js            # Express app setup
│   ├── package.json      # Dependencies
│   └── .env              # Environment variables
│
├── .env                  # Root environment variables
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas cloud)
- VS Code (recommended)
- Git

## Installation & Setup

### 1. Clone or Download the Project

```bash
cd mern-task-manager
```

### 2. Backend Setup

```bash
cd server
npm install
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_secret_key_here
PORT=5000
VITE_API_URL=http://localhost:5000
```

**For MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager
```

## Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Build

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

## API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - Login user

### Tasks
- **GET** `/api/tasks` - Get all tasks for user
- **POST** `/api/tasks` - Create new task
- **PUT** `/api/tasks/:id` - Update task
- **DELETE** `/api/tasks/:id` - Delete task

## API Request Examples

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login User
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Task
```bash
POST http://localhost:5000/api/tasks
Authorization: token_here
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish MERN task manager"
}
```

### Get All Tasks
```bash
GET http://localhost:5000/api/tasks
Authorization: token_here
```

### Update Task
```bash
PUT http://localhost:5000/api/tasks/task_id
Authorization: token_here
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

### Delete Task
```bash
DELETE http://localhost:5000/api/tasks/task_id
Authorization: token_here
```

## Testing with Postman

1. Open Postman
2. Create a new request collection
3. Test each endpoint following the examples above
4. Use the token received from login in the Authorization header for protected routes

## User Flow

1. **User Registration**: New users can create an account
2. **User Login**: Authenticated users receive a JWT token
3. **Dashboard Access**: Protected routes require valid token
4. **Task Management**: Users can CRUD their tasks
5. **Logout**: Token is cleared from localStorage

## Error Handling

The application includes:
- Input validation on frontend and backend
- JWT token verification
- MongoDB connection error handling
- API error responses with descriptive messages
- User-friendly error notifications

## Deployment

### Deployment Options
- **Heroku** - Easy deployment with Procfile
- **Render** - Modern cloud platform
- **Vercel** - Frontend only
- **AWS** - Full-stack deployment
- **Digital Ocean** - VPS option

### Deployment Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "MERN Task Manager"
   git branch -M main
   git remote add origin <repository_url>
   git push -u origin main
   ```

2. **Deploy Backend** (using Render):
   - Connect GitHub repository
   - Set environment variables
   - Deploy

3. **Deploy Frontend** (using Vercel):
   - Update API_URL in environment
   - Connect GitHub repository
   - Deploy

## Performance Optimization

- Lazy loading of pages
- Efficient state management
- API request debouncing
- CSS minification
- Image optimization

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Environment variable management
- Input validation
- Protected routes

## Troubleshooting

### Backend won't connect to MongoDB
- Verify MongoDB is running locally or check Atlas connection string
- Check `.env` MONGO_URI value

### Frontend can't reach backend
- Ensure backend is running on port 5000
- Check VITE_API_URL in `.env`
- Verify CORS is enabled in backend

### Port already in use
- Change PORT in `.env`
- Kill process: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

## Future Enhancements

- Task categories/tags
- Task priorities
- Due dates and reminders
- File attachments
- Collaborative tasks
- Dark mode
- Email notifications
- Two-factor authentication

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
- Check the troubleshooting section
- Review error messages
- Check browser console and server logs

## Author

Created as a learning project for full-stack MERN development.

---

**Last Updated**: January 2026
