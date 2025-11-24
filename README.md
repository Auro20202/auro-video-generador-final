# AUro - Corporate Video Generation Platform

AUro is an enterprise B2B SaaS platform that transforms corporate procedures, training materials, and protocols into professional videos using AI. Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Project Status - Phase 1: Database + Auth ✅

**Completed Features:**
- ✅ Complete database schema with 5 tables (companies, users, subscriptions, templates, videos)
- ✅ Row Level Security (RLS) policies for all tables
- ✅ Supabase Storage bucket for company logos
- ✅ Full authentication system (signup + login)
- ✅ Logo upload with automatic color extraction
- ✅ Route protection middleware
- ✅ Type-safe Supabase client utilities

**Upcoming Phases:**
- **Phase 2**: Dashboard with dynamic theming
- **Phase 3**: Full i18n system (ES/EN/FR/DE/PT)
- **Phase 4**: Landing page polish and white-label signup

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Color Extraction:** node-vibrant
- **Deployment:** Vercel (recommended)

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works fine)
- Git

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd auro-platform
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Project Settings** → **API**
3. Copy the following values:
   - Project URL
   - `anon` public key
   - `service_role` secret key (⚠️ Keep this secret!)

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 4. Database Setup

The database schema is already applied through Supabase migrations. You can verify by running:

```bash
# Check tables exist
npm run db:check
```

All tables should be created with RLS enabled:
- `companies` - Company information and branding
- `users` - User profiles (extends auth.users)
- `subscriptions` - Subscription plans and limits
- `templates` - Video templates
- `videos` - Generated videos

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### 6. Test the Signup Flow

1. Navigate to `/signup`
2. Fill in company name, email, and password
3. Optionally upload a company logo (colors will be extracted automatically)
4. Submit the form
5. Check Supabase dashboard to see:
   - New user in Authentication
   - New company record in `companies` table
   - New user profile in `users` table
   - Logo uploaded to `company-logos` bucket

---

## Project Structure

```
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── signup/route.ts    # Signup API with rollback
│   │       └── login/route.ts     # Login API
│   ├── login/page.tsx             # Login page
│   ├── signup/page.tsx            # Signup page with logo upload
│   ├── globals.css                # Global styles with blue theme
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Landing page
│
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── navbar.tsx                 # Main navigation
│   ├── hero-section.tsx           # Hero section
│   ├── pricing-section.tsx        # Pricing with toggle
│   ├── testimonial-section.tsx    # Testimonial card
│   └── ...                        # Other sections
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser Supabase client
│   │   └── server.ts              # Server Supabase client (+ admin)
│   └── utils/
│       ├── color-extraction.ts    # Logo color extraction utilities
│       └── ...
│
├── types/
│   └── supabase.ts                # TypeScript types for database
│
├── middleware.ts                  # Auth middleware & route protection
├── .env.example                   # Environment variables template
└── README.md                      # This file
```

---

## Database Schema

### Companies Table
```sql
companies (
  id uuid PRIMARY KEY,
  created_at timestamptz,
  name text,
  logo text,                      -- URL to logo in Storage
  colors jsonb,                   -- {"primary": "#...", "secondary": "#...", "accent": "#..."}
  voice text,
  plan text                       -- starter | pro | business | enterprise
)
```

### Users Table
```sql
users (
  id uuid PRIMARY KEY,            -- References auth.users(id)
  email text UNIQUE,
  role text,                      -- admin | user | viewer
  company_id uuid,                -- FK to companies
  created_at timestamptz
)
```

### Subscriptions Table
```sql
subscriptions (
  id uuid PRIMARY KEY,
  company_id uuid,                -- FK to companies
  plan text,
  start_date timestamptz,
  end_date timestamptz,
  videos_limit int
)
```

### Templates Table
```sql
templates (
  id uuid PRIMARY KEY,
  created_at timestamptz,
  company_id uuid,                -- NULL = global template
  name text,
  colors jsonb,
  logo text,
  voice text,
  structure jsonb                 -- Template scene structure
)
```

### Videos Table
```sql
videos (
  id serial PRIMARY KEY,
  created_at timestamptz,
  user_id uuid,                   -- FK to users
  company_id uuid,                -- FK to companies
  inputs jsonb,                   -- User input data
  plantilla_id uuid,              -- FK to templates
  status text,                    -- pending | processing | completed | failed
  result_url text,                -- URL to final video
  thumbnail_url text
)
```

