"use client";

import { useActionState, useEffect } from "react";
import { usePostHog } from "posthog-js/react";
import { submitLead, type ActionState } from "./actions";

const initialState: ActionState = { message: "", success: false };

export default function Home() {
  const posthog = usePostHog()
  const [state, formAction, pending] = useActionState(submitLead, initialState)

  useEffect(() => {
    if (!state.message) return
    console.group('[submitLead] 서버 응답 수신')
    console.log('success:', state.success)
    console.log('message:', state.message)
    console.log('timestamp:', new Date().toISOString())
    console.groupEnd()
    posthog.capture(state.success ? 'lead_submitted' : 'lead_submit_failed', {
      success: state.success,
      message: state.message,
    })
  }, [state])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">문의하기</h1>
        <p className="text-sm text-gray-500 mb-8">
          정보를 입력하시면 담당자가 연락드립니다.
        </p>

        <form
          action={formAction}
          onSubmit={(e) => {
            const form = e.currentTarget
            const payload = {
              name: (form.elements.namedItem('name') as HTMLInputElement).value,
              email: (form.elements.namedItem('email') as HTMLInputElement).value,
              phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
            }
            console.group('[submitLead] 폼 제출 시작')
            console.log('payload:', payload)
            console.log('timestamp:', new Date().toISOString())
            console.groupEnd()
          }}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              이름 <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="홍길동"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              이메일 <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-gray-700">
              전화번호 <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="010-0000-0000"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="position" className="text-sm font-medium text-gray-700">
              직무
            </label>
            <input
              id="position"
              name="position"
              type="text"
              placeholder="예) 마케터, 개발자, 대표"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
            />
          </div>

          {state.message && (
            <p
              className={`text-sm font-medium ${
                state.success ? "text-green-600" : "text-red-500"
              }`}
            >
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700 active:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pending ? "제출 중..." : "제출하기"}
          </button>
        </form>
      </div>
    </div>
  );
}
