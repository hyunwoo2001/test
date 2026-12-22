import { CheckCircle2, CircleAlert, CircleDashed } from 'lucide-react'

export default function CheckRow({ icon: Icon, title, description, pass, loading, value }) {
  const unknown = pass == null
  const Mark = unknown ? CircleDashed : pass ? CheckCircle2 : CircleAlert
  return <li>
    <span className="symbol"><Icon size={22}/></span>
    <div><strong>{title}</strong><small>{description}</small></div>
    <span className={'state ' + (unknown ? '' : pass ? 'good' : 'bad')}>
      <Mark size={16}/>{loading ? '점검 중' : unknown ? '확인 불가' : value || (pass ? '정상' : '점검 필요')}
    </span>
  </li>
}
