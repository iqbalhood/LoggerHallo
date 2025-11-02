# Migration Guide: PHP/MySQL → Netlify/Supabase

Panduan lengkap untuk migrasi data dari aplikasi PHP lama ke aplikasi baru.

## Pra-Migrasi: Checklist

- [ ] Backup database MySQL lama
- [ ] Verifikasi jumlah records di MySQL
- [ ] Setup Supabase project baru
- [ ] Verifikasi schema di Supabase
- [ ] Setup environment variables lokal
- [ ] Test aplikasi di local environment

## Langkah 1: Export Data dari MySQL

Jalankan query ini di MySQL untuk export data ke CSV:

```sql
SELECT
  no,
  tanggal,
  nama,
  alamat,
  aduan,
  kategori,
  penjawab,
  jawaban,
  penyiar,
  operator,
  terusan
INTO OUTFILE '/tmp/logbook_export.csv'
FIELDS TERMINATED BY ','
LINES TERMINATED BY '\n'
FROM logbook
ORDER BY tanggal ASC;
```

Atau gunakan phpMyAdmin:
1. Login ke phpMyAdmin
2. Select database `halo_rri`
3. Select table `logbook`
4. Click "Export" tab
5. Select format "CSV"
6. Download file

## Langkah 2: Setup User Dummy untuk Migration

Karena setiap record harus memiliki `created_by` user ID, kita perlu:

1. Login ke Supabase dashboard
2. Go to Authentication → Users
3. Catat user ID (UUID format)

Atau buat dummy user untuk legacy data:

```sql
-- Di Supabase SQL Editor
-- User ini untuk data lama yang tidak punya created_by
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data
) VALUES (
  '00000000-0000-0000-0000-000000000001'::uuid,
  'legacy@halo-rri.local',
  -- Encrypt password atau kosong
  '',
  now(),
  now(),
  now(),
  '{}',
  '{}'
);
```

## Langkah 3: Transform Data

Sebelum import, data perlu di-transform karena:
1. MySQL `no` (INT) → Supabase `id` (UUID)
2. Tambah `created_by` & `updated_by` fields
3. Add `created_at` & `updated_at` timestamps

Gunakan script Python (atau save sebagai `migrate_data.py`):

```python
import csv
import json
from datetime import datetime
from uuid import uuid4

# User ID untuk legacy data
LEGACY_USER_ID = '00000000-0000-0000-0000-000000000001'

# Read CSV
input_file = 'logbook_export.csv'
output_file = 'logbook_import.json'

records = []
with open(input_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        record = {
            'id': str(uuid4()),
            'tanggal': row['tanggal'],
            'nama': row['nama'].strip() if row['nama'] else '',
            'alamat': row['alamat'].strip() if row['alamat'] else '',
            'aduan': row['aduan'].strip() if row['aduan'] else '',
            'kategori': row['kategori'].strip() if row['kategori'] else '',
            'penjawab': row['penjawab'].strip() if row['penjawab'] else None,
            'jawaban': row['jawaban'].strip() if row['jawaban'] else None,
            'penyiar': row['penyiar'].strip() if row['penyiar'] else None,
            'operator': row['operator'].strip() if row['operator'] else None,
            'terusan': row['terusan'].strip() if row['terusan'] else None,
            'created_by': LEGACY_USER_ID,
            'updated_by': LEGACY_USER_ID,
            'created_at': datetime.now().isoformat() + 'Z',
            'updated_at': datetime.now().isoformat() + 'Z',
        }
        records.append(record)

# Write JSON
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(records, f, indent=2, ensure_ascii=False)

print(f"Transformed {len(records)} records")
print(f"Output: {output_file}")
```

Jalankan:
```bash
python migrate_data.py
```

## Langkah 4: Insert Data ke Supabase

### Opsi A: Menggunakan Supabase Dashboard

1. Login ke Supabase dashboard
2. Go to SQL Editor
3. Paste & run script di bawah (pastikan `logbook_import.json` sudah di-convert ke SQL INSERT):

```sql
-- Disable RLS temporarily untuk insert
ALTER TABLE logbook DISABLE ROW LEVEL SECURITY;

-- Insert data (paste converted SQL dari JSON)
INSERT INTO logbook (
  id, tanggal, nama, alamat, aduan, kategori,
  penjawab, jawaban, penyiar, operator, terusan,
  created_by, updated_by, created_at, updated_at
) VALUES
('uuid-1', '2025-01-01', 'Nama 1', 'Alamat 1', 'Aduan 1', 'Kategori 1', ... ),
('uuid-2', '2025-01-02', 'Nama 2', 'Alamat 2', 'Aduan 2', 'Kategori 2', ... );

-- Enable RLS kembali
ALTER TABLE logbook ENABLE ROW LEVEL SECURITY;

-- Verify data
SELECT COUNT(*) FROM logbook;
```

### Opsi B: Menggunakan Supabase JavaScript Client (Recommended)

