import { Handler } from '@netlify/functions'
import { createClient } from 'npm:@supabase/supabase-js'
import ExcelJS from 'npm:exceljs'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
}

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: corsHeaders,
    }
  }

  try {
    const bulanAwal = event.queryStringParameters?.bulan_awal
    const bulanAkhir = event.queryStringParameters?.bulan_akhir

    if (!bulanAwal || !bulanAkhir) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'bulan_awal dan bulan_akhir harus diisi' }),
      }
    }

    const authHeader = event.headers.authorization
    const token = authHeader?.split('Bearer ')[1]

    if (!token) {
      return {
        statusCode: 401,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Unauthorized' }),
      }
    }

    const supabase = createClient(
      process.env.SUPABASE_URL || '',
      process.env.SUPABASE_ANON_KEY || '',
      {
        global: { headers: { Authorization: `Bearer ${token}` } },
      }
    )

    const tglAwal = `${bulanAwal}-01`
    const tglAkhirDate = new Date(`${bulanAkhir}-01`)
    tglAkhirDate.setMonth(tglAkhirDate.getMonth() + 1)
    tglAkhirDate.setDate(0)
    const tglAkhir = tglAkhirDate.toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('logbook')
      .select('*')
      .gte('tanggal', tglAwal)
      .lte('tanggal', tglAkhir)
      .order('tanggal', { ascending: false })

    if (error) {
      throw error
    }

    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Logbook')

    worksheet.columns = [
      { header: 'No', key: 'no', width: 5 },
      { header: 'Tanggal', key: 'tanggal', width: 12 },
      { header: 'Nama', key: 'nama', width: 20 },
      { header: 'Alamat', key: 'alamat', width: 25 },
      { header: 'Aduan', key: 'aduan', width: 30 },
      { header: 'Kategori', key: 'kategori', width: 25 },
      { header: 'Penjawab', key: 'penjawab', width: 15 },
      { header: 'Jawaban', key: 'jawaban', width: 30 },
      { header: 'Penyiar', key: 'penyiar', width: 15 },
      { header: 'Operator', key: 'operator', width: 15 },
      { header: 'Terusan', key: 'terusan', width: 15 },
    ]

    worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } }
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF003366' },
    }

    (data || []).forEach((row: any, index: number) => {
      worksheet.addRow({
        no: index + 1,
        tanggal: row.tanggal,
        nama: row.nama,
        alamat: row.alamat,
        aduan: row.aduan,
        kategori: row.kategori,
        penjawab: row.penjawab || '',
        jawaban: row.jawaban || '',
        penyiar: row.penyiar || '',
        operator: row.operator || '',
        terusan: row.terusan || '',
      })
    })

    const buffer = await workbook.xlsx.writeBuffer()

    return {
      statusCode: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename=logbook_${Date.now()}.xlsx`,
      },
      body: Buffer.from(buffer as any).toString('base64'),
      isBase64Encoded: true,
    }
  } catch (error: any) {
    console.error('Export error:', error)
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: error.message || 'Server error' }),
    }
  }
}
