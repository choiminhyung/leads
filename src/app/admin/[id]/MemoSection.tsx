'use client'

import { useActionState, useRef } from 'react'
import { addMemo, deleteMemo } from '../actions'

type Memo = { id: number; author: string; content: string; createdAt: Date }

type Props = {
  leadId: number
  initialMemos: Memo[]
}

type State = { message: string; success: boolean }
const empty: State = { message: '', success: false }

export default function MemoSection({ leadId, initialMemos }: Props) {
  const formRef = useRef<HTMLFormElement>(null)

  async function handleAdd(_prev: State, formData: FormData): Promise<State> {
    const author = (formData.get('author') as string).trim()
    const content = (formData.get('content') as string).trim()
    if (!author || !content) return { message: '담당자와 내용을 모두 입력해주세요.', success: false }
    try {
      await addMemo(leadId, author, content)
      formRef.current?.reset()
      return { message: '', success: true }
    } catch {
      return { message: '저장 중 오류가 발생했습니다.', success: false }
    }
  }

  const [state, formAction, pending] = useActionState(handleAdd, empty)

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-base font-semibold text-gray-900">메모</h2>

      {/* 메모 작성 */}
      <form ref={formRef} action={formAction} className="flex flex-col gap-2">
        <input
          name="author"
          type="text"
          placeholder="담당자 이름"
          required
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
        />
        <textarea
          name="content"
          placeholder="메모 내용"
          required
          rows={3}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition resize-none"
        />
        {state.message && (
          <p className="text-xs text-red-500">{state.message}</p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="self-end rounded-lg bg-gray-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gray-700 transition disabled:opacity-50"
        >
          {pending ? '저장 중...' : '메모 추가'}
        </button>
      </form>

      {/* 메모 목록 */}
      {initialMemos.length === 0 ? (
        <p className="text-sm text-gray-400">작성된 메모가 없습니다.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {initialMemos.map((memo) => (
            <li key={memo.id} className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-700">{memo.author}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">
                    {memo.createdAt.toLocaleString('ko-KR')}
                  </span>
                  <form action={deleteMemo.bind(null, memo.id, leadId)}>
                    <button
                      type="submit"
                      className="text-xs text-red-400 hover:text-red-600 transition"
                    >
                      삭제
                    </button>
                  </form>
                </div>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{memo.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
