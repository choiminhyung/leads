import { getLeads } from './actions'
import DeleteButton from './DeleteButton'

export default async function AdminPage() {
  const leads = await getLeads()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">리드 관리</h1>

        {leads.length === 0 ? (
          <p className="text-gray-500 text-sm">접수된 문의가 없습니다.</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-6 py-3 font-medium text-gray-500">ID</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">이름</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">이메일</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">전화번호</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">직무</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">접수일시</th>
                  <th className="px-6 py-3" />
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-400">{lead.id}</td>
                    <td className="px-6 py-4 text-gray-900 font-medium">{lead.name}</td>
                    <td className="px-6 py-4 text-gray-700">{lead.email}</td>
                    <td className="px-6 py-4 text-gray-700">{lead.phone}</td>
                    <td className="px-6 py-4 text-gray-500">{lead.position ?? '-'}</td>
                    <td className="px-6 py-4 text-gray-400">
                      {lead.createdAt.toLocaleString('ko-KR')}
                    </td>
                    <td className="px-6 py-4 flex gap-2 justify-end">
                      <a
                        href={`/admin/${lead.id}`}
                        className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 transition"
                      >
                        수정
                      </a>
                      <DeleteButton id={lead.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
