export interface Logbook {
  id: string
  tanggal: string
  nama: string
  alamat: string
  aduan: string
  kategori: string
  penjawab?: string
  jawaban?: string
  penyiar?: string
  operator?: string
  terusan?: string
  created_at?: string
  updated_at?: string
  created_by?: string
  updated_by?: string
}

export interface User {
  id: string
  email: string
}

export type KategoriOption =
  | 'Pelayanan Publik'
  | 'Infrastruktur & Fasilitas Umum'
  | 'Lingkungan & Kebersihan'
  | 'Keamanan & Ketertiban'
  | 'Sosial & Kesejahteraan'
  | 'Ekonomi & Perdagangan'
  | 'Kebutuhan pokok harian'
  | 'Budaya, Pariwisata & Olahraga'

export const KATEGORI_OPTIONS: KategoriOption[] = [
  'Pelayanan Publik',
  'Infrastruktur & Fasilitas Umum',
  'Lingkungan & Kebersihan',
  'Keamanan & Ketertiban',
  'Sosial & Kesejahteraan',
  'Ekonomi & Perdagangan',
  'Kebutuhan pokok harian',
  'Budaya, Pariwisata & Olahraga',
]
