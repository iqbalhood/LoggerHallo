# Quick Start Guide

Panduan cepat untuk mulai menggunakan aplikasi Logbook Halo RRI.

## 5 Menit Setup Lokal

### 1. Install Dependencies
```bash
npm install
```

### 2. Verifikasi .env
File `.env` sudah ter-setup dengan Supabase credentials:
```env
VITE_SUPABASE_URL=https://mtyquphyyuisyajspsnd.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Run Dev Server
```bash
npm run dev
```

### 4. Buka Browser
```
http://localhost:3000
```

### 5. Login atau Signup
- Buat akun baru: Email + Password
- Login dengan akun yang ada
- Mulai input data

---

## Fitur Quick Reference

### Login/Signup
```
Email: user@example.com
Password: (minimal 6 karakter)
```

### Tambah Data
1. Click "+ Tambah Data"
2. Isi semua field (yang required)
3. Click "Simpan"

### Cari Data
1. Masukkan keyword di search box
2. (Optional) Filter by kategori
3. (Optional) Filter by date range
4. Click "Cari"

### Edit Data
1. Click "Edit" di tabel
2. Ubah data
3. Click "Update"

### Hapus Data
1. Click "Hapus" di tabel
2. Confirm deletion
3. Done

### Export Excel
1. (Optional) Set date range
2. Click "📥 Export Excel"
3. Pilih bulan awal & akhir
4. Click "Export"
5. File .xlsx akan di-download

### Statistik
1. Click "📊 Statistik"
2. Lihat chart jumlah aduan per kategori

---

## Build untuk Production

```bash
# Build
npm run build

# Output: dist/ folder (ready untuk deploy)
```

---

## Deploy ke Netlify

### Option 1: Manual (CLI)
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 2: Auto (GitHub Push)
1. Commit & push ke GitHub
2. Connect repo di Netlify.com
3. Set environment variables
4. Auto-deploy setiap push

---

## Troubleshooting

### Build Error
```bash
# Clear & rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Dev Server Not Starting
```bash
# Check if port 3000 is free
# Or use custom port
npm run dev -- --port 3001
```

### Can't Login
1. Verify email exists di Supabase auth
2. Check password (min 6 karakter)
3. Check console untuk error messages

### Data Not Showing
1. Make sure you're logged in
2. Check browser console untuk errors
3. Verify RLS policies (Supabase dashboard)

---

## File struktur penting

```
project/
├── src/
│   ├── pages/
│   │   ├── Login.tsx          # Halaman login
│   │   ├── Logbook.tsx        # Halaman utama (CRUD)
│   │   └── Statistics.tsx     # Halaman statistik
│   ├── components/
│   │   └── LogbookForm.tsx    # Form input/edit
│   └── services/
│       └── logbook.ts        # CRUD functions
├── netlify/functions/
│   └── export-excel.ts       # Export Excel
├── README.md                 # Full docs
├── DEPLOYMENT.md            # Deploy guide
└── MIGRATION_GUIDE.md       # Data migration
```

---

## Dokumentasi Lengkap

- **README.md** - Setup lokal & fitur detail
- **DEPLOYMENT.md** - Deploy ke Netlify
- **MIGRATION_GUIDE.md** - Migrasi data dari MySQL
- **SUMMARY.md** - Architecture & overview

---

## API Endpoints (untuk development)

```
POST /auth.signUp(email, password)
POST /auth.signInWithPassword(email, password)
GET /logbook (list semua)
POST /logbook (create)
PATCH /logbook/:id (update)
DELETE /logbook/:id (delete)
GET /logbook/stats (statistics)
GET /.netlify/functions/export-excel
```

---

## Environment Variables

### Development (.env)
```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

### Production (Netlify Dashboard)
Set yang sama di:
Site settings → Build & deploy → Environment

---

## Key Dependencies

```json
{
  "react": "^19.2.0",
  "typescript": "^5.9.3",
  "vite": "^7.1.12",
  "@supabase/supabase-js": "^2.78.0",
  "tailwindcss": "^4.1.16",
  "zod": "^4.1.12",
  "exceljs": "^4.4.0"
}
```

---

## Performance Tips

1. **Search queries** - Limit ke 100 results
2. **Export** - Max 10000 records per export
3. **Images** - Optimize sebelum upload
4. **Database** - Indexes pada frequently queried columns

---

## Security Checklist

- [x] Input validation (Zod schemas)
- [x] HTML sanitization (DOMPurify)
- [x] RLS policies enabled
- [x] No SQL injection possible
- [x] No XSS vulnerabilities
- [x] Password hashing (Supabase)
- [x] HTTPS enforced (Netlify)

---

## Testing Features

1. **Auth**: Create user, login, logout
2. **CRUD**: Create, read, update, delete entry
3. **Search**: Search by keyword & filters
4. **Export**: Download Excel file
5. **Statistics**: View chart data
6. **RLS**: Login dengan user lain, verify can't access other's data

---

## Common Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Git
git add .              # Stage all files
git commit -m "msg"    # Commit changes
git push origin main   # Push to GitHub
```

---

## Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Test login/signup
4. ✅ Test CRUD operations
5. ✅ Test export
6. ✅ Test search & filter
7. ✅ Run `npm run build`
8. ✅ Deploy ke Netlify
9. ✅ Migrate data (if applicable)
10. ✅ Go live!

---

## Support

**Issues?**
1. Check README.md
2. Check DEPLOYMENT.md
3. Check browser console (F12)
4. Check Supabase dashboard logs
5. Check Netlify build logs

**Questions?**
- See documentation files
- Check code comments
- Refer to external docs (links in README)

---

**Ready to go!** 🚀

Start with `npm run dev` and explore the app.
