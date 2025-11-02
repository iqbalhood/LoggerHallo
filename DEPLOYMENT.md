# Deployment Guide

Panduan lengkap deployment aplikasi ke Netlify dengan Supabase backend.

## Prerequisites

- Git repository (GitHub, GitLab, atau Bitbucket)
- Supabase account dengan project sudah di-setup
- Netlify account
- Node.js 18+ di local machine

## Step 1: Prepare Supabase

### 1.1 Verifikasi Database Setup

Login ke Supabase dashboard:
1. Go to your project
2. Check SQL Editor → Run migrations
3. Verify table `logbook` exists dan RLS enabled
4. Create test user untuk testing

### 1.2 Get API Keys

Di Supabase dashboard:
1. Go to Settings → API
2. Copy:
   - Project URL (SUPABASE_URL)
   - Anon Public Key (SUPABASE_ANON_KEY)
   - Service Role Key (untuk migrations, jangan expose!)

## Step 2: Prepare Application

### 2.1 Update Environment Variables

Create `.env.production` file:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyxxxxxx...
```

**JANGAN commit file ini ke repository!**

### 2.2 Build Test Lokal

```bash
# Clean build
rm -rf dist node_modules

# Install dependencies
npm install

# Build untuk production
npm run build

# Verify dist folder
ls -la dist/

# Preview
npm run preview
```

### 2.3 Commit ke Repository

```bash
# Pastikan .env files di .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore

# Commit changes
git add -A
git commit -m "Prepare for deployment to Netlify"
git push origin main
```

## Step 3: Setup Netlify

### 3.1 Hubungkan Repository

1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Select your Git provider (GitHub/GitLab/Bitbucket)
4. Select repository
5. Authorize Netlify untuk access repository

### 3.2 Configure Build Settings

Netlify akan auto-detect Vite project, tapi verify:

**Build command:**
```
npm run build
```

**Publish directory:**
```
dist
```

**Environment variables:**
Jangan set di form, akan di-set di Step 3.3

Click "Deploy" (akan fail karena environment variables belum)

### 3.3 Set Environment Variables

1. Go ke deployed site → Site settings → Build & deploy → Environment
2. Add environment variables:
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://xxxxx.supabase.co`
3. Add second variable:
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyxxxxxx...`
4. Save

### 3.4 Trigger Deploy Ulang

1. Go ke Deploys → Trigger deploy
2. Select "Clear cache and redeploy"
3. Wait untuk build complete

Cek di deploy log untuk errors.

## Step 4: Configure Functions

### 4.1 Verify Netlify Functions

Functions harus auto-detected dari `netlify/functions/` folder.

Di Site settings:
1. Build & deploy → Functions
2. Verify path: `.netlify/functions`

### 4.2 Add Function Environment Variables (Optional)

Jika function butuh environment variables tambahan:

1. Site settings → Environment
2. Add variables dengan scope "Functions"

Current functions tidak butuh secret keys (menggunakan Supabase client token).

## Step 5: Post-Deployment Testing

### 5.1 Test Frontend

```
https://your-site.netlify.app
```

- [ ] Load halaman (tidak ada JS errors)
- [ ] Login page bisa diakses
- [ ] Signup functionality works
- [ ] Login dengan test user works
- [ ] Data tampil (atau empty jika belum ada data)

### 5.2 Test RLS Policies

- [ ] Login sebagai user1
- [ ] Verify bisa lihat entries
- [ ] Verify bisa create entry
- [ ] Verify bisa edit own entries
- [ ] Verify TIDAK bisa edit entries user lain (jika ada)

### 5.3 Test Functions

```bash
# Test export function
curl "https://your-site.netlify.app/.netlify/functions/export-excel?bulan_awal=2025-01&bulan_akhir=2025-01" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5.4 Check Performance

1. Netlify Analytics
   - Check page load time
   - Check visitor count

2. Browser DevTools
   - Check bundle size (should be ~130KB gzipped)
   - Check network requests
   - Check console untuk errors

## Step 6: Setup Custom Domain (Optional)

### 6.1 Add Custom Domain

1. Site settings → Domain management
2. Click "Add custom domain"
3. Enter domain: `your-domain.com`
4. Choose either:
   - **Netlify DNS** (recommended): Update nameservers ke Netlify
   - **External DNS**: Add Netlify IP ke DNS records

### 6.2 Enable HTTPS

