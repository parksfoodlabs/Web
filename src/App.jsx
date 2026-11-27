import { useEffect, useState } from 'react'
import CookieConsent from './CookieConsent.jsx'
import Privacy from './Privacy.jsx'
import { getConsent } from './consent.js'
import {
  CATEGORIES,
  CONTACT,
  GALLERY,
  MEALKITS,
  PHILOSOPHY,
  PROCESS,
  PRODUCTS,
  SPECS,
  WHY,
} from './data.js'

/* 사진이 준비되면 src 를 넘기면 됩니다. 없으면 시안의 [ 라벨 ] 자리표시가 보입니다. */
function Photo({ label, src, className = '' }) {
  return (
    <div className={`photo ${className}`}>
      {src ? <img src={src} alt={label} loading="lazy" /> : <span>[ {label} ]</span>}
    </div>
  )
}

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="PARK'S FOODLAB 홈">
      {/* TODO: 정식 로고 파일로 교체 */}
      <svg viewBox="0 0 90 90" className="logo-mark" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square">
          <path d="M3.5 3.5h83v83h-83z" strokeWidth="5" />
          <path d="M22 20v28h30V20M22 34h30" />
          <path d="M52 30h16" />
          <path d="M22 62h46v24" />
        </g>
      </svg>
      <strong>PARK’S</strong>
      <span>FOODLAB</span>
    </a>
  )
}

function Header({ isHome }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Logo />
        <nav className="nav" aria-label="주요 메뉴">
          <a href="#top" className={isHome ? 'active' : ''}>HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="header-tel" href={`tel:${CONTACT.tel}`}>{CONTACT.tel}</a>
        <a className="header-cta" href="#contact">납품 문의</a>
      </div>
    </header>
  )
}

function YearsBadge() {
  return (
    <svg className="badge" viewBox="0 0 200 200" aria-label="15 Years">
      <defs>
        <path id="badge-top" d="M100 100 m-78 0 a78 78 0 1 1 156 0" />
        <path id="badge-bottom" d="M100 100 m-85 0 a85 85 0 0 0 170 0" />
      </defs>
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="88" />
      <text className="badge-ring">
        <textPath href="#badge-top" startOffset="50%" textAnchor="middle">
          CHUNGBUK EUMSEONG
        </textPath>
      </text>
      <text className="badge-ring">
        <textPath href="#badge-bottom" startOffset="50%" textAnchor="middle">
          SUPPLY OF RAW LIVESTOCK BY-PRODUCTS
        </textPath>
      </text>
      <text x="84" y="132" textAnchor="middle" className="badge-num">15</text>
      <text x="140" y="140" textAnchor="middle" className="badge-years">YEARS</text>
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-content">
        <h1>고집이 맛을 만듭니다.</h1>
        <p>원물을 아는 사람이, 음식의 차이를 만듭니다.</p>
      </div>
      <div className="hero-actions">
        {/* TODO: 브랜딩 필름 URL 연결 */}
        <a className="btn btn-black" href="#hands">
          <span aria-hidden="true">▶</span> 브랜딩 필름 풀버전 보기
        </a>
        <a className="btn btn-ghost" href="#contact">납품·제휴 문의</a>
      </div>
      <YearsBadge />
    </section>
  )
}