```typescript
// migrate.ts
import { createClient } from '@supabase/supabase-js'
import * as fs from 'fs'

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '' // Use service role key!
)

const data = JSON.parse(fs.readFileSync('logbook_import.json', 'utf-8'))

async function migrate() {
  try {
    // Batch insert (50 records per batch untuk menghindari timeout)
    const batchSize = 50
    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize)
      const { error } = await supabase
        .from('logbook')
        .insert(batch)

      if (error) {
        console.error(`Batch ${i / batchSize + 1} failed:`, error)
        throw error
      }
      console.log(`Inserted batch ${i / batchSize + 1}`)
    }

    console.log('Migration complete!')
  } catch (err) {
    console.error('Migration failed:', err)
  }
}

migrate()
```

Run:
```bash
export SUPABASE_URL=your_url
export SUPABASE_SERVICE_ROLE_KEY=your_key
npx ts-node migrate.ts
```

## Langkah 5: Verifikasi Data

Setelah insert, verifikasi:

```bash
# 1. Count records di Supabase
SELECT COUNT(*) FROM logbook;

# 2. Check kategori distribution
SELECT kategori, COUNT(*) as total
FROM logbook
GROUP BY kategori
ORDER BY total DESC;

# 3. Check date range
SELECT MIN(tanggal) as earliest, MAX(tanggal) as latest
FROM logbook;

# 4. Check for NULL values
SELECT
  COUNT(*) FILTER (WHERE nama IS NULL) as null_names,
  COUNT(*) FILTER (WHERE alamat IS NULL) as null_addresses,
  COUNT(*) FILTER (WHERE aduan IS NULL) as null_complaints;
```

## Langkah 6: User Migration (Optional)

Jika ingin migrate users dari aplikasi lama:

```python
# generate_users.py
import json
from uuid import uuid4

# Anggap list user lama dari spreadsheet/database
legacy_users = [
    {'email': 'user1@rri.or.id', 'name': 'Operator 1'},
    {'email': 'user2@rri.or.id', 'name': 'Operator 2'},
]

users = []
for user in legacy_users:
    # Note: Password harus di-set via Supabase Auth invite flow
    users.append({
        'email': user['email'],
        'user_metadata': {
            'full_name': user['name'],
        }
    })

with open('users_to_invite.json', 'w') as f:
    json.dump(users, f, indent=2)

print(f"Generated invites for {len(users)} users")
```

Invite users via Supabase:
1. Go to Authentication → Users → Invite
2. Paste email addresses
3. Send invitations

## Langkah 7: Testing

### Test Lokal

1. Setup environment variables
2. Run dev server
3. Login dengan salah satu user
4. Verify data tampil
5. Test search/filter
6. Test CRUD operations

```bash
npm run dev
# Buka http://localhost:3000
```

### Test RLS Policies

```bash
# Login dengan user1
# Verify user1 bisa lihat semua entries
# Verify user1 bisa edit entries yang dibuat user1
# Verify user1 TIDAK bisa edit entries yang dibuat user2

# Test dengan user2
# Repeat verification
```

### Test Export

```bash
# Login
# Click "Export Excel"
# Download file
# Verify data di Excel match dengan database
```

## Langkah 8: Cleanup (Optional)

Setelah migration berhasil dan verified:

```bash
# Backup data export untuk archive
cp logbook_import.json backups/logbook_backup_$(date +%Y%m%d).json

# Hapus file temporary
rm logbook_export.csv
rm logbook_import.json
rm migrate_data.py
```

## Troubleshooting

### Error: "Auth user ID not found"
- Pastikan `created_by` & `updated_by` valid UUIDs
- Pastikan user exists di `auth.users` table

### Error: "Violates unique constraint"
- Check jika ada duplicate entries
- Modify script untuk skip duplicates

### RLS Policy Violation
- Pastikan RLS disabled saat insert
- Enable kembali setelah insert complete

### Performance Issues
- Gunakan batch insert (jangan insert semua sekaligus)
- Reduce batch size jika timeout
- Check database performance metrics

### Data Mismatch
- Verify count MySQL vs Supabase
- Check tanggal format (MySQL: YYYY-MM-DD)
- Check NULL vs empty string handling

## Rollback

Jika terjadi kesalahan, rollback data:

```sql
-- Delete all migrated records (WARNING: Destructive!)
DELETE FROM logbook
WHERE created_by = '00000000-0000-0000-0000-000000000001';

-- Verify deletion
SELECT COUNT(*) FROM logbook;
```

## Post-Migration

1. **Update documentation**
   - Update internal docs dengan schema baru
   - Document new features

2. **Training**
   - Train operators tentang UI baru
   - Document keyboard shortcuts & tips

3. **Monitoring**
   - Monitor Supabase usage
   - Check database performance
   - Monitor Netlify function execution

4. **Cleanup**
   - Archive old database
   - Decommission old server
   - Update DNS records (jika diperlukan)

## Support

Jika ada issues:
1. Check Supabase logs
2. Check Netlify Function logs
3. Verify RLS policies
4. Check data integrity

Contact: [Your contact info]
