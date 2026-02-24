'use server'

import { supabase } from '@/utils/supabase'
import { Memo, MemoFormData } from '@/types/memo'
import { sampleMemos } from '@/utils/seedData'

interface DbMemoRow {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
  created_at: string
  updated_at: string
}

function toMemo(row: DbMemoRow): Memo {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category,
    tags: row.tags ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function fetchMemos(): Promise<Memo[]> {
  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('fetchMemos error:', error)
    return []
  }

  return (data ?? []).map(toMemo)
}

export async function createMemoAction(formData: MemoFormData): Promise<Memo | null> {
  const { data, error } = await supabase
    .from('memos')
    .insert({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags ?? [],
    })
    .select()
    .single()

  if (error) {
    console.error('createMemoAction error:', error)
    return null
  }

  return toMemo(data as DbMemoRow)
}

export async function updateMemoAction(
  id: string,
  formData: MemoFormData
): Promise<Memo | null> {
  const { data, error } = await supabase
    .from('memos')
    .update({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags ?? [],
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('updateMemoAction error:', error)
    return null
  }

  return toMemo(data as DbMemoRow)
}

export async function deleteMemoAction(id: string): Promise<boolean> {
  const { error } = await supabase.from('memos').delete().eq('id', id)

  if (error) {
    console.error('deleteMemoAction error:', error)
    return false
  }

  return true
}

export async function seedSampleDataAction(): Promise<void> {
  const { count } = await supabase
    .from('memos')
    .select('*', { count: 'exact', head: true })

  if (count !== null && count > 0) return

  const rows = sampleMemos.map(m => ({
    title: m.title,
    content: m.content,
    category: m.category,
    tags: m.tags,
    created_at: m.createdAt,
    updated_at: m.updatedAt,
  }))

  await supabase.from('memos').insert(rows)
}
