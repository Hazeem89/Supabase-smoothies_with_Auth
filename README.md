# Supa Smoothies

A React application for managing and sharing smoothie recipes, powered by Supabase.

## Screenshots

### Home Page (Not Logged In)
![Home Page - Not Logged In](screenshots/Home%20not%20logged%20in.png)

### Sign Up
![Sign Up](screenshots/Sign%20Up.png)

### Login
![Login](screenshots/Login.png)

### Home Page (Logged In)
![Home Page - Logged In](screenshots/Logged-in%20user.png)

## Features

- **User Authentication** - Sign up, log in, and log out with email verification
- **Create Smoothies** - Add new smoothie recipes with title, recipe instructions, and rating
- **Browse Smoothies** - View all smoothies with sorting options (newest, rating, title)
- **Update & Delete** - Edit or remove your own smoothie recipes
- **Protected Routes** - Only authenticated users can create and manage smoothies

## Tech Stack

- **Frontend**: React 18, React Router v6
- **Backend**: Supabase (PostgreSQL database + Authentication)
- **Icons**: React Icons
- **Styling**: CSS with glassmorphism effects and animations

## Supabase Setup

### Database Schema

The application uses a `smoothies` table with the following structure:

| Column | Type | Description |
|--------|------|-------------|
| `id` | int8 | Primary key, auto-generated |
| `created_at` | timestamptz | Timestamp when the smoothie was created |
| `title` | text | Name of the smoothie |
| `recipe` | text | Recipe instructions |
| `rating` | int2 | Rating from 1-10 |
| `user_id` | uuid | Foreign key referencing `auth.users(id)` |

### Row Level Security (RLS) Policies

This application uses Supabase's Row Level Security to ensure users can only manage their own data. The following RLS policies are configured on the `smoothies` table:

#### 1. Enable RLS
```sql
ALTER TABLE smoothies ENABLE ROW LEVEL SECURITY;
```

#### 2. SELECT Policy (Public Read)
Everyone can view all smoothies:
```sql
CREATE POLICY "Anyone can view smoothies"
ON smoothies FOR SELECT
USING (true);
```

#### 3. INSERT Policy (Authenticated Users Only)
Users can only create smoothies with their own `user_id`:
```sql
CREATE POLICY "Users can insert their own smoothies"
ON smoothies FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

#### 4. UPDATE Policy (Owner Only)
Users can only update smoothies they created:
```sql
CREATE POLICY "Users can update their own smoothies"
ON smoothies FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

#### 5. DELETE Policy (Owner Only)
Users can only delete smoothies they created:
```sql
CREATE POLICY "Users can delete their own smoothies"
ON smoothies FOR DELETE
USING (auth.uid() = user_id);
```

### Authentication

The app uses Supabase Auth with email/password authentication. Key features:
- Email verification on sign up
- Automatic session management
- Protected routes for authenticated users

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- A Supabase account and project

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Supabase-Tutorial-for-Beginners-starter-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Supabase:

   Create a file at `src/config/supabaseClient.js` with your Supabase credentials:
   ```javascript
   import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = 'YOUR_SUPABASE_URL'
   const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'

   const supabase = createClient(supabaseUrl, supabaseKey)

   export default supabase
   ```

4. Set up your Supabase database using the SQL commands above.

5. Start the development server:
   ```bash
   npm start
   ```

   The app will open at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the app in development mode |
| `npm run build` | Build the app for production |
| `npm test` | Run the test suite |

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── AuthLayout.jsx
│   │   ├── LoginForm.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── SignupForm.jsx
│   └── SmoothieCard.jsx
├── config/
│   └── supabaseClient.js
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Create.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Smoothiedetail.jsx
│   └── Update.jsx
├── App.jsx
├── index.js
└── index.css
```

## License

This project is for educational purposes.
