'use server'

import { db } from '@/db'
import { leads, leadMemos } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function getLeads() {
  return db.query.leads.findMany({
    orderBy: (leads, { desc }) => [desc(leads.createdAt)],
  })
}

export async function updateLead(id: number, data: { name: string; email: string; phone: string; position: string | null }) {
  await db.update(leads).set(data).where(eq(leads.id, id))
  revalidatePath('/admin')
}

export async function deleteLead(id: number) {
  await db.delete(leads).where(eq(leads.id, id))
  revalidatePath('/admin')
}

export async function getMemos(leadId: number) {
  return db.query.leadMemos.findMany({
    where: eq(leadMemos.leadId, leadId),
    orderBy: (memos, { desc }) => [desc(memos.createdAt)],
  })
}

export async function addMemo(leadId: number, author: string, content: string) {
  await db.insert(leadMemos).values({ leadId, author, content })
  revalidatePath(`/admin/${leadId}`)
}

export async function deleteMemo(memoId: number, leadId: number) {
  await db.delete(leadMemos).where(eq(leadMemos.id, memoId))
  revalidatePath(`/admin/${leadId}`)
}
