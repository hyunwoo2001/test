import { Monitor, RefreshCw, Server, Table2, Puzzle, CalendarCheck, Clock3, Activity } from 'lucide-react'
import CheckRow from '../components/CheckRow'
import Stack from '../components/Stack'
import useHealth from '../hooks/useHealth'

const messages = {
  ok: ['모든 점검을 통과했습니다', 'Spring Boot가 PostgreSQL에 연결되어 필요한 DB 구성을 확인했습니다.'],
  loading: ['연결을 확인하고 있습니다', '서버에 최신 점검 결과를 요청했습니다.'],
  offline: ['서버에 연결할 수 없습니다', 'IntelliJ에서 EverrentApplication이 8080 포트로 실행 중인지 확인하세요.'],
  timeout: ['서버 응답이 지연됩니다', '7초 안에 응답을 받지 못했습니다. 서버와 Docker 상태를 확인하세요.'],
  partial: ['DB 구성을 확인해 주세요', '아래 점검 결과에서 누락된 항목을 확인하세요.'],
  database: ['데이터베이스 점검에 실패했습니다', 'Docker에서 PostgreSQL이 실행 중인지 확인하고 서버 로그를 살펴보세요.'],
  invalid: ['응답 형식을 확인해 주세요', '8080 포트에서 Everrent 백엔드가 실행 중인지 확인하세요.']
}

export default function HealthPage() {
  const { data, kind, time, ms, retry } = useHealth()
  const loading = kind === 'loading'
  const [title, hint] = messages[kind]
  const rows = [
    [Server, '백엔드 API', 'Spring Boot · GET /api/health', data ? true : kind === 'database' ? true : loading ? null : false],
    [Table2, '데이터베이스 테이블', 'PostgreSQL · public 스키마', data && data.matchedTables === 17, data && data.matchedTables + ' / 17개'],
    [Puzzle, '데이터베이스 확장', '기간 비교에 필요한 btree_gist 설치 여부', data?.btreeGist],
    [CalendarCheck, '기간 중복 방지', '승인 예약과 대여 불가 기간의 배제 제약조건 등록 여부', data?.exclusions]
  ]
  return <>
    <header><nav><img src="/box.svg" alt="" width="31"/>Everrent<span><Monitor size={16}/>로컬 개발 환경</span></nav></header>
    <main>
      <div className="heading"><h1>시스템 상태</h1><button disabled={loading} onClick={retry}>
        <RefreshCw size={16} className={loading?'spin':''}/>{loading?'점검 중':'다시 점검'}</button></div>
      <section className="banner" role="status">
        <Stack/>
        <div className="copy">
          <div className={'label '+kind}><i/>{loading?'점검 중':kind==='ok'?'정상 작동':'확인 필요'}</div>
          <h2>{title}</h2><p>{hint}</p>
        </div>
      </section>
      <section className="details"><div className="top"><h3>항목별 점검 결과</h3>
        {time && <span><Clock3 size={14}/>마지막 점검 {time}</span>}</div>
        <ul>{rows.map(([icon, name, description, pass, value]) =>
          <CheckRow key={name} icon={icon} title={name} description={description} pass={pass} loading={loading} value={value}/>)}</ul>
      </section>
      <footer><Activity size={15}/>{data ? '응답 시간 '+ms+' ms' : 'GET /api/health'}
        {data && <details><summary>API 응답 보기</summary><pre>{JSON.stringify(data,null,2)}</pre></details>}
      </footer>
    </main>
  </>
}
