import { db } from '@/db'
import { leads } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import EditForm from './EditForm'
import MemoSection from './MemoSection'
import { getMemos } from '../actions'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const leadId = Number(id)
  const [lead, memos] = await Promise.all([
    db.query.leads.findFirst({ where: eq(leads.id, leadId) }),
    getMemos(leadId),
  ])

  if (!lead) notFound()

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto flex flex-col gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-8">
            <a href="/admin" className="text-sm text-gray-400 hover:text-gray-700 transition">
              ← 목록
            </a>
            <h1 className="text-2xl font-bold text-gray-900">리드 수정</h1>
          </div>
          <EditForm lead={lead} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <MemoSection leadId={leadId} initialMemos={memos} />
        </div>
      </div>
    </div>
  )
}
