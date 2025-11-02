# Logbook Halo RRI - Aplikasi Manajemen Aduan

Aplikasi web modern untuk mengelola logbook aduan pendengar RRI dengan arsitektur Netlify + Supabase.

## Fitur Utama

- **Autentikasi Aman** - Email/Password dengan Supabase Auth
- **CRUD Lengkap** - Create, Read, Update, Delete data aduan
- **Search & Filter** - Cari berdasarkan keyword, kategori, dan rentang tanggal
- **Export Excel** - Export data ke format Excel (.xlsx)
- **Statistik Visual** - Chart jumlah aduan per kategori
- **Row Level Security** - Data hanya bisa diakses oleh user yang authorized
- **Audit Trail** - Tracking siapa yang membuat/mengubah data

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Zod** - Schema validation

### Backend
- **Supabase** - PostgreSQL database + Auth
- **Netlify Functions** - Serverless functions
- **Row Level Security (RLS)** - Database-level security

### Deployment
- **Netlify** - Frontend & serverless functions hosting

## Struktur Project

```
project/
├── src/
│   ├── components/          # React components (Header, Form, Table, dll)
│   ├── pages/              # Page components (Login, Logbook, Statistics)
│   ├── services/           # Business logic (logbook, auth)
│   ├── lib/                # Configuration (Supabase client)
│   ├── hooks/              # React hooks (useAuth)
│   ├── types/              # TypeScript types & interfaces
│   ├── schemas/            # Zod validation schemas
│   ├── utils/              # Utility functions (sanitize, date format)
│   ├── index.css           # Tailwind CSS imports
│   ├── main.tsx            # Entry point
│   └── App.tsx             # Root component
├── netlify/
│   └── functions/
│       └── export-excel.ts # Netlify Function untuk export Excel
├── public/                 # Static assets
├── dist/                   # Build output
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── netlify.toml            # Netlify configuration
└── index.html              # HTML template
```

## Instalasi & Setup

