export const CONTACT = {
  tel: '043-750-8354',
  mobile: '010-6669-2453',
  email: 'Pfl830@naver.com',
}

export const PHILOSOPHY = [
  { lead: '좋은 원물을 알아보는', word: '눈' },
  { lead: '제대로 손질할 줄 아는', word: '기술' },
  { lead: '작은 차이도 타협하지 않는', word: '고집' },
]

export const WHY = [
  {
    image: '음성 공판장 · 원물 입고 컷',
    src: '/images/why/sourcing.jpg',
    title: '원물 수급',
    desc: '대한민국 대표 축산 중심지 충북 음성. 도축 현장과 맞닿은 수급 기반으로 좋은 원재료를 직접 선별·확보합니다.',
  },
  {
    image: '숙련 작업자 손 클로즈업',
    src: '/images/why/craft.jpg',
    title: '15년의 고집',
    desc: '15년간 현장에서 쌓은 경험과 노하우로 원재료 하나, 손질 과정 하나에도 타협하지 않습니다.',
    highlight: true,
  },
  {
    image: '손질 원물 · 제품 컷',
    src: '/images/why/product.jpg',
    title: '원물부터 제품까지',
    desc: '원물 확보부터 전처리·가공·제품 개발까지, 재료의 가치를 제대로 살린 제품을 만듭니다.',
  },
]

// 탭 필터. spec 은 탭 오른쪽에 표시되는 규격 문구.
export const CATEGORIES = [
  { key: 'all', label: '전체', spec: '원물 15kg' },
  { key: 'raw', label: '손질 원물', spec: '15kg 단위' },
  { key: 'boiled', label: '삶은 내장류', spec: '5kg 규격' },
  { key: 'base', label: '탕·전골 베이스', spec: '규격 협의' },
]

// 막내장·천엽·허파는 사진이 없어 잠시 꺼 둔 상태입니다. src 를 넣고 주석을 풀면 다시 표시됩니다.
// TODO: cats(품목별 분류)는 시안에 없어 임시로 넣은 값입니다. 실제 취급 형태에 맞게 수정하세요.
export const PRODUCTS = [
  { name: '곱창', en: 'GOPCHANG', src: '/images/products/gopchang.jpg', cats: ['raw', 'base'] },
  { name: '대창', en: 'DAECHANG', src: '/images/products/daechang.jpg', cats: ['raw', 'base'] },
  { name: '막창', en: 'MAKCHANG', src: '/images/products/makchang.jpg', cats: ['raw'] },
  { name: '양', en: 'YANG', src: '/images/products/yang.jpg', cats: ['raw', 'boiled', 'base'] },
  // { name: '막내장', en: 'MAKNAEJANG', cats: ['raw', 'boiled'] },
  { name: '간', en: 'GAN', src: '/images/products/gan.jpg', cats: ['raw'] },
  // { name: '천엽', en: 'CHEONYEOP', cats: ['raw'] },
  // { name: '허파', en: 'HEOPA', cats: ['raw', 'boiled'] },
  { name: '염통', en: 'YEOMTONG', src: '/images/products/yeomtong.jpg', cats: ['raw', 'boiled'] },
  { name: '소머리', en: 'SOMEORI', src: '/images/products/someori.jpg', cats: ['boiled', 'base'] },
]

export const SPECS = [
  { label: '손질 원물', value: '15kg 단위' },
  { label: '삶은 내장류', value: '5kg 규격' },
  { label: '삶은 소머리', value: '5~10kg' },
  { label: '보관', value: '냉장 · 냉동 협의' },
]

export const PROCESS = [
  { title: '원물 수급', src: '/images/process/01-sourcing.jpg', desc: '음성 도축 현장 인근' },
  { title: '선별', src: '/images/process/02-sorting.jpg', desc: '신선도 · 상태 확인' },
  { title: '세척 · 손질', src: '/images/process/03-cleaning.jpg', desc: '지방 · 이물질 제거' },
  { title: '전처리', src: '/images/process/04-prep.jpg', desc: '잡내 제거' },
  // 사진이 준비되면 src 를 채워서 주석을 풀면 다시 표시됩니다.
  // { title: '포장', src: '/images/process/05-packing.jpg', desc: '진공 · 규격 포장' },
  // { title: '보관 · 출고', src: '/images/process/06-shipping.jpg', desc: '온도 관리 · 전국 납품' },
]

export const MEALKITS = [
  { name: '한우 곱창전골', image: '한우 곱창전골 패키지 · 조리컷' },
  { name: '한우 곱창볶음', image: '한우 곱창볶음 패키지 · 조리컷' },
  { name: '내장탕', image: '내장탕 패키지 · 조리컷' },
  { name: '소머리국밥', image: '소머리국밥 패키지 · 조리컷' },
]

export const GALLERY = [
  { label: '원물을 고르는 손 (대형)', src: '/images/gallery/1.jpg', large: true },
  { label: '작업 현장 스틸', src: '/images/gallery/2.jpg' },
  { label: '설비 · 디테일', src: '/images/gallery/3.jpg' },
  { label: '작업 현장 스틸', src: '/images/gallery/4.jpg' },
  { label: '설비 · 디테일', src: '/images/gallery/5.jpg' },
]
