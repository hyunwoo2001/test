import axios from 'axios'
const client = axios.create({baseURL:'/api',timeout:15000})
export async function submit(action, data) {
  const csrf = await client.get('/auth/csrf')
  if (!csrf.data.token) throw Error('csrf')
  return client.post('/auth/'+action, action === 'login' ? new URLSearchParams(data) : data,
    {headers:{'X-CSRF-TOKEN':csrf.data.token}})
}
export async function currentUser() {
  const response = await client.get('/users/me')
  return response.data
}
export function explain(error) {
  const r=error.response
  if (r?.data?.message) return r.data.message
  if (r?.status===401) return '이메일, 비밀번호, 이메일 인증 여부를 확인하세요.'
  if (r?.status===403) return '요청이 거절됐습니다. 새로고침 후 다시 시도하세요.'
  return '요청을 처리할 수 없습니다. 서버 실행 상태를 확인하세요.'
}
