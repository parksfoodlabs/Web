import { CONTACT } from './data.js'

// TODO: 초안입니다. 시행일, 보유 기간, 보호책임자, 위탁 업체는 실제 운영에 맞게 확정하고 법률 검토를 받으세요.
const EFFECTIVE_DATE = '2026년 11월 24일'

export default function Privacy({ onOpenCookieSettings }) {
  return (
    <article className="policy">
      <header className="policy-head">
        <p className="eyebrow center">PRIVACY POLICY</p>
        <h1>개인정보처리방침</h1>
        <p className="policy-date">시행일 {EFFECTIVE_DATE}</p>
      </header>

      <div className="policy-body">
        <p>
          주식회사 박스푸드랩(이하 ‘회사’)은 「개인정보 보호법」 등 관련 법령을 준수하며,
          정보주체의 개인정보를 보호하고 관련 고충을 신속하게 처리하기 위해 다음과 같이
          개인정보처리방침을 수립·공개합니다.
        </p>

        <section>
          <h2>1. 개인정보의 처리 목적</h2>
          <p>회사는 다음 목적으로만 개인정보를 처리하며, 목적이 변경되는 경우 사전에 동의를 받습니다.</p>
          <ul>
            <li>납품·제휴·견적 문의에 대한 상담과 회신</li>
            <li>거래 협의, 계약 체결 및 이행을 위한 연락</li>
            <li>문의 이력 관리와 분쟁 대응</li>
          </ul>
        </section>

        <section>
          <h2>2. 처리하는 개인정보 항목</h2>
          <p>
            본 사이트에는 회원가입과 온라인 입력 양식이 없습니다. 회사는 정보주체가 전화·이메일로
            문의하면서 직접 제공한 정보만 처리합니다.
          </p>
          <div className="policy-table">
            <table>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>항목</th>
                  <th>수집 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>문의·상담</td>
                  <td>성명, 상호(업체명), 연락처, 이메일 주소, 문의 내용</td>
                  <td>전화, 이메일</td>
                </tr>
                <tr>
                  <td>자동 생성 정보</td>
                  <td>IP 주소, 접속 일시, 브라우저·기기 정보</td>
                  <td>사이트 접속 시 서버에 자동 기록</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>3. 개인정보의 처리 및 보유 기간</h2>
          <ul>
            <li>문의·상담 정보: 상담 종료 후 1년간 보관한 뒤 파기합니다.</li>
            <li>
              거래가 성립한 경우: 계약·대금 결제 및 재화 공급에 관한 기록은 관계 법령에 따라
              5년간 보관합니다.
            </li>
            <li>그 밖에 법령에서 보존 기간을 정한 경우 해당 기간 동안 보관합니다.</li>
          </ul>
        </section>

        <section>
          <h2>4. 개인정보의 제3자 제공</h2>
          <p>
            회사는 정보주체의 동의가 있거나 법령에 특별한 규정이 있는 경우를 제외하고 개인정보를
            제3자에게 제공하지 않습니다.
          </p>
        </section>

        <section>
          <h2>5. 개인정보 처리의 위탁</h2>
          <p>
            회사는 현재 개인정보 처리 업무를 외부에 위탁하지 않습니다. 위탁이 발생하는 경우 수탁자와
            위탁 업무 내용을 본 방침에 공개합니다.
          </p>
        </section>

        <section>
          <h2>6. 개인정보의 파기</h2>
          <p>
            보유 기간이 지나거나 처리 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은
            복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.
          </p>
        </section>

        <section>
          <h2>7. 정보주체의 권리와 행사 방법</h2>
          <p>
            정보주체는 언제든지 자신의 개인정보에 대한 열람, 정정, 삭제, 처리정지를 요구할 수
            있습니다. 아래 연락처로 요청하시면 지체 없이 조치합니다. 대리인을 통해 요청하는 경우
            위임장을 제출해야 합니다.
          </p>
        </section>

        <section>
          <h2>8. 쿠키 및 브라우저 저장 정보</h2>
          <ul>
            <li>
              필수: 쿠키·캐시 동의 여부를 기억하기 위해 브라우저 저장소(localStorage)에 선택 결과를
              저장합니다.
            </li>
            <li>
              분석·마케팅: 동의하신 경우에만 사용합니다. 사용하는 도구가 추가되면 본 방침에 그
              내용을 공개합니다.
            </li>
            <li>
              글꼴 표시를 위해 Google Fonts를 이용하며, 이 과정에서 접속 IP 주소가 Google 서버에
              전달될 수 있습니다.
            </li>
          </ul>
          <p>
            동의 내용은 언제든지 바꿀 수 있고, 브라우저 설정에서 쿠키와 저장 정보를 삭제하거나
            차단할 수 있습니다.
          </p>
          <button type="button" className="btn btn-outline" onClick={onOpenCookieSettings}>
            쿠키 설정 변경
          </button>
        </section>

        <section>
          <h2>9. 개인정보의 안전성 확보 조치</h2>
          <ul>
            <li>개인정보 취급자를 최소한으로 지정하고 관리합니다.</li>
            <li>개인정보가 담긴 계정과 기기에 접근 권한과 비밀번호를 설정합니다.</li>
            <li>개인정보가 담긴 문서와 저장 매체는 잠금장치가 있는 곳에 보관합니다.</li>
          </ul>
        </section>

        <section>
          <h2>10. 개인정보 보호책임자</h2>
          <dl className="policy-contact">
            <div>
              <dt>담당</dt>
              <dd>주식회사 박스푸드랩 개인정보 보호 담당</dd>
            </div>
            <div>
              <dt>전화</dt>
              <dd><a href={`tel:${CONTACT.tel}`}>{CONTACT.tel}</a></dd>
            </div>
            <div>
              <dt>이메일</dt>
              <dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>11. 권익침해 구제 방법</h2>
          <p>개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의하실 수 있습니다.</p>
          <ul>
            <li>개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)</li>
            <li>개인정보분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
            <li>대검찰청 사이버수사과: 국번 없이 1301 (www.spo.go.kr)</li>
            <li>경찰청 사이버수사국: 국번 없이 182 (ecrm.police.go.kr)</li>
          </ul>
        </section>

        <section>
          <h2>12. 개인정보처리방침의 변경</h2>
          <p>
            본 방침은 {EFFECTIVE_DATE}부터 적용됩니다. 내용이 추가·삭제·수정되는 경우 시행 7일
            전부터 본 페이지를 통해 알립니다.
          </p>
        </section>

        <a className="policy-back" href="#top">← 홈으로 돌아가기</a>
      </div>
    </article>
  )
}
