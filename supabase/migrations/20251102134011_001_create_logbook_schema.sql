/*
  # Create Logbook Schema with Authentication and Security

  1. New Tables
    - `logbook` - Main table untuk menyimpan data aduan dengan audit trail
      - `id` (uuid, primary key) - Unique identifier
      - `tanggal` (date) - Tanggal aduan
      - `nama` (text) - Nama penelepon
      - `alamat` (text) - Alamat penelepon
      - `aduan` (text) - Isi aduan
      - `kategori` (varchar) - Kategori aduan (8 pilihan)
      - `penjawab` (varchar) - Nama penjawab
      - `jawaban` (text) - Jawaban terhadap aduan
      - `penyiar` (text) - Nama penyiar
      - `operator` (text) - Nama operator
      - `terusan` (text) - Keterangan terusan
      - `created_at` (timestamptz) - Timestamp pembuatan
      - `updated_at` (timestamptz) - Timestamp perubahan terakhir
      - `created_by` (uuid) - User ID yang membuat (FK ke auth.users)
      - `updated_by` (uuid) - User ID yang mengubah terakhir

  2. Indexes for Performance
    - Index pada tanggal untuk sorting cepat
    - Index pada kategori untuk filtering
    - Index pada created_by untuk audit trail

  3. Security
    - Enable RLS pada tabel logbook
    - Policies untuk authenticated users:
      - SELECT: User bisa lihat semua entries
      - INSERT: User bisa input entry baru dengan created_by = user ID mereka
      - UPDATE: User bisa update entry yang mereka buat
      - DELETE: User bisa delete entry yang mereka buat

  4. Functions
    - Trigger untuk auto-update updated_at column
    - Function untuk format kategori enum (future enhancement)

  5. Important Notes
    - All users must authenticate via Supabase Auth (email/password)
    - RLS policies ensure data visibility and edit control
    - Audit trail maintained via created_by, updated_by, created_at, updated_at
    - No data will be accessible without proper authentication
*/

CREATE TABLE IF NOT EXISTS logbook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tanggal DATE NOT NULL,
  nama TEXT NOT NULL,
  alamat TEXT NOT NULL,
  aduan TEXT NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  penjawab VARCHAR(255),
  jawaban TEXT,
  penyiar TEXT,
  operator TEXT,
  terusan TEXT,
  
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  updated_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_logbook_tanggal ON logbook(tanggal DESC);
CREATE INDEX IF NOT EXISTS idx_logbook_kategori ON logbook(kategori);
CREATE INDEX IF NOT EXISTS idx_logbook_created_by ON logbook(created_by);
CREATE INDEX IF NOT EXISTS idx_logbook_created_at ON logbook(created_at DESC);

ALTER TABLE logbook ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all logbook entries"
  ON logbook FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert logbook entries"
  ON logbook FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update own entries"
  ON logbook FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = updated_by);

CREATE POLICY "Users can delete own entries"
  ON logbook FOR DELETE
  TO authenticated
  USING (auth.uid() = created_by);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  NEW.updated_by = auth.uid();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_logbook_updated_at ON logbook;
CREATE TRIGGER update_logbook_updated_at
BEFORE UPDATE ON logbook
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
