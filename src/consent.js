// 쿠키·캐시 동의 상태. 브라우저 localStorage 에 저장됩니다.
const KEY = 'pfl-consent-v1'

/** 저장된 동의가 없으면 null */
export function getConsent() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveConsent({ analytics = false, marketing = false }) {
  const consent = {
    necessary: true,
    analytics,
    marketing,
    savedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(consent))
  } catch {
    // 저장이 막힌 환경(사생활 보호 모드 등)에서는 이번 방문에만 적용됩니다.
  }
  // 분석·광고 스크립트를 붙일 때 이 이벤트를 듣고 동의된 항목만 로드하세요.
  window.dispatchEvent(new CustomEvent('pfl:consent', { detail: consent }))
  return consent
}
