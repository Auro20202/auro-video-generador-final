# 🚀 AUro - Deployment Guide

## Quick Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/auro.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Configure Environment Variables (see below)
5. Click "Deploy"

### 3. Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```bash
# REQUIRED - Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# OPTIONAL - Stripe (for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# OPTIONAL - Production URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 4. Get Supabase Credentials

1. Go to [app.supabase.com](https://app.supabase.com)
2. Select your project
3. Go to Settings → API
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

### 5. Configure Supabase Storage

Make sure you have run all migrations:

```bash
# All migrations should already be applied
# Verify in Supabase Dashboard → Database → Migrations
```

Create storage buckets in Supabase Dashboard → Storage:

- **company-logos** (public)
- **video-inputs** (public)
- **video-outputs** (public)

### 6. Deploy Edge Function

The `process-video` edge function needs to be deployed to Supabase:

1. Go to Supabase Dashboard → Edge Functions
2. Create new function: `process-video`
3. Copy code from `supabase/functions/process-video/index.ts`
4. Deploy

Or use the MCP tool to deploy automatically.

---

## Troubleshooting Deployment Issues

### Build Fails with "socket hang up" or Google Fonts error

**✅ FIXED:** This project now uses **system fonts only** - zero external dependencies.

The app is configured to use native system fonts for maximum reliability:
```typescript
// app/layout.tsx - No Google Fonts import
<body className="font-sans antialiased">

// tailwind.config.ts - Native system font stack
fontFamily: {
  sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', ...]
}
```

**Result:** 100% reliable deployments with no network dependencies during build.

### Images Don't Load

Make sure Supabase storage domains are allowed in `next.config.js`:
```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**.supabase.co',
    },
  ],
}
```

### RLS Policies Blocking Inserts

Run this migration if companies can't be created:
```sql
DROP POLICY IF EXISTS "Allow company creation" ON companies;

CREATE POLICY "Allow company creation"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);
```

### Login Redirects to Login Page

Check that:
1. Supabase credentials are correct
2. User exists in `auth.users` table
3. User has entry in `users` table with `company_id`

---

## Production Checklist

- [ ] All environment variables configured in Vercel
- [ ] Supabase migrations applied
- [ ] Storage buckets created and configured
- [ ] Edge function deployed
- [ ] RLS policies enabled on all tables
- [ ] Custom domain configured (optional)
- [ ] Stripe webhooks configured (if using payments)
- [ ] Test signup flow end-to-end
- [ ] Test login flow end-to-end
- [ ] Test video creation flow

---

## Performance Optimization

### Recommended Vercel Settings

- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`
- **Node Version:** 18.x or higher

### Caching

Next.js automatically handles caching. No additional configuration needed.

### Analytics

Vercel Analytics is automatically enabled. No setup required.

---

## Security Notes

1. **Never commit** `.env` files to Git
2. **Always use** `NEXT_PUBLIC_` prefix for client-exposed variables
3. **Service Role Key** should only be used server-side
4. **Enable RLS** on all database tables
5. **Use HTTPS** in production

---

## Support

If you encounter issues:

1. Check Vercel deployment logs
2. Check Supabase logs in Dashboard
3. Check browser console for client errors
4. Verify all environment variables are set correctly

---

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit: http://localhost:3000

---

**Built with ❤️ using Next.js, Supabase, and Tailwind CSS**