### 1. Prasyarat
- Node.js 18+
- Supabase account (https://supabase.com)
- Netlify account (https://netlify.com)

### 2. Setup Supabase

1. Buat project baru di Supabase
2. Copy environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
3. Database sudah ter-setup otomatis dengan migration

### 3. Setup Project Lokal

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Edit .env.local dengan Supabase credentials
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyxxx...

# Run dev server
npm run dev

# Buka http://localhost:3000 di browser
```

### 4. Build untuk Production

```bash
npm run build

# Preview production build
npm run preview
```

## Deployment ke Netlify

### Opsi 1: Menggunakan Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy
```

### Opsi 2: Connect Repository di Netlify Dashboard

1. Push code ke GitHub/GitLab/Bitbucket
2. Login ke https://netlify.com
3. Click "New site from Git"
4. Pilih repository Anda
5. Set environment variables di Netlify dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Deploy otomatis saat push ke branch utama

## Database Schema

### Table: `logbook`

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `tanggal` | DATE | Tanggal aduan |
| `nama` | TEXT | Nama penelepon |
| `alamat` | TEXT | Alamat penelepon |
| `aduan` | TEXT | Isi aduan |
| `kategori` | VARCHAR | Kategori aduan (8 pilihan) |
| `penjawab` | VARCHAR | Nama penjawab |
| `jawaban` | TEXT | Jawaban terhadap aduan |
| `penyiar` | TEXT | Nama penyiar |
| `operator` | TEXT | Nama operator |
| `terusan` | TEXT | Keterangan terusan |
| `created_at` | TIMESTAMPTZ | Waktu dibuat |
| `updated_at` | TIMESTAMPTZ | Waktu diubah terakhir |
| `created_by` | UUID | User ID pembuat |
| `updated_by` | UUID | User ID pengubah |

### Kategori Aduan (8 Pilihan)

1. Pelayanan Publik
2. Infrastruktur & Fasilitas Umum
3. Lingkungan & Kebersihan
4. Keamanan & Ketertiban
5. Sosial & Kesejahteraan
6. Ekonomi & Perdagangan
7. Kebutuhan pokok harian
8. Budaya, Pariwisata & Olahraga

## Fitur Keamanan

### Authentication
- Email/Password dengan Supabase Auth
- Session management dengan JWT tokens
- Automatic session refresh

### Row Level Security (RLS)
- User hanya bisa melihat semua entries (READ)
- User hanya bisa membuat entry sendiri
- User hanya bisa edit/delete entry yang dibuat mereka sendiri

### Data Protection
- Input sanitization (DOMPurify)
- SQL injection prevention (prepared statements)
- XSS protection (HTML sanitization)
- CSRF token handling

### Audit Trail
- Tracking created_by & updated_by
- Timestamps untuk setiap perubahan
- Database-level constraints

## API Endpoints

### Authentication
```
POST /auth.signUp(email, password)
POST /auth.signInWithPassword(email, password)
POST /auth.signOut()
GET /auth.getUser()
GET /auth.getSession()
```

### Logbook
```
GET /logbook
  ?keyword=...
  &kategori=...
  &tanggalAwal=YYYY-MM-DD
  &tanggalAkhir=YYYY-MM-DD

POST /logbook (Create)
GET /logbook/:id (Read)
PATCH /logbook/:id (Update)
DELETE /logbook/:id (Delete)

GET /logbook/stats (Statistics)
```

### Netlify Functions
```
GET /.netlify/functions/export-excel
  ?bulan_awal=YYYY-MM
  &bulan_akhir=YYYY-MM
```

## Validasi Data

Semua input di-validate menggunakan Zod schema:

- **Tanggal**: Format YYYY-MM-DD
- **Nama**: 1-255 karakter
- **Alamat**: 1-500 karakter
- **Aduan**: 10-5000 karakter (min 10 untuk mencegah spam)
- **Kategori**: Harus salah satu dari 8 pilihan
- **Fields optional**: Maksimal length sesuai schema

## Troubleshooting

### Build Error: "Property 'env' does not exist on type 'ImportMeta'"
- Pastikan `tsconfig.json` memiliki `"types": ["vite/client"]`
- atau set `"strict": false` di compilerOptions

### Environment Variables Tidak Terdeteksi
- Pastikan file `.env.local` ada di root project
- Restart dev server setelah mengubah `.env.local`
- Prefix harus `VITE_` untuk client-side access

### Export Excel Gagal
- Pastikan user sudah authenticated
- Check Netlify Function logs di Netlify dashboard
- Verify Supabase credentials di environment variables

### Login Gagal
- Pastikan Supabase Auth sudah enable di dashboard
- Check email confirmation setting (harus disabled)
- Verify credentials di Supabase Auth settings

## Development Notes

### Adding New Features

1. **Buat service baru** di `src/services/`
   - Handle business logic & API calls
   - Gunakan prepared statements (Supabase client handles ini)

2. **Buat component baru** di `src/components/`
   - Follow existing patterns
   - Gunakan Tailwind CSS untuk styling
   - Implement error handling

3. **Add TypeScript types** di `src/types/`
   - Jangan gunakan `any`
   - Define interfaces untuk data structures

4. **Write validation schema** di `src/schemas/`
   - Gunakan Zod untuk runtime validation
   - Server-side & client-side validation

5. **Update routes** di `src/App.tsx`
   - Add new page paths
   - Setup protected routes dengan ProtectedRoute component

### Code Standards

- **Naming**: camelCase untuk variables/functions, PascalCase untuk components
- **Imports**: Gunakan path aliases (`@/...`)
- **Comments**: Minimal, code harus self-documented
- **Type Safety**: Always define types, hindari `any`
- **Error Handling**: Try-catch dengan meaningful messages

## Performance

- **Code Splitting**: Vite handles automatic splitting
- **Lazy Loading**: Use dynamic imports untuk heavy components
- **Caching**: Static assets cached di CDN Netlify
- **Database Indexes**: Indexes pada tanggal, kategori, created_by

## Monitoring

### Supabase Dashboard
- Check Real-time logs
- Monitor database performance
- View RLS policy violations

### Netlify Dashboard
- Check Function logs
- Monitor bandwidth usage
- Check deploy status

## Support

Untuk dokumentasi lebih lengkap:
- [Supabase Docs](https://supabase.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)

## License

MIT
