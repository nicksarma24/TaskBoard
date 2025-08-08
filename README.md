# TaskBoards - A Simple Task Management App

Hey there! This is a task management app I built while learning Next.js. It's pretty basic but gets the job done for organizing your tasks into different boards.

## What it does

- **User accounts**: You can register and login (passwords are hashed, so it's safe)
- **Multiple boards**: Create different boards for work, personal stuff, groceries, etc.
- **Tasks**: Add tasks to boards, mark them complete, set due dates
- **Simple UI**: Clean interface that works on desktop and mobile

## Features

### Authentication
- Register/login with email and password
- JWT tokens for keeping you logged in
- Protected routes so only you can see your stuff

### Task Management
- Create boards for different projects/categories
- Add tasks with titles, descriptions, and due dates
- Mark tasks as complete/incomplete
- Delete tasks and boards
- Visual indicators for overdue tasks

### UI Stuff
- Responsive design (works on phone and desktop)
- Toast notifications when you do stuff
- Clean, modern look with Tailwind CSS
- Smooth animations here and there

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Auth**: JWT tokens, bcrypt for passwords
- **Icons**: Lucide React (they look nice)
- **Dates**: date-fns (handles all the date formatting)
- **Database**: Just JSON files for now (simple but works)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Setup

1. Clone the repo:
```bash
git clone <your-repo-url>
cd TaskBoards
```

2. Install stuff:
```bash
npm install
```

3. Run it:
```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

### Environment Variables

Create a `.env.local` file (optional, it'll use a default secret):
```env
JWT_SECRET=your-secret-key-here
```

## Project Structure

```
TaskBoards/
├── app/                    # Next.js app stuff
│   ├── api/               # Backend API routes
│   │   ├── auth/          # Login/register
│   │   ├── boards/        # Board operations
│   │   └── tasks/         # Task operations
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Main layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── BoardList.tsx      # Sidebar with boards
│   ├── CreateBoardModal.tsx
│   ├── CreateTaskModal.tsx
│   ├── Dashboard.tsx      # Main dashboard
│   ├── LoginForm.tsx      # Login form
│   ├── RegisterForm.tsx   # Register form
│   ├── TaskBoardView.tsx  # Board view
│   └── TaskCard.tsx       # Individual task
├── lib/                   # Utilities
│   ├── api.ts            # API client
│   ├── auth.ts           # Auth helpers
│   ├── auth-context.tsx  # Auth context
│   ├── database.ts       # Data storage
│   ├── middleware.ts     # Next.js middleware
│   └── types.ts          # TypeScript types
└── data/                 # JSON data files
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login

### Boards
- `GET /api/boards` - Get your boards
- `POST /api/boards` - Create board
- `PUT /api/boards/[id]` - Update board
- `DELETE /api/boards/[id]` - Delete board

### Tasks
- `GET /api/tasks?boardId=[id]` - Get tasks for a board
- `POST /api/tasks` - Create task
- `PUT /api/tasks/[id]` - Update task
- `DELETE /api/tasks/[id]` - Delete task

## How it works

### Authentication
- Uses JWT tokens stored in localStorage
- Middleware checks tokens on protected routes
- Passwords are hashed with bcrypt

### Data Storage
- Simple JSON file storage in `data/database.json`
- Each user's data is isolated
- Data persists between server restarts

### UI Updates
- Optimistic updates (UI updates immediately)
- Toast notifications for feedback
- Auto-refresh after operations

## Known Issues

- Using JSON files for storage (not great for production)
- No real-time updates (would need WebSockets)
- No image uploads
- No email notifications
- JWT verification in middleware is simplified (for development)

## Future Ideas

- [ ] Real database (PostgreSQL/MongoDB)
- [ ] Real-time updates
- [ ] File attachments
- [ ] Task categories/tags
- [ ] Calendar view
- [ ] Dark mode
- [ ] Email notifications
- [ ] Task templates
- [ ] Better search/filtering

## Deployment

### Vercel (easiest)
```bash
npm run build
vercel --prod
```

### Other platforms
- Netlify works too
- Any platform that supports Next.js

## Contributing

Feel free to submit issues or pull requests! This is a learning project, so any improvements are welcome.

## License

MIT License - do whatever you want with it.

---

That's it! Pretty simple but functional task management app. Built this while learning Next.js and it turned out alright. Let me know if you have any questions or find bugs! 