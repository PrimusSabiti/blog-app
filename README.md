# 📰 Blog Platform / Content Management System (CMS)

A full-featured blog platform built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring user authentication, CRUD operations for blog posts, commenting system, and a modern responsive UI.

## 🚀 Features

### ✅ User Authentication
- **Register/Login** with JWT token authentication
- **Protected routes** for post creation and management
- **User profiles** with avatar and bio support
- **Admin role** support for content moderation

### ✍️ CRUD Blog Posts
- **Create, Read, Update, Delete** posts with rich text editor
- **Markdown support** for content formatting
- **Draft/Published** status management
- **Tags and categories** for post organization
- **Featured images** for posts
- **Read time estimation** and view tracking
- **Like/unlike** functionality

### 💬 Comments System
- **Nested comments** with replies
- **Real-time** comment display
- **Like/unlike** comments
- **Edit and delete** comments (author/admin only)
- **Author tagging** in comments

### 📦 RESTful API
- **Modular Express backend** with organized routes
- **Comprehensive API endpoints** for users, posts, and comments
- **Input validation** and error handling
- **Pagination** support for large datasets
- **Search and filtering** capabilities

### 🎨 Responsive Frontend UI
- **Modern React components** with hooks
- **Responsive design** for all devices
- **Real-time updates** for posts and comments
- **Beautiful UI** with Tailwind CSS styling
- **Loading states** and error handling

### ☁️ Persistent Storage
- **MongoDB** database with Mongoose ODM
- **Data relationships** between users, posts, and comments
- **Timestamps** for all content
- **Indexing** for optimal performance

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logger

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications
- **React Markdown** - Markdown rendering
- **Date-fns** - Date utilities

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-platform
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Configuration**
   ```bash
   # Copy environment example
   cp env.example .env
   
   # Edit .env file with your configuration
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blog-platform
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=30d
   ```

4. **Start the development servers**
   ```bash
   # Start both server and client (recommended)
   npm run dev
   
   # Or start them separately
   npm run server    # Backend on port 5000
   npm run client    # Frontend on port 3000
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🗄️ Database Schema

### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  avatar: String (optional),
  bio: String (optional),
  isAdmin: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  title: String (required),
  content: String (required),
  excerpt: String (auto-generated),
  author: ObjectId (ref: User),
  tags: [String],
  featuredImage: String,
  status: String (enum: ['draft', 'published']),
  readTime: Number (auto-calculated),
  views: Number (default: 0),
  likes: [ObjectId] (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  content: String (required),
  author: ObjectId (ref: User),
  post: ObjectId (ref: Post),
  parentComment: ObjectId (ref: Comment, optional),
  likes: [ObjectId] (ref: User),
  isEdited: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all published posts (with pagination, search, tags)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like/unlike post (protected)
- `GET /api/posts/user/me` - Get current user's posts (protected)

### Comments
- `GET /api/comments/post/:postId` - Get comments for a post
- `POST /api/comments` - Create new comment (protected)
- `PUT /api/comments/:id` - Update comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `POST /api/comments/:id/like` - Like/unlike comment (protected)
- `GET /api/comments/user/me` - Get current user's comments (protected)

## 🎯 Key Features Explained

### Authentication System
- JWT-based authentication with secure token storage
- Password hashing with bcryptjs
- Protected routes with middleware
- User session management

### Post Management
- Rich text editor with markdown support
- Draft and published status
- Tag-based categorization
- Featured image support
- Read time calculation
- View tracking

### Comment System
- Nested comments with unlimited depth
- Real-time comment updates
- Like/unlike functionality
- Edit and delete capabilities
- Author permissions

### Search and Filtering
- Full-text search across titles and content
- Tag-based filtering
- Pagination for large datasets
- Sort by date, popularity, etc.

## 🚀 Deployment

### Backend Deployment (Render/Heroku)
1. Set environment variables
2. Configure MongoDB Atlas connection
3. Deploy to your preferred platform

### Frontend Deployment (Netlify/Vercel)
1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Configure environment variables

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRE=30d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🔮 Future Enhancements

- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Advanced search filters
- [ ] User roles and permissions
- [ ] Analytics dashboard
- [ ] RSS feeds
- [ ] SEO optimization
- [ ] Dark mode theme
- [ ] Mobile app

---

**Built with ❤️ using the MERN stack**

## Improvements in this iteration
- Enforced `JWT_SECRET` presence on server start.
- Added ObjectId validation middleware on ID routes.
- Fixed like/unlike logic for posts and comments using safe ObjectId comparisons.
- Replaced deprecated `remove()` with `deleteOne()`.
- Added virtual `replies` to `Comment` and ensured virtuals serialize.
- Added text and field indexes to `Post` for better search and query performance.
- Sanitized pagination inputs and capped limits.
- Expanded `.gitignore` to exclude env, logs, and build artifacts. 