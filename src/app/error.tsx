'use client'

import { useEffect } from 'react'
import { usePostHog } from 'posthog-js/react'

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  const posthog = usePostHog()

  useEffect(() => {
    posthog.capture('error_boundary_triggered', {
      message: error.message,
      digest: error.digest,
    })
  }, [error])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-4xl mb-4">⚠️</p>
        <h2 className="text-xl font-bold text-gray-900 mb-2">오류가 발생했습니다</h2>
        <p className="text-sm text-gray-500 mb-6">
          일시적인 문제일 수 있습니다. 다시 시도해주세요.
        </p>
        {error.digest && (
          <p className="text-xs text-gray-400 mb-6 font-mono">오류 코드: {error.digest}</p>
        )}
        <button
          onClick={unstable_retry}
          className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700 transition"
        >
          다시 시도
        </button>
      </div>
    </div>
  )
}
