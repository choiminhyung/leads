'use client'

import { deleteLead } from './actions'

export default function DeleteButton({ id }: { id: number }) {
  async function handleDelete() {
    if (!confirm('정말 삭제하시겠습니까?')) return
    await deleteLead(id)
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition"
    >
      삭제
    </button>
  )
}
