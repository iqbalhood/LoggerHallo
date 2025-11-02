import { useEffect, useState } from 'react'
import { Header } from '@/components/Header'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { getLogbookStats } from '@/services/logbook'

export function Statistics() {
  const [stats, setStats] = useState<Array<{ kategori: string; total: number }>>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getLogbookStats()
        setStats(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (loading) return <LoadingSpinner />

  const maxTotal = Math.max(...stats.map((s) => s.total), 1)
  const colors = [
    '#3b82f6',
    '#ef4444',
    '#fbbf24',
    '#10b981',
    '#8b5cf6',
    '#f97316',
    '#06b6d4',
    '#ec4899',
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto p-4">
        {error && (
          <ErrorMessage
            message={error}
            onClose={() => setError('')}
          />
        )}

        <div className="mb-6">
          <a
            href="/"
            className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg inline-block"
          >
            ← Kembali
          </a>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Statistik Logbook</h1>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Jumlah Aduan per Kategori
            </h2>

            {stats.length === 0 ? (
              <p className="text-gray-500">Tidak ada data</p>
            ) : (
              <div className="space-y-6">
                {stats.map((stat, index) => {
                  const percentage = (stat.total / maxTotal) * 100
                  return (
                    <div key={stat.kategori}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-gray-700">
                          {stat.kategori}
                        </span>
                        <span className="font-bold text-lg text-gray-900">
                          {stat.total}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="h-3 rounded-full transition-all duration-500"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: colors[index % colors.length],
                          }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {stats.map((stat, index) => (
              <div
                key={stat.kategori}
                className="p-4 rounded-lg text-white text-center"
                style={{ backgroundColor: colors[index % colors.length] }}
              >
                <div className="text-3xl font-bold">{stat.total}</div>
                <div className="text-sm mt-2">{stat.kategori}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
