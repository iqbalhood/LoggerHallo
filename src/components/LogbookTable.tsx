import { Logbook } from '@/types'
import { formatDate } from '@/utils/date'
import { sanitizeHTML } from '@/utils/sanitize'

interface LogbookTableProps {
  data: Logbook[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export function LogbookTable({ data, onEdit, onDelete }: LogbookTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-300">
            <th className="border px-4 py-2 text-left text-sm font-semibold">Tanggal</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Nama</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Alamat</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Aduan</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Kategori</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Penjawab</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Jawaban</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Penyiar</th>
            <th className="border px-4 py-2 text-center text-sm font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={9} className="border px-4 py-4 text-center text-gray-500">
                Tidak ada data ditemukan
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="border px-4 py-2 text-sm">{formatDate(item.tanggal)}</td>
                <td className="border px-4 py-2 text-sm">{sanitizeHTML(item.nama)}</td>
                <td className="border px-4 py-2 text-sm">{sanitizeHTML(item.alamat)}</td>
                <td className="border px-4 py-2 text-sm max-w-xs truncate">{sanitizeHTML(item.aduan)}</td>
                <td className="border px-4 py-2 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                    {item.kategori}
                  </span>
                </td>
                <td className="border px-4 py-2 text-sm">{sanitizeHTML(item.penjawab || '-')}</td>
                <td className="border px-4 py-2 text-sm max-w-xs truncate">{sanitizeHTML(item.jawaban || '-')}</td>
                <td className="border px-4 py-2 text-sm">{sanitizeHTML(item.penyiar || '-')}</td>
                <td className="border px-4 py-2 text-center">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(item.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Yakin ingin menghapus data ini?')) {
                          onDelete(item.id)
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
