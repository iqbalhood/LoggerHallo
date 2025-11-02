import { supabase } from '@/lib/supabase'
import { Logbook } from '@/types'
import { LogbookInput } from '@/schemas/logbook'

interface LogbookFilters {
  keyword?: string
  kategori?: string
  tanggalAwal?: string
  tanggalAkhir?: string
}

export async function getLogbooks(filters?: LogbookFilters) {
  try {
    let query = supabase
      .from('logbook')
      .select('*', { count: 'exact' })
      .order('tanggal', { ascending: false })

    if (filters?.keyword) {
      const keyword = `%${filters.keyword}%`
      query = query.or(
        `nama.ilike.${keyword},alamat.ilike.${keyword},aduan.ilike.${keyword},kategori.ilike.${keyword}`
      )
    }

    if (filters?.kategori) {
      query = query.eq('kategori', filters.kategori)
    }

    if (filters?.tanggalAwal && filters?.tanggalAkhir) {
      query = query
        .gte('tanggal', filters.tanggalAwal)
        .lte('tanggal', filters.tanggalAkhir)
    }

    const { data, error, count } = await query

    if (error) throw error
    return { data: data as Logbook[], count }
  } catch (error) {
    console.error('Error fetching logbooks:', error)
    throw error
  }
}

export async function getLogbookById(id: string) {
  try {
    const { data, error } = await supabase
      .from('logbook')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw error
    return data as Logbook | null
  } catch (error) {
    console.error('Error fetching logbook:', error)
    throw error
  }
}

export async function createLogbook(input: LogbookInput) {
  try {
    const { data: user } = await supabase.auth.getUser()
    if (!user.user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('logbook')
      .insert({
        ...input,
        created_by: user.user.id,
        updated_by: user.user.id,
      })
      .select()
      .single()

    if (error) throw error
    return data as Logbook
  } catch (error) {
    console.error('Error creating logbook:', error)
    throw error
  }
}

export async function updateLogbook(id: string, input: Partial<LogbookInput>) {
  try {
    const { data: user } = await supabase.auth.getUser()
    if (!user.user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('logbook')
      .update({
        ...input,
        updated_by: user.user.id,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Logbook
  } catch (error) {
    console.error('Error updating logbook:', error)
    throw error
  }
}

export async function deleteLogbook(id: string) {
  try {
    const { error } = await supabase
      .from('logbook')
      .delete()
      .eq('id', id)

    if (error) throw error
  } catch (error) {
    console.error('Error deleting logbook:', error)
    throw error
  }
}

export async function getLogbookStats() {
  try {
    const { data, error } = await supabase
      .from('logbook')
      .select('kategori')
      .order('kategori')

    if (error) throw error

    const stats = (data as Logbook[]).reduce((acc, item) => {
      const key = item.kategori
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(stats).map(([kategori, total]) => ({
      kategori,
      total,
    }))
  } catch (error) {
    console.error('Error fetching logbook stats:', error)
    throw error
  }
}
