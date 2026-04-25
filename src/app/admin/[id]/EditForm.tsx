'use client'

import { useActionState } from 'react'
import { updateLead } from '../actions'

type Lead = { id: number; name: string; email: string; phone: string; position: string | null }

type State = { message: string; success: boolean }

const initialState: State = { message: '', success: false }

export default function EditForm({ lead }: { lead: Lead }) {
  async function action(_prev: State, formData: FormData): Promise<State> {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const position = (formData.get('position') as string) || null
    try {
      await updateLead(lead.id, { name, email, phone, position })
      return { message: '수정되었습니다.', success: true }
    } catch {
      return { message: '오류가 발생했습니다.', success: false }
    }
  }

  const [state, formAction, pending] = useActionState(action, initialState)

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-gray-700">이름</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={lead.name}
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">이메일</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={lead.email}
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-sm font-medium text-gray-700">전화번호</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          defaultValue={lead.phone}
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="position" className="text-sm font-medium text-gray-700">직무</label>
        <input
          id="position"
          name="position"
          type="text"
          defaultValue={lead.position ?? ''}
          placeholder="예) 마케터, 개발자, 대표"
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
        />
      </div>

      {state.message && (
        <p className={`text-sm font-medium ${state.success ? 'text-green-600' : 'text-red-500'}`}>
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700 active:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {pending ? '저장 중...' : '저장하기'}
      </button>
    </form>
  )
}
