'use server'

import { db } from '@/db'
import { leads } from '@/db/schema'

export type ActionState = {
  message: string
  success: boolean
}

export async function submitLead(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const position = (formData.get('position') as string) || null

  console.log('[submitLead] 수신:', { name, email, phone, position, at: new Date().toISOString() })

  try {
    console.log('[submitLead] DB insert 시도...')
    await db.insert(leads).values({ name, email, phone, position })
    console.log('[submitLead] DB insert 성공')
    return { message: '문의가 접수되었습니다. 담당자가 곧 연락드리겠습니다.', success: true }
  } catch (e) {
    console.error('[submitLead] DB insert 실패:', e)
    return { message: '오류가 발생했습니다. 다시 시도해주세요.', success: false }
  }
}