Netlify auto-enable HTTPS via Let's Encrypt.

Wait 5-10 minutes untuk certificate issuance.

Verify di Site settings → Domain management → HTTPS.

## Step 7: Continuous Deployment

### 7.1 Auto-Deploy on Push

Already configured! Setiap kali push ke `main` branch:
1. GitHub detects push
2. Webhook trigger Netlify
3. Netlify build & deploy otomatis
4. Site updated dalam 2-5 menit

### 7.2 Deploy Preview for PRs (Optional)

Setup branch deploys:
1. Site settings → Build & deploy → Deploy contexts
2. Enable "Deploy previews"
3. Sekarang setiap PR akan punya preview URL

### 7.3 Monitor Deploys

Netlify dashboard:
- Deploys page: Status setiap deployment
- Functions: Execution logs
- Analytics: Traffic & performance

## Step 8: Monitoring & Maintenance

### 8.1 Monitor Errors

```
Site settings → Integrations → Error tracking
```

Option 1: Enable Netlify built-in error tracking
Option 2: Setup Sentry untuk advanced tracking

### 8.2 Monitor Database

Supabase dashboard:
- Database → Logs: Query logs
- Monitoring → Performance: Database metrics
- Auth → Logs: Authentication events

### 8.3 Regular Backups

Supabase:
1. Project settings → Database backups
2. Enable automated daily backups
3. Setup point-in-time recovery

## Troubleshooting

### Build Fails

1. Check build logs di Netlify dashboard
2. Common issues:
   - Missing environment variables: Add di Site settings
   - TypeScript errors: Run `npm run build` lokal
   - Dependencies not installed: Check `npm install` step

### Functions Not Working

1. Check function logs:
   ```
   Site settings → Functions → Logs
   ```

2. Test function directly:
   ```bash
   curl -i https://your-site.netlify.app/.netlify/functions/export-excel
   ```

3. Check CORS headers

### Slow Performance

1. Check bundle size:
   ```bash
   npm run build
   # Check dist size
   du -sh dist/
   ```

2. Enable Netlify analytics
3. Check database query performance

### RLS Policy Issues

1. Check Supabase logs
2. Verify user has correct permissions
3. Test policy locally dengan SQL editor

### Auth Issues

1. Verify Supabase auth enabled
2. Check user exists di auth.users
3. Verify credentials di .env variables

## Rollback

Jika deployment bermasalah:

1. Go to Netlify Deploys
2. Find previous successful deploy
3. Click "Publish deploy"
4. Site akan roll-back ke version sebelumnya

Instant rollback dalam seconds!

## Security Checklist

- [ ] Environment variables tidak di-commit
- [ ] SUPABASE_ANON_KEY only (tidak SERVICE_ROLE_KEY)
- [ ] HTTPS enabled
- [ ] RLS policies enabled
- [ ] Database backups configured
- [ ] No credentials di code comments
- [ ] Error messages tidak expose stack traces

## Performance Optimization

### Frontend
- [ ] Bundle size < 200KB gzipped
- [ ] Image optimization
- [ ] Code splitting

### Database
- [ ] Indexes pada frequently queried columns
- [ ] RLS policies optimized

### Netlify
- [ ] Cache headers configured
- [ ] Compression enabled (automatic)
- [ ] Functions timeout appropriate

## Next Steps

1. **Setup Email Notifications**
   - Netlify: Deploy notifications
   - Supabase: Alert untuk database events

2. **Setup Monitoring**
   - Error tracking
   - Performance monitoring
   - Uptime monitoring

3. **Documentation**
   - Update runbooks
   - Document deployment process
   - Create troubleshooting guide

4. **Scaling**
   - Monitor resource usage
   - Plan untuk future growth
   - Discuss caching strategy

## Support

Untuk deployment issues:
1. Check Netlify docs: https://docs.netlify.com
2. Check Supabase docs: https://supabase.com/docs
3. Check build logs detail di dashboard

## Quick Reference

| Component | Location | Status Check |
|-----------|----------|--------------|
| Frontend | Netlify | Visit site URL |
| Database | Supabase | Query logbook table |
| Auth | Supabase | Check auth.users |
| Functions | Netlify | Check function logs |
| Domain | Netlify | DNS settings |
| SSL/TLS | Let's Encrypt | HTTPS indicator |

---

Deployment complete! Site ready for production use.
