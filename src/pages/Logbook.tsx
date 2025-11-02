import { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { LogbookTable } from '@/components/LogbookTable'
import { LogbookForm } from '@/components/LogbookForm'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { SuccessMessage } from '@/components/SuccessMessage'
import { getLogbooks, createLogbook, updateLogbook, deleteLogbook } from '@/services/logbook'
import { Logbook } from '@/types'

export function LogbookPage() {
  const [logbooks, setLogbooks] = useState<Logbook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingData, setEditingData] = useState<Logbook | undefined>()

  const [keyword, setKeyword] = useState('')
  const [kategori, setKategori] = useState('')
  const [tanggalAwal, setTanggalAwal] = useState('')
  const [tanggalAkhir, setTanggalAkhir] = useState('')

  const loadData = async () => {
    try {
      setLoading(true)
      const { data } = await getLogbooks({
        keyword: keyword || undefined,
        kategori: kategori || undefined,
        tanggalAwal: tanggalAwal || undefined,
        tanggalAkhir: tanggalAkhir || undefined,
      })
      setLogbooks(data)
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    loadData()
  }

  const handleReset = () => {
    setKeyword('')
    setKategori('')
    setTanggalAwal('')
    setTanggalAkhir('')
    loadData()
  }

  const handleAddNew = () => {
    setEditingId(null)
    setEditingData(undefined)
    setShowForm(true)
  }

  const handleEdit = async (id: string) => {
    try {
      const logbook = logbooks.find((l) => l.id === id)
      if (logbook) {
        setEditingId(id)
        setEditingData(logbook)
        setShowForm(true)
      }
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleFormSubmit = async (data: any) => {
    try {
      if (editingId) {
        await updateLogbook(editingId, data)
        setSuccess('Data berhasil diperbarui')
      } else {
        await createLogbook(data)
        setSuccess('Data berhasil ditambahkan')
      }
      setShowForm(false)
      setEditingId(null)
      setEditingData(undefined)
      await loadData()
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteLogbook(id)
      setSuccess('Data berhasil dihapus')
      await loadData()
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleExport = async () => {
    try {
      const { data: { session } } = await (await import('@/lib/supabase')).supabase.auth.getSession()

      if (!session) {
        setError('Session tidak ditemukan')
        return
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/export-excel?` +
        new URLSearchParams({
          bulan_awal: tanggalAwal ? tanggalAwal.slice(0, 7) : new Date().toISOString().slice(0, 7),
          bulan_akhir: tanggalAkhir ? tanggalAkhir.slice(0, 7) : new Date().toISOString().slice(0, 7),
        }),
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        }
      )

      if (!response.ok) throw new Error('Export gagal')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `logbook_${Date.now()}.xlsx`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err: any) {
      setError(err.message || 'Gagal export data')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto p-4">
        {error && (
          <ErrorMessage
            message={error}
            onClose={() => setError('')}
          />
        )}
        {success && (
          <SuccessMessage
            message={success}
            onClose={() => setSuccess('')}
          />
        )}

        {showForm ? (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? 'Edit Data Logbook' : 'Tambah Data Logbook'}
            </h2>
            <LogbookForm
              initialData={editingData}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setShowForm(false)
                setEditingId(null)
                setEditingData(undefined)
              }}
            />
          </div>
        ) : (
          <>
            <div className="mb-6 flex gap-2 flex-wrap justify-between items-center">
              <button
                onClick={handleAddNew}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
              >
                + Tambah Data
              </button>
              <a
                href="/statistics"
                className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-semibold"
              >
                📊 Statistik
              </a>
              <button
                onClick={handleExport}
                className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-semibold"
              >
                📥 Export Excel
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter & Cari</h3>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Cari semua data..."
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <select
                      value={kategori}
                      onChange={(e) => setKategori(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">-- Semua Kategori --</option>
                      <option value="Pelayanan Publik">Pelayanan Publik</option>
                      <option value="Infrastruktur & Fasilitas Umum">Infrastruktur & Fasilitas Umum</option>
                      <option value="Lingkungan & Kebersihan">Lingkungan & Kebersihan</option>
                      <option value="Keamanan & Ketertiban">Keamanan & Ketertiban</option>
                      <option value="Sosial & Kesejahteraan">Sosial & Kesejahteraan</option>
                      <option value="Ekonomi & Perdagangan">Ekonomi & Perdagangan</option>
                      <option value="Kebutuhan pokok harian">Kebutuhan pokok harian</option>
                      <option value="Budaya, Pariwisata & Olahraga">Budaya, Pariwisata & Olahraga</option>
                    </select>
                  </div>

                  <div>
                    <input
                      type="date"
                      value={tanggalAwal}
                      onChange={(e) => setTanggalAwal(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <input
                      type="date"
                      value={tanggalAkhir}
                      onChange={(e) => setTanggalAkhir(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-lg font-semibold"
                  >
                    Cari
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <LogbookTable
                  data={logbooks}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
