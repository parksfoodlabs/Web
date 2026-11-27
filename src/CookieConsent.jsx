import { useEffect, useRef, useState } from 'react'
import { getConsent, saveConsent } from './consent.js'

const OPTIONS = [
  {
    key: 'necessary',
    title: '필수',
    desc: '사이트 표시와 동의 여부 기억에 필요합니다. 끌 수 없습니다.',
    locked: true,
  },
  {
    key: 'analytics',
    title: '분석',
    desc: '방문 수와 이용 흐름을 파악해 사이트를 개선하는 데 사용합니다.',
  },
  {
    key: 'marketing',
    title: '마케팅',
    desc: '관심사에 맞는 안내와 광고 성과 측정에 사용합니다.',
  },
]

export default function CookieConsent({ open, onClose }) {
  const [showOptions, setShowOptions] = useState(false)
  const [choice, setChoice] = useState({ analytics: false, marketing: false })
  const panelRef = useRef(null)

  // 열릴 때마다 저장된 선택을 불러오고, 다시 연 경우에는 설정을 펼쳐서 보여줍니다.
  useEffect(() => {
    if (!open) return
    const saved = getConsent()
    setChoice({ analytics: !!saved?.analytics, marketing: !!saved?.marketing })
    setShowOptions(!!saved)
    panelRef.current?.focus()
  }, [open])

  if (!open) return null

  const finish = (value) => {
    saveConsent(value)
    onClose()
  }

  return (
    <div
      className="consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      tabIndex={-1}
      ref={panelRef}
    >
      <h2 id="consent-title">쿠키·캐시 사용 안내</h2>
      <p>
        박스푸드랩은 사이트 운영에 꼭 필요한 저장 정보만 기본으로 사용하며, 분석·마케팅 목적의
        쿠키는 동의하신 경우에만 사용합니다. 자세한 내용은{' '}
        <a href="#/privacy">개인정보처리방침</a>에서 확인하실 수 있습니다.
      </p>

      {showOptions && (
        <ul className="consent-options">
          {OPTIONS.map((o) => (
            <li key={o.key}>
              <label>
                <input
                  type="checkbox"
                  checked={o.locked ? true : choice[o.key]}
                  disabled={o.locked}
                  onChange={(e) => setChoice({ ...choice, [o.key]: e.target.checked })}
                />
                <span>
                  <strong>{o.title}</strong>
                  {o.desc}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="consent-actions">
        {showOptions ? (
          <button type="button" className="btn btn-outline" onClick={() => finish(choice)}>
            선택 저장
          </button>
        ) : (
          <button type="button" className="btn btn-text" onClick={() => setShowOptions(true)}>
            설정
          </button>
        )}
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => finish({ analytics: false, marketing: false })}
        >
          필수만 허용
        </button>
        <button
          type="button"
          className="btn btn-cream"
          onClick={() => finish({ analytics: true, marketing: true })}
        >
          모두 동의
        </button>
      </div>
    </div>
  )
}