function Philosophy() {
  return (
    <section className="section philosophy" id="about">
      <p className="eyebrow center">BRAND PHILOSOPHY</p>
      <h2 className="statement">
        좋은 음식은 좋은 <em>원재료</em>에서 시작되고,
        <br />그 맛은 만드는 사람의 <em>고집</em>에서 완성됩니다.
      </h2>
      <p className="lede center">
        우리가 만족하지 못한 음식은 고객에게 내놓지 않습니다. 이것이 박스푸드랩의 고집입니다.
      </p>
      <ul className="pillars">
        {PHILOSOPHY.map((p) => (
          <li key={p.word}>
            <span>{p.lead}</span>
            <strong>{p.word}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Why() {
  return (
    <section className="section why">
      <p className="eyebrow center">WHY PARK’S FOODLAB</p>
      <h2 className="statement">
        <em>원물</em>부터 다릅니다.
        <br />시작부터 경쟁력이 다릅니다.
      </h2>
      <p className="lede center">
        축산 부산물은 누구나 취급할 수 있어도, 누구나 제대로 다룰 수 있는 것은 아닙니다.
      </p>
      <div className="why-rows container">
        {WHY.map((row) => (
          <article key={row.title} className={`why-row${row.highlight ? ' is-highlight' : ''}`}>
            <Photo label={row.image} src={row.src} className="why-photo" />
            <h3>{row.title}</h3>
            <p>{row.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Products() {
  const [active, setActive] = useState('all')
  const category = CATEGORIES.find((c) => c.key === active)
  const items = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cats.includes(active))

  return (
    <section className="section products" id="products">
      <div className="container">
        <p className="eyebrow">B2B PRODUCTS</p>
        <h2 className="serif-title">한우 부산물 원물 라인업</h2>

        <div className="cow">
          <img src="/images/cow-diagram.png" alt="한우 부위별 부산물 안내도" />
          <span className="cow-label l1">소 머리</span>
          <span className="cow-label l2">간, 양,<br />천엽, 막창</span>
          <span className="cow-label r1">허파, 염통</span>
          <span className="cow-label r2">곱창, 대창,<br />막내장</span>
        </div>

        <div className="tabs-bar">
          <div className="tabs" role="tablist" aria-label="품목 분류">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={active === c.key}
                className={active === c.key ? 'active' : ''}
                onClick={() => setActive(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <span className="tabs-spec">{category.spec}</span>
        </div>

        <ul className="product-grid">
          {items.map((p) => (
            <li key={p.en}>
              <Photo label={`${p.name} 원물`} src={p.src} />
              <strong>{p.name}</strong>
              <span>{p.en}</span>
            </li>
          ))}
        </ul>

        <div className="spec-banner">
          <dl>
            {SPECS.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <a className="btn btn-cream" href="#contact">품목·견적 문의 →</a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section light process">
      <div className="container">
        <p className="eyebrow">PROCESS</p>
        <h2 className="serif-title large">
          원물 입고부터 출고까지,
          <br />그냥 넘기는 단계는 없습니다.
        </h2>
        <p className="lede">
          품목별 특성에 맞는 세척과 손질, 불필요한 지방·이물질 제거, 잡내를 줄이는 전처리. 입고부터
          출고까지 위생과 온도를 관리합니다.
        </p>
        <ol className="process-grid">
          {PROCESS.map((step, i) => (
            <li key={step.title}>
              <Photo label={step.title} src={step.src} className="dim" />
              <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
              <strong>{step.title}</strong>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Mealkit() {
  return (
    <section className="section light mealkit">
      <div className="container narrow mealkit-inner">
        <div className="mealkit-copy">
          <span className="pill">COMING SOON</span>
          <h2 className="serif-title large">
            현장의 고집을
            <br />집에서도 그대로.
          </h2>
          <p className="lede">
            좋은 원물을 고르는 눈과 제대로 손질하는 기술, 맛에 대한 고집을 담은 한우 곱창 밀키트를
            준비하고 있습니다.
          </p>
          <button className="btn btn-green" type="button" disabled>
            스마트스토어 구매 (출시 후 활성)
          </button>
        </div>
        <ul className="mealkit-grid">
          {MEALKITS.map((m) => (
            <li key={m.name}>
              <Photo label={m.image} />
              <div className="mealkit-bar">
                <strong>{m.name}</strong>
                <span>600g · 출시 예정</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Hands() {
  return (
    <section className="section hands" id="hands">
      <div className="container">
        <p className="eyebrow">THE HANDS</p>
        <h2 className="serif-title large">
          원물을 아는 손이
          <br />음식의 차이를 만듭니다.
        </h2>
        <p className="lede">연출 없이, 실제 원물과 손질하는 손, 작업 현장을 그대로 담습니다.</p>
        <div className="gallery">
          {GALLERY.map((g, i) => (
            <Photo key={i} label={g.label} src={g.src} className={g.large ? 'large' : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container narrow contact-inner">
        <div>
          <p className="eyebrow">B2B PARTNERSHIP</p>
          <h2 className="serif-title large">
            좋은 원물이 필요하시다면,
            <br />먼저 이야기 나눠보세요.
          </h2>
          <p className="lede">식당·프랜차이즈 원물 공급 · 식자재 유통 · 온라인몰 입점 · 밀키트 협업</p>
        </div>
        <div>
          <ul className="contact-list">
            <li>
              <span>대표전화</span>
              <a href={`tel:${CONTACT.tel}`}>{CONTACT.tel} <i>↗</i></a>
            </li>
            <li>
              <span>휴대폰</span>
              <a href={`tel:${CONTACT.mobile}`}>{CONTACT.mobile} <i>↗</i></a>
            </li>
            <li>
              <span>이메일</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email} <i>↗</i></a>
            </li>
            <li>
              <span>카카오톡</span>
              <em>오픈프로필 개설 예정 <i>↗</i></em>
            </li>
          </ul>
          <p className="contact-note">
            상담 평일 09:00–17:00 · 주말·공휴일 휴무 · 음성 사업장 방문 상담은 사전 예약
          </p>
          <div className="contact-actions">
            {/* TODO: 문의 페이지가 생기면 링크 교체 */}
            <a className="btn btn-cream" href={`mailto:${CONTACT.email}`}>문의 페이지로 →</a>
            <a className="btn btn-outline" href={`tel:${CONTACT.tel}`}>전화 걸기</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ onOpenCookieSettings }) {
  return (
    <footer className="footer">
      <div className="container narrow">
        <div className="footer-top">
          <a href="#top" className="footer-logo">
            <strong>박씨고집</strong>
            <span>PARK’S FOODLAB</span>
          </a>
          <nav aria-label="하단 메뉴">
            <a href="#top">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#contact">CONTACT</a>
            <a href="#/privacy">개인정보처리방침</a>
            <button type="button" className="footer-link-btn" onClick={onOpenCookieSettings}>
              쿠키 설정
            </button>
          </nav>
        </div>
        <address>
          <p>주식회사 박스푸드랩 (PARK’S FOODLAB) | 대표이사 박경관 | 사업자등록번호 271-88-03650</p>
          <p>충청북도 음성군 대소읍 대금로 165-18, 다동 2열 8호</p>
          <p>
            T. {CONTACT.tel} | M. {CONTACT.mobile} | E. {CONTACT.email} | 상담 평일 09:00–17:00
            (주말·공휴일 휴무)
          </p>
        </address>
        <p className="copyright">© 2026 PARK’S FOODLAB. All rights reserved.</p>
      </div>
    </footer>
  )
}

const PRIVACY_HASH = '#/privacy'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [consentOpen, setConsentOpen] = useState(() => !getConsent())
  const isPrivacy = hash === PRIVACY_HASH

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // 페이지 전환 후 스크롤 위치: 방침 페이지는 맨 위, 홈은 해시가 가리키는 섹션.
  useEffect(() => {
    if (isPrivacy) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (hash.length > 1) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    }
    document.title = isPrivacy
      ? "개인정보처리방침 | PARK'S FOODLAB"
      : "박씨고집 | PARK'S FOODLAB"
  }, [hash, isPrivacy])

  const openCookieSettings = () => setConsentOpen(true)

  return (
    <>
      <Header isHome={!isPrivacy} />
      <main>
        {isPrivacy ? (
          <Privacy onOpenCookieSettings={openCookieSettings} />
        ) : (
          <>
            <Hero />
            <Philosophy />
            <Why />
            <Products />
            <Process />
            <Mealkit />
            <Hands />
            <Contact />
          </>
        )}
      </main>
      <Footer onOpenCookieSettings={openCookieSettings} />
      <CookieConsent open={consentOpen} onClose={() => setConsentOpen(false)} />
    </>
  )
}
