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

  try {
    await db.insert(leads).values({ name, email, phone })
    return { message: '문의가 접수되었습니다. 담당자가 곧 연락드리겠습니다.', success: true }
  } catch {
    return { message: '오류가 발생했습니다. 다시 시도해주세요.', success: false }
  }
}
