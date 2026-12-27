import { ShieldAlert } from 'lucide-react'

const rows = [
  { time: '09:30', who: 'Chan T. M.', what: 'Consultation', state: 'Done' },
  { time: '10:15', who: 'Wong S. Y.', what: 'Follow-up', state: 'In room' },
  { time: '11:00', who: 'Lam K. H.', what: 'Prescription review', state: 'Waiting' },
  { time: '11:45', who: 'Cheung M.', what: 'Skin consultation', state: 'Booked' },
]

export default function Preview() {
  return (
    <figure>
      <div className="rounded-2xl border border-line bg-card p-4">
        <div className="flex h-8 items-center justify-between px-2 text-sm">
          <span className="font-medium">Appointments</span>
          <span className="font-mono text-xs text-muted">Tue 14 Oct</span>
        </div>
        <ul className="mt-2">
          {rows.map((r) => (
            <li key={r.time} className={`flex h-11 items-center gap-4 rounded-lg px-2 text-sm ${r.state === 'In room' ? 'bg-raised' : ''}`}>
              <span className="w-12 font-mono text-xs tabular-nums text-muted">{r.time}</span>
              <span className="flex-1 truncate">{r.who}</span>
              <span className="hidden truncate text-fg2 sm:block">{r.what}</span>
              <span className={`w-16 text-right text-xs ${r.state === 'In room' ? 'text-accent' : 'text-muted'}`}>{r.state}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-bad/30 p-3 text-sm">
          <ShieldAlert size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-bad" />
          <p><span className="font-medium">Amoxicillin 500 mg blocked.</span> <span className="text-fg2">Penicillin allergy on file for Lam K. H.</span></p>
        </div>
      </div>
      <figcaption className="mt-3 px-1 font-mono text-xs text-muted">Scribo, recreated with sample data</figcaption>
    </figure>
  )
}
