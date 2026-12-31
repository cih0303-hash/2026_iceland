// 첫 화면 목차입니다. 위에서부터 순서대로 번호가 붙습니다.
// 기록 파일(예: tokyo.js)을 올린 뒤 ready:true 를 넣으면 눌러서 들어갈 수 있습니다. 없으면 '준비 중'으로 보입니다.
// photos:true 는 사진 파일(예: iceland-photos.js)이 있을 때만 넣습니다.
window.SECTIONS = [
  {name:"나의 여행 기록", short:"여행", list:[
    {id:"tokyo",   title:"2024년 도쿄",       period:"2024.3.28 - 4.5",  ready:true},
    {id:"kyoto",   title:"2025년 교토"},
    {id:"paris",   title:"2026년 파리"},
    {id:"iceland", title:"2026년 아이슬란드", period:"2026.1.15 - 1.25", ready:true, photos:true}
  ]},
  {name:"나의 답사 기록", short:"답사", list:[
    {id:"f2003-jeju",      title:"2003. 제주(지질학)"},
    {id:"f2003-usa",       title:"2003. 미국 동부-서부"},
    {id:"f2004-kyushu",    title:"2004. 일본 큐슈"},
    {id:"f2012-jeongeup",  title:"2012. 정읍"},
    {id:"f2018-daegu",     title:"2018. 대구"},
    {id:"f2018-seoul",     title:"2018. 서울-경기-강화"},
    {id:"f2018-chungnam",  title:"2018. 충남 독립운동사적지"},
    {id:"f2021-ganggyeong",title:"2021. 충남 강경"},
    {id:"f2021-seosan",    title:"2021. 충남 서산"},
    {id:"f2022-hongseong", title:"2022. 충남 홍성"},
    {id:"f2023-suwon",     title:"2023. 경기 수원-화성, 충남 아산 일대"},
    {id:"f2023-chungcheong",title:"2023. 충남-충북 일대"},
    {id:"f2023-jirisan",   title:"2023. 지리산문화권"},
    {id:"f2023-yeosu",     title:"2023. 여수답사"},
    {id:"f2024-busan",     title:"2024. 부산-통영"},
    {id:"f2024-amtaedo",   title:"2024. 암태도-신안"},
    {id:"f2024-harbin",    title:"2024. 하얼빈 및 주변지역"},
    {id:"f2024-kansai",    title:"2024. 일본 교토-나라 및 오사카"},
    {id:"f2024-border",    title:"2024. 중국 조중접경지역 및 하얼빈"},
    {id:"f2025-okinawa",   title:"2025. 오끼나와"},
    {id:"f2026-yeoju",     title:"2026. 경기 여주"}
  ]}
];
