import { z } from 'zod'

export const logbookSchema = z.object({
  tanggal: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD'),
  nama: z.string().min(1, 'Nama harus diisi').max(255, 'Nama maksimal 255 karakter'),
  alamat: z.string().min(1, 'Alamat harus diisi').max(500, 'Alamat maksimal 500 karakter'),
  aduan: z.string().min(10, 'Aduan minimal 10 karakter').max(5000, 'Aduan maksimal 5000 karakter'),
  kategori: z.enum([
    'Pelayanan Publik',
    'Infrastruktur & Fasilitas Umum',
    'Lingkungan & Kebersihan',
    'Keamanan & Ketertiban',
    'Sosial & Kesejahteraan',
    'Ekonomi & Perdagangan',
    'Kebutuhan pokok harian',
    'Budaya, Pariwisata & Olahraga',
  ]),
  penjawab: z.string().max(255, 'Penjawab maksimal 255 karakter').optional().nullable(),
  jawaban: z.string().max(5000, 'Jawaban maksimal 5000 karakter').optional().nullable(),
  penyiar: z.string().max(255, 'Penyiar maksimal 255 karakter').optional().nullable(),
  operator: z.string().max(255, 'Operator maksimal 255 karakter').optional().nullable(),
  terusan: z.string().max(500, 'Terusan maksimal 500 karakter').optional().nullable(),
})

export type LogbookInput = z.infer<typeof logbookSchema>

export const signInSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})

export type SignInInput = z.infer<typeof signInSchema>

export const signUpSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string().min(6, 'Password minimal 6 karakter'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
})

export type SignUpInput = z.infer<typeof signUpSchema>
