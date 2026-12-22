
import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, PackageOpen, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { submit, explain, currentUser } from '../api/auth'
import './auth.css'

const titles = {
  login: '로그인',
  register: '회원가입',
  verify: '이메일 인증',
  account: '내 계정'
}

export default function AuthPage({ mode }) {
  const nav = useNavigate()
  const { state } = useLocation()

  const [email, setEmail] = useState(state?.email || '')
  const [user, setUser] = useState(null)
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(state?.notice || '')
  const [until, setUntil] = useState(state?.until || 0)
  const [now, setNow] = useState(Date.now())

  const left = Math.max(0, Math.ceil((until - now) / 1000))

  const register = mode === 'register'
  const verify = mode === 'verify'
  const account = mode === 'account'

  useEffect(() => {
    if (!until) return

    const timer = setInterval(() => setNow(Date.now()), 1000)

    return () => clearInterval(timer)
  }, [until])

  useEffect(() => {
    if (!account) return

    let active = true

    currentUser()
      .then(u => {
        if (active) setUser(u)
      })
      .catch(e => {
        if (!active) return

        if (e.response?.status === 401) {
          nav('/login', { replace: true })
        } else {
          setError(explain(e))
        }
      })

    return () => {
      active = false
    }
  }, [account, nav])

  async function handle(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    const action = account
      ? 'logout'
      : event.nativeEvent.submitter?.value || mode

    setError('')
    setNotice('')

    if (action === 'verify' && !/^[0-9]{6}$/.test(data.code)) {
      return setError('인증번호를 입력하세요.')
    }

    if (register && data.password !== data.confirm) {
      return setError('비밀번호가 일치하지 않습니다.')
    }

    delete data.confirm

    if (!account) data.email = email.trim()

    if (
      register &&
      new TextEncoder().encode(data.password).length > 72
    ) {
      return setError('비밀번호는 72바이트까지 입력하세요.')
    }

    setBusy(true)

    try {
      await submit(
        action,
        action === 'resend' ? { email: data.email } : data
      )

      if (action === 'resend') {
        setNow(Date.now())
        setUntil(Date.now() + 600000)
        setNotice('새 인증번호를 보냈습니다.')
        form.elements.code.value = ''

      } else if (register) {
        nav('/verify', {
          state: {
            email: data.email,
            until: Date.now() + 600000
          }
        })

      } else if (verify) {
        nav('/login', {
          replace: true,
          state: {
            email: data.email,
            notice: '인증이 완료됐습니다. 로그인해 주세요.'
          }
        })

      } else if (account) {
        nav('/login', {
          replace: true,
          state: {
            notice: '로그아웃했습니다.'
          }
        })

      } else {
        // 로그인 성공 후 물품 목록으로 이동
        nav('/items', { replace: true })
      }

    } catch (e) {
      setError(explain(e))

    } finally {
      setBusy(false)
    }
  }

  const Icon = verify
    ? Mail
    : account
      ? CheckCircle2
      : PackageOpen

  return (
    <div className="auth">
      <header>
        <nav>
          <img src="/box.svg" width="31" alt="" />
          Everrent
          <span>
            <Link to="/health">시스템 상태</Link>
          </span>
        </nav>
      </header>

      <main>
        <div className="authicon">
          <Icon size={29} />
        </div>

        <h1>{titles[mode]}</h1>

        <p>
          {verify
            ? '메일로 받은 인증번호 6자리를 입력하세요.'
            : register
              ? '물품을 빌리고 빌려줄 계정을 만드세요.'
              : account
                ? '로그인한 회원 정보입니다.'
                : '필요한 물건을 이웃과 나눠 쓰세요.'}
        </p>

        <form onSubmit={handle}>
          {!account && (
            <label>
              이메일
              <input
                required
                type="email"
                value={email}
                name="email"
                maxLength={320}
                autoComplete="email"
                onChange={e => {
                  setEmail(e.target.value)
                  setUntil(0)
                }}
                placeholder="name@example.com"
              />
            </label>
          )}

          {register && (
            <>
              <label>
                닉네임
                <input
                  name="nickname"
                  required
                  maxLength={40}
                  placeholder="최대 40자"
                />
              </label>

              <label>
                전화번호 (선택)
                <input
                  type="tel"
                  name="phone"
                  maxLength={30}
                  placeholder="010-1234-5678"
                />
              </label>
            </>
          )}

          {!verify && !account && (
            <label>
              비밀번호

              <div className="pass">
                <input
                  required
                  name="password"
                  type={show ? 'text' : 'password'}
                  minLength={8}
                  maxLength={72}
                  autoComplete={
                    register ? 'new-password' : 'current-password'
                  }
                  placeholder={
                    register ? '8자 이상' : '비밀번호 입력'
                  }
                />

                <button
                  type="button"
                  aria-label={
                    show ? '비밀번호 숨기기' : '비밀번호 보기'
                  }
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
          )}

          {register && (
            <label>
              비밀번호 확인
              <input
                name="confirm"
                required
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호를 다시 입력하세요"
              />
            </label>
          )}

          {verify && (
            <>
              <label>
                인증번호
                <input
                  name="code"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="one-time-code"
                  placeholder="000000"
                />
              </label>

              <div className="hint">
                {until
                  ? left
                    ? '남은 시간 ' +
                      Math.floor(left / 60) +
                      ':' +
                      String(left % 60).padStart(2, '0')
                    : '유효 시간이 지났습니다.'
                  : '발송 후 10분 이내에 입력하세요.'}

                <a
                  href="http://127.0.0.1:8025/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Mailpit 열기 ↗
                </a>
              </div>
            </>
          )}

          {account &&
            (user ? (
              <section>
                <b>{user.nickname}님</b>
                <p>{user.email}</p>
              </section>
            ) : (
              !error && '확인 중…'
            ))}

          {error && <div role="alert">{error}</div>}
          {notice && <div role="status">{notice}</div>}

          {(!account || user) && (
            <button className="primary" disabled={busy}>
              {busy
                ? '처리 중…'
                : account
                  ? '로그아웃'
                  : verify
                    ? '인증 완료'
                    : register
                      ? '가입하고 인증번호 받기'
                      : '로그인'}
            </button>
          )}

          {verify && (
            <button
              className="resend"
              disabled={busy || left > 540}
              value="resend"
            >
              인증번호 재전송
              {left > 540 ? ` (${left - 540}초)` : ''}
            </button>
          )}
        </form>

        <div className="links">
          {mode !== 'login' && (
            <Link to="/login">로그인 화면</Link>
          )}

          {mode === 'login' && (
            <Link to="/register">회원가입</Link>
          )}

          {!verify && !account && (
            <Link state={{ email }} to="/verify">
              이메일 인증
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}
