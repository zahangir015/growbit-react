import { Card } from '../components/Card'
import { PageHeader } from '../components/Header'

export function ProfilePage({ goals }) {
  return (
    <>
      <PageHeader title="Profile" subtitle="Account and preferences" />
      <Card className="max-w-md p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="grid size-13 place-items-center rounded-full bg-zinc-950 font-bold text-white">
            JT
          </div>
          <div>
            <p className="font-semibold">Jordan Tran</p>
            <p className="text-xs text-zinc-500">jordan@growbit.app</p>
          </div>
        </div>
        <div className="divide-y divide-zinc-100 border-t border-zinc-200 pt-3">
          <KeyValue label="Member since" value="Jan 2026" />
          <KeyValue label="Active goals" value={goals.length} />
          <KeyValue label="Theme" value="Monochrome" />
        </div>
      </Card>
    </>
  )
}

function KeyValue({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-[13px] font-semibold">{value}</span>
    </div>
  )
}
