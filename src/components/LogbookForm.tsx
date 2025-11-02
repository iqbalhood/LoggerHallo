import { useState } from 'react'
import { Logbook, KATEGORI_OPTIONS } from '@/types'
import { logbookSchema } from '@/schemas/logbook'
import { ErrorMessage } from './ErrorMessage'

interface LogbookFormProps {
  initialData?: Logbook
  onSubmit: (data: any) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

export function LogbookForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: LogbookFormProps) {
  const [formData, setFormData] = useState({
    tanggal: initialData?.tanggal || new Date().toISOString().split('T')[0],
    nama: initialData?.nama || '',
    alamat: initialData?.alamat || '',
    aduan: initialData?.aduan || '',
    kategori: initialData?.kategori || '',
    penjawab: initialData?.penjawab || '',
    jawaban: initialData?.jawaban || '',
    penyiar: initialData?.penyiar || '',
    operator: initialData?.operator || '',
    terusan: initialData?.terusan || '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setErrors({})

    try {
      const validated = logbookSchema.parse(formData)
      await onSubmit(validated)
    } catch (error: any) {
      if (error.errors) {
        const newErrors: Record<string, string> = {}
        error.errors.forEach((err: any) => {
          if (err.path && err.path.length > 0) {
            newErrors[err.path[0]] = err.message
          }
        })
        setErrors(newErrors)
      } else {
        setSubmitError(error.message || 'Terjadi kesalahan')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <ErrorMessage
          message={submitError}
          onClose={() => setSubmitError('')}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tanggal *
          </label>
          <input
            type="date"
            name="tanggal"
            value={formData.tanggal}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.tanggal ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={isLoading}
          />
          {errors.tanggal && (
            <p className="text-red-500 text-sm mt-1">{errors.tanggal}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Kategori *
          </label>
          <select
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.kategori ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={isLoading}
          >
            <option value="">-- Pilih Kategori --</option>
            {KATEGORI_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.kategori && (
            <p className="text-red-500 text-sm mt-1">{errors.kategori}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nama Penelepon *
        </label>
        <input
          type="text"
          name="nama"
          value={formData.nama}
          onChange={handleChange}
          placeholder="Nama lengkap penelepon"
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.nama ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={isLoading}
        />
        {errors.nama && (
          <p className="text-red-500 text-sm mt-1">{errors.nama}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alamat *
        </label>
        <input
          type="text"
          name="alamat"
          value={formData.alamat}
          onChange={handleChange}
          placeholder="Alamat penelepon"
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.alamat ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={isLoading}
        />
        {errors.alamat && (
          <p className="text-red-500 text-sm mt-1">{errors.alamat}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Aduan *
        </label>
        <textarea
          name="aduan"
          value={formData.aduan}
          onChange={handleChange}
          placeholder="Isi aduan / keluhan"
          rows={5}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
            errors.aduan ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={isLoading}
        />
        {errors.aduan && (
          <p className="text-red-500 text-sm mt-1">{errors.aduan}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Penjawab
          </label>
          <input
            type="text"
            name="penjawab"
            value={formData.penjawab}
            onChange={handleChange}
            placeholder="Nama penjawab"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Penyiar
          </label>
          <input
            type="text"
            name="penyiar"
            value={formData.penyiar}
            onChange={handleChange}
            placeholder="Nama penyiar"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Jawaban
        </label>
        <textarea
          name="jawaban"
          value={formData.jawaban}
          onChange={handleChange}
          placeholder="Jawaban terhadap aduan"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Operator
          </label>
          <input
            type="text"
            name="operator"
            value={formData.operator}
            onChange={handleChange}
            placeholder="Nama operator"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Terusan
          </label>
          <input
            type="text"
            name="terusan"
            value={formData.terusan}
            onChange={handleChange}
            placeholder="Keterangan terusan"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-900 hover:bg-blue-800 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
        >
          {isLoading ? 'Menyimpan...' : initialData ? 'Update' : 'Simpan'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
        >
          Batal
        </button>
      </div>
    </form>
  )
}