---

## Row Level Security (RLS)

All tables have RLS enabled with strict policies:

- **Users** can only view/update their own profile
- **Companies** can only be viewed by their members
- **Subscriptions** are visible to company members, manageable by admins only
- **Templates** - Global templates (company_id=NULL) visible to all; company templates only to members
- **Videos** - Users can only see videos from their own company

---

## API Routes

### POST `/api/auth/signup`

Creates a new user account with company.

**Request (FormData):**
```typescript
{
  email: string
  password: string
  companyName: string
  logo?: File                     // Optional company logo
  colors?: string                 // Optional JSON string with colors
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    userId: string
    companyId: string
    email: string
    companyName: string
    colors: CompanyColors
    logoUrl: string | null
  }
}
```

**Error Handling:**
- Validates all inputs
- Uploads logo to Storage
- Extracts colors from logo
- Creates auth user, company, and user profile
- **Rolls back all changes on any failure**

### POST `/api/auth/login`

Authenticates a user.

**Request (JSON):**
```typescript
{
  email: string
  password: string
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    user: User
    profile: UserProfile
  }
}
```

---

## Color Extraction

When a user uploads a logo during signup, the system automatically extracts a color palette:

1. **Client-side** (preferred): Extract colors in browser using FileReader
2. **Server-side** (fallback): Use node-vibrant to process the uploaded image

Extracted colors are stored in `companies.colors`:
```json
{
  "primary": "#3b82f6",
  "secondary": "#64748b",
  "accent": "#3b82f6"
}
```

These colors will be used in Phase 2 for dynamic dashboard theming.

---

## Middleware & Route Protection

The middleware (`middleware.ts`) handles:

1. **Session Refresh**: Keeps Supabase auth session fresh
2. **Dashboard Protection**: Redirects unauthenticated users to `/login`
3. **Auth Page Redirect**: Redirects authenticated users from `/login` and `/signup` to dashboard

Protected routes:
- `/dashboard/*` - Requires authentication
- `/onboarding/*` - Requires authentication

---

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npm run typecheck
```

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

Vercel automatically:
- Detects Next.js
- Enables Edge Functions
- Configures caching
- Sets up preview deployments

### Environment Variables for Production

Make sure to add these in your hosting platform:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## Troubleshooting

### "Permission denied for schema auth"
This is normal - we don't have direct access to the `auth` schema. Our RLS policies work around this by using `auth.uid()` function which is available.

### Logo upload fails
1. Check that the Storage bucket `company-logos` exists
2. Verify bucket is set to public
3. Check file size (max 5MB) and type (PNG, JPEG, SVG, WebP only)

### Colors not extracting
The system falls back to default blue colors if extraction fails. Check console logs for errors.

### RLS policy errors
Make sure you're using the correct Supabase client:
- Use `createClient()` from `lib/supabase/server.ts` in Server Components
- Use `createClient()` from `lib/supabase/client.ts` in Client Components
- Never use `createAdminClient()` in client-side code!

---

## Next Steps (Phase 2)

The next phase will implement:

1. **Dashboard Layout**
   - Sidebar with company logo and navigation
   - Protected routes
   - User profile dropdown

2. **Dynamic Theming**
   - Inject company colors as CSS variables on SSR
   - Prevent FOUC (Flash of Unstyled Content)
   - Theme preview in settings

3. **Video Management**
   - List videos from database
   - Video creation form
   - Status tracking

4. **Company Settings**
   - Edit company name
   - Update logo
   - Adjust brand colors

---

## Contributing

This is a private project for AUro platform development. If you're part of the team:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## Security Notes

⚠️ **Important:**
- Never commit `.env` file to Git
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret - it bypasses RLS!
- All user uploads are validated for type and size
- RLS policies prevent unauthorized data access
- File uploads are sanitized to prevent directory traversal

---

## License

Proprietary - All rights reserved by AUro Platform

---

## Support

For questions or issues:
- Check the troubleshooting section above
- Review Supabase docs: https://supabase.com/docs
- Contact the development team

---

**Built with ❤️ for enterprise video generation**
