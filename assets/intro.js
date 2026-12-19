/* Home-page welcome animation (plays once per visit; skipped for reduced motion and deep links). */
(function(){
  var root = document.documentElement;
  if (!root.classList.contains("intro-on")) return;
  var lang = (root.lang || "en").slice(0,2);
  var T = {
    en:{k1:"Da Nang International Airport",h1:"Welcome to Da Nang",k2:"Along the Han River and My Khe Beach",h2:"Past the Dragon Bridge",k3:"Your private ride is waiting",h3:"Airport to beach hotel, door to door",a:"Airport",b:"Dragon Bridge",c:"My Khe Beach",skip:"Skip",label:"Welcome animation"},
    vi:{k1:"Sân bay quốc tế Đà Nẵng",h1:"Chào mừng đến Đà Nẵng",k2:"Dọc sông Hàn và biển Mỹ Khê",h2:"Qua cầu Rồng",k3:"Xe riêng đang chờ bạn",h3:"Từ sân bay đến khách sạn bên biển, tận cửa",a:"Sân bay",b:"Cầu Rồng",c:"Biển Mỹ Khê",skip:"Bỏ qua",label:"Hoạt ảnh chào mừng"},
    zh:{k1:"岘港国际机场",h1:"欢迎来到岘港",k2:"沿着韩江与美溪海滩",h2:"驶过龙桥",k3:"您的专车正在等候",h3:"机场到海滩酒店，门到门",a:"机场",b:"龙桥",c:"美溪海滩",skip:"跳过",label:"欢迎动画"},
    ru:{k1:"Международный аэропорт Дананга",h1:"Добро пожаловать в Дананг",k2:"Вдоль реки Хан и пляжа Микхе",h2:"Мимо Драконьего моста",k3:"Ваш личный автомобиль уже ждёт",h3:"От аэропорта до отеля на пляже, от двери до двери",a:"Аэропорт",b:"Драконий мост",c:"Пляж Микхе",skip:"Пропустить",label:"Приветственная анимация"},
    ko:{k1:"다낭 국제공항",h1:"다낭에 오신 것을 환영합니다",k2:"한강과 미케 비치를 따라",h2:"용다리를 지나",k3:"전용 차량이 기다리고 있습니다",h3:"공항에서 해변 호텔까지, 문 앞까지",a:"공항",b:"용다리",c:"미케 비치",skip:"건너뛰기",label:"환영 애니메이션"}
  };
  var L = T[lang] || T.en;
  var host = document.createElement("div");
  host.id = "intro"; host.setAttribute("role","dialog"); host.setAttribute("aria-label", L.label);
  host.innerHTML = `<svg class="scene" id="ix-sc" viewBox="110 130 980 545" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs>
  <linearGradient id="ix-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16295a"/><stop offset=".45" stop-color="#7a4a86"/><stop offset=".72" stop-color="#e48a5a"/><stop offset="1" stop-color="#f6c277"/></linearGradient>
  <linearGradient id="ix-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a46a"/><stop offset=".3" stop-color="#4b6f91"/><stop offset="1" stop-color="#173a55"/></linearGradient>
  <linearGradient id="ix-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a7a"/><stop offset="1" stop-color="#2b4a6b"/></linearGradient>
  <radialGradient id="ix-sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <radialGradient id="ix-lamp"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
  <linearGradient id="ix-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></linearGradient>
 
  <filter id="ix-b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.3"/></filter>
  <filter id="ix-b3" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="ix-b6" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
  <linearGradient id="ix-asph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#363d44"/><stop offset=".5" stop-color="#232a30"/><stop offset="1" stop-color="#14181c"/></linearGradient>
  <linearGradient id="ix-curb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8f94"/><stop offset="1" stop-color="#4c5258"/></linearGradient>
  <linearGradient id="ix-busBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".45" stop-color="#ece7d9"/><stop offset=".8" stop-color="#bfb9aa"/><stop offset="1" stop-color="#8f8a7d"/></linearGradient>
  <linearGradient id="ix-glassV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f93b0"/><stop offset=".5" stop-color="#27445f"/><stop offset="1" stop-color="#0f2133"/></linearGradient>
  <linearGradient id="ix-goldS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c27a"/><stop offset=".5" stop-color="#c9a15b"/><stop offset="1" stop-color="#8c6a2c"/></linearGradient>
  <radialGradient id="ix-rim" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e3e7ea"/><stop offset=".7" stop-color="#9aa2a8"/><stop offset="1" stop-color="#5c646a"/></radialGradient>
  <linearGradient id="ix-twrA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f2244"/><stop offset=".7" stop-color="#3a3f70"/><stop offset="1" stop-color="#5c4a78"/></linearGradient>
  <linearGradient id="ix-twrB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#262a4f"/><stop offset=".7" stop-color="#454a7c"/><stop offset="1" stop-color="#7a5a80"/></linearGradient>
  <linearGradient id="ix-twrC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1d3a"/><stop offset=".7" stop-color="#31366a"/><stop offset="1" stop-color="#52457a"/></linearGradient>
  <linearGradient id="ix-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e48a5a" stop-opacity="0"/><stop offset="1" stop-color="#f0a070" stop-opacity=".6"/></linearGradient>
  <linearGradient id="ix-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34345f"/><stop offset=".7" stop-color="#7a5a7e"/><stop offset="1" stop-color="#d98a65"/></linearGradient>
  <linearGradient id="ix-mtn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a82"/><stop offset="1" stop-color="#e49a70"/></linearGradient>
  <linearGradient id="ix-hotelW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc2aa"/><stop offset=".6" stop-color="#f1e7d2"/><stop offset="1" stop-color="#ffd7a6"/></linearGradient>
  <linearGradient id="ix-airW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc8b8"/><stop offset=".7" stop-color="#ece6d8"/><stop offset="1" stop-color="#ffe0b8"/></linearGradient>
  <linearGradient id="ix-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffefc2"/><stop offset="1" stop-color="#f0b25e"/></linearGradient>
  <linearGradient id="ix-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".0"/><stop offset=".5" stop-color="#ffe7a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>
  <radialGradient id="ix-vig" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <linearGradient id="ix-ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a" stop-opacity=".16"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>
 </defs>
 <rect x="-200" y="0" width="1700" height="675" fill="url(#ix-sky)"/>
 <g fill="#fff" opacity=".7"><circle cx="120" cy="150" r="1.5"/><circle cx="300" cy="190" r="1.2"/><circle cx="520" cy="150" r="1.4"/><circle cx="760" cy="180" r="1.2"/><circle cx="980" cy="145" r="1.5"/><circle cx="1070" cy="200" r="1.2"/></g>
 <g class="cloud" filter="url(#ix-b6)"><ellipse cx="260" cy="238" rx="120" ry="14" fill="#4a2f66" opacity=".55"/><ellipse cx="262" cy="230" rx="105" ry="10" fill="#ffb98a" opacity=".6"/><ellipse cx="900" cy="208" rx="150" ry="13" fill="#4a2f66" opacity=".5"/><ellipse cx="905" cy="200" rx="130" ry="9" fill="#ffc79a" opacity=".6"/><ellipse cx="620" cy="290" rx="170" ry="9" fill="#ffae80" opacity=".5"/></g>
 <g class="plane"><g fill="#f3efe6"><path d="M0 0h60l12 -6h8l-4 6 6 2-6 2h-76z"/><path d="M26 0l-18 -16h8l22 16z"/><path d="M26 4l-18 16h8l22 -16z"/></g><circle cx="42" cy="-1" r="1.6" fill="#c9a15b"/></g>

 <!-- FAR layer: Son Tra mountain, sea, sun, birds -->
 <g class="far">
  <g filter="url(#ix-b1)"><path d="M0 478 L220 420 L400 450 L600 400 L820 455 L1000 430 L1250 470 L1500 400 L1800 440 L2100 420 L2600 475Z" fill="url(#ix-mtn2)" opacity=".7"/>
  <path d="M0 490 L180 408 L330 446 L520 372 L700 452 L900 420 L1100 466 L1300 352 L1500 318 L1560 330 L1700 376 L1900 420 L2100 452 L2600 490Z" fill="url(#ix-mtn)"/>
  <path d="M1300 352 L1500 318 L1560 330 L1500 345 L1420 360Z" fill="#ffb877" opacity=".35"/></g>
  <g fill="url(#ix-ray)" filter="url(#ix-b6)" opacity=".7"><path d="M1560 445 L700 120 L700 260Z"/><path d="M1560 445 L1000 90 L1160 90Z" opacity=".7"/><path d="M1560 445 L2300 150 L2300 300Z"/></g>
  <rect x="1050" y="440" width="1700" height="240" fill="url(#ix-sea)"/>
  <circle cx="1560" cy="445" r="160" fill="url(#ix-sun)"/>
  <g filter="url(#ix-b3)" opacity=".9"><ellipse class="win" style="animation-delay:0.0s" cx="1560" cy="458" rx="26" ry="2.2" fill="#ffe9a8" opacity="0.75"/><ellipse class="win" style="animation-delay:0.25s" cx="1560" cy="467" rx="39" ry="2.2" fill="#ffe9a8" opacity="0.69"/><ellipse class="win" style="animation-delay:0.5s" cx="1560" cy="476" rx="52" ry="2.2" fill="#ffe9a8" opacity="0.63"/><ellipse class="win" style="animation-delay:0.75s" cx="1560" cy="485" rx="65" ry="2.2" fill="#ffe9a8" opacity="0.57"/><ellipse class="win" style="animation-delay:1.0s" cx="1560" cy="494" rx="78" ry="2.2" fill="#ffe9a8" opacity="0.51"/><ellipse class="win" style="animation-delay:1.25s" cx="1560" cy="503" rx="91" ry="2.2" fill="#ffe9a8" opacity="0.45"/><ellipse class="win" style="animation-delay:1.5s" cx="1560" cy="512" rx="104" ry="2.2" fill="#ffe9a8" opacity="0.39"/><ellipse class="win" style="animation-delay:1.75s" cx="1560" cy="521" rx="117" ry="2.2" fill="#ffe9a8" opacity="0.33"/><ellipse class="win" style="animation-delay:2.0s" cx="1560" cy="530" rx="130" ry="2.2" fill="#ffe9a8" opacity="0.27"/></g>
  <g stroke="#ffe9a8" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"><g class="wave"><path d="M1500 470h24M1580 478h30M1530 490h40M1620 500h50M1480 512h60M1590 524h70"/></g></g>
  <g stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none" stroke-linecap="round"><g class="wave"><path d="M1130 480h80M1300 495h110M1480 478h70M1650 500h120M1840 484h90M2010 498h130M2200 480h80M1230 525h100M1760 530h110M2100 540h120"/></g></g>
  <g fill="none" stroke="#2a2340" stroke-width="2" stroke-linecap="round">
   <path class="bird" d="M700 280q6-8 12 0q6-8 12 0"/><path class="bird" d="M740 300q5-7 10 0q5-7 10 0"/><path class="bird" d="M1400 260q6-8 12 0q6-8 12 0"/><path class="bird" d="M1440 285q5-7 10 0q5-7 10 0"/><path class="bird" d="M1800 270q6-8 12 0q6-8 12 0"/>
  </g>
 </g>

 <!-- MID layer: city skyline, Han River with the Dragon Bridge -->
 <g class="mid" id="ix-mid"></g>

 <!-- NEAR layer: airport, road, lamps, beach, hotel -->
 <g class="near" id="ix-near">
  <rect x="-300" y="530" width="4000" height="12" fill="url(#ix-curb)"/><rect x="-300" y="530" width="4000" height="2" fill="#b8bdc2" opacity=".5"/><rect x="-300" y="542" width="4000" height="62" fill="url(#ix-asph)"/><rect x="-300" y="598" width="4000" height="2" fill="#e6cf9c" opacity=".5"/>
  <path d="M-300 572h4000" stroke="#f1e4bd" stroke-width="3" stroke-dasharray="36 30" opacity=".85"/>
  <rect x="-300" y="604" width="2350" height="71" fill="#2d3a2c"/>
  <path d="M2050 604 Q2300 600 2700 606 T3700 604 V675 H2050Z" fill="#e8cf9c"/><path d="M2050 604 Q2300 600 2700 606 T3700 604 V622 Q2700 626 2050 620Z" fill="#b99a66" opacity=".45"/>

  <!-- airport -->
  <g>
   <rect x="30" y="400" width="470" height="130" fill="url(#ix-airW)"/><rect x="30" y="392" width="470" height="14" fill="url(#ix-goldS)"/><rect x="30" y="406" width="470" height="6" fill="#000" opacity=".18"/>
   <g fill="#2a3b4a" opacity=".85"><rect x="60" y="425" width="90" height="70"/><rect x="170" y="425" width="90" height="70"/><rect x="280" y="425" width="90" height="70"/></g>
   <rect x="392" y="430" width="70" height="100" fill="#2a3b4a"/>
   <g fill="url(#ix-room)"><rect class="win" x="66" y="431" width="78" height="58"/><rect class="win" x="176" y="431" width="78" height="58"/><rect class="win" x="286" y="431" width="78" height="58"/></g><g stroke="#2a3b4a" stroke-width="2"><path d="M105 431v58M215 431v58M325 431v58"/></g><g fill="#fff" opacity=".22"><path d="M72 489 L96 431 H108 L84 489Z"/><path d="M182 489 L206 431 H218 L194 489Z"/><path d="M292 489 L316 431 H328 L304 489Z"/></g><rect x="30" y="522" width="470" height="8" fill="#000" opacity=".2"/><ellipse cx="260" cy="538" rx="260" ry="6" fill="url(#ix-lamp)"/>
   <rect x="95" y="345" width="310" height="40" rx="3" fill="#0c1a21"/>
   <text x="250" y="372" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="21" font-weight="600" fill="#f3efe6" letter-spacing="2">DA NANG AIRPORT · DAD</text>
   <rect x="368" y="360" width="8" height="40" fill="#555"/><rect x="130" y="385" width="8" height="10" fill="#555"/>
  </g>

  <g id="ix-decor"></g>

  <!-- hotel -->
  <g>
   <rect x="2900" y="290" width="240" height="250" fill="url(#ix-hotelW)"/><rect x="3110" y="290" width="30" height="250" fill="#ffb877" opacity=".25"/><rect x="2888" y="278" width="264" height="16" fill="url(#ix-goldS)"/><rect x="2888" y="294" width="264" height="5" fill="#000" opacity=".2"/>
   <g id="ix-hw" fill="#ffe7a8"></g>
   <rect x="2994" y="450" width="60" height="90" fill="#2a3b4a"/><rect x="2998" y="454" width="52" height="82" fill="url(#ix-room)"/><path d="M3024 454v82" stroke="#2a3b4a" stroke-width="2"/><ellipse cx="3024" cy="540" rx="70" ry="7" fill="#ffe7a8" opacity=".55"/><g fill="#1f5a3a"><ellipse cx="2975" cy="530" rx="9" ry="13"/><ellipse cx="3074" cy="530" rx="9" ry="13"/></g><rect x="2968" y="535" width="14" height="8" fill="#7a4a24"/><rect x="3067" y="535" width="14" height="8" fill="#7a4a24"/>
   <path d="M2970 450h108l-10 -14h-88z" fill="#c9a15b"/>
   <rect x="2955" y="244" width="170" height="30" rx="3" fill="#0c1a21"/>
   <text x="3040" y="266" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="21" font-weight="600" fill="#f3efe6" letter-spacing="4">BEACH HOTEL</text>
   <ellipse cx="3024" cy="545" rx="90" ry="10" fill="url(#ix-lamp)"/>
  </g>

  <!-- passengers at airport -->
  <g transform="translate(400 536)">
   <g class="pax p-up" style="animation-delay:1.4s"><g class="step"><circle cx="0" cy="-34" r="6" fill="#f2c9a0"/><rect x="-6" y="-28" width="12" height="20" rx="4" fill="#c9a15b"/><rect x="-5" y="-8" width="4" height="9" fill="#222"/><rect x="1" y="-8" width="4" height="9" fill="#222"/><rect x="8" y="-12" width="12" height="13" rx="2" fill="#7a4a86"/></g></g>
   <g class="pax p-up" style="animation-delay:1.65s"><g class="step"><circle cx="0" cy="-32" r="6" fill="#e0b088"/><rect x="-6" y="-26" width="12" height="19" rx="4" fill="#4b8fa6"/><rect x="-5" y="-7" width="4" height="8" fill="#222"/><rect x="1" y="-7" width="4" height="8" fill="#222"/><rect x="8" y="-14" width="11" height="14" rx="2" fill="#b24a3a"/></g></g>
   <g class="pax p-up" style="animation-delay:1.9s"><g class="step"><circle cx="0" cy="-26" r="5" fill="#f2c9a0"/><rect x="-5" y="-21" width="10" height="15" rx="3" fill="#e6cf9c"/><rect x="-4" y="-6" width="3" height="7" fill="#222"/><rect x="1" y="-6" width="3" height="7" fill="#222"/></g></g>
  </g>
  <!-- passengers at hotel -->
  <g transform="translate(2920 540)">
   <g class="pax p-down" style="animation-delay:9.2s"><g class="step"><circle cx="0" cy="-34" r="6" fill="#f2c9a0"/><rect x="-6" y="-28" width="12" height="20" rx="4" fill="#c9a15b"/><rect x="-5" y="-8" width="4" height="9" fill="#222"/><rect x="1" y="-8" width="4" height="9" fill="#222"/><rect x="8" y="-12" width="12" height="13" rx="2" fill="#7a4a86"/></g></g>
   <g class="pax p-down" style="animation-delay:9.4s"><g class="step"><circle cx="0" cy="-32" r="6" fill="#e0b088"/><rect x="-6" y="-26" width="12" height="19" rx="4" fill="#4b8fa6"/><rect x="-5" y="-7" width="4" height="8" fill="#222"/><rect x="1" y="-7" width="4" height="8" fill="#222"/><rect x="8" y="-14" width="11" height="14" rx="2" fill="#b24a3a"/></g></g>
   <g class="pax p-down" style="animation-delay:9.6s"><g class="step"><circle cx="0" cy="-26" r="5" fill="#f2c9a0"/><rect x="-5" y="-21" width="10" height="15" rx="3" fill="#e6cf9c"/><rect x="-4" y="-6" width="3" height="7" fill="#222"/><rect x="1" y="-6" width="3" height="7" fill="#222"/></g></g>
  </g>

  <!-- BUS -->
  <g class="bus"><g transform="translate(380 0)"><g class="bus-in"><g class="bounce">
   <ellipse cx="92" cy="599" rx="118" ry="8" fill="#000" opacity=".55" filter="url(#ix-b3)"/>
   <g class="lights"><path d="M184 572 L380 548 L380 612 L184 586Z" fill="url(#ix-beam)"/><ellipse cx="300" cy="590" rx="130" ry="9" fill="url(#ix-lamp)"/></g>
   <path d="M0 590 V538 Q0 518 18 518 H150 Q172 518 182 538 L187 560 V590Z" fill="url(#ix-busBody)"/>
   <path d="M6 519.5 H148" stroke="#fff" stroke-width="2" opacity=".85" stroke-linecap="round"/>
   <rect x="58" y="511" width="44" height="8" rx="3" fill="#d4cebe"/><rect x="58" y="511" width="44" height="2" rx="1" fill="#fff" opacity=".7"/>
   <rect x="0" y="562" width="187" height="12" fill="url(#ix-goldS)"/>
   <text x="64" y="571.5" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="9.5" font-weight="600" fill="#0c1a21" letter-spacing="1.2">SƠN TRÀ TOURIST</text>
   <g fill="url(#ix-glassV)"><rect x="12" y="526" width="30" height="26" rx="4"/><rect x="48" y="526" width="30" height="26" rx="4"/><rect x="84" y="526" width="30" height="26" rx="4"/><path d="M148 526h20q9 0 12 12l5 14h-37z"/></g>
   <g fill="#fff" opacity=".2"><path d="M14 552 L30 526 H38 L22 552Z"/><path d="M50 552 L66 526 H74 L58 552Z"/><path d="M86 552 L102 526 H110 L94 552Z"/><path d="M150 552 L162 526 H168 L156 552Z"/></g>
   <g fill="#ffd9a0" opacity=".25"><rect x="12" y="526" width="30" height="5" rx="2"/><rect x="48" y="526" width="30" height="5" rx="2"/><rect x="84" y="526" width="30" height="5" rx="2"/></g>
   <rect class="door" x="120" y="524" width="22" height="50" rx="3" fill="url(#ix-glassV)" stroke="#8f8a7d" stroke-width="1.2"/><rect x="137" y="548" width="3" height="8" rx="1" fill="#555"/>
   <path d="M0 574 H187 V590 H0Z" fill="#000" opacity=".14"/>
   <path d="M165 578 H190 V591 H160Z" fill="#23272b"/><rect x="176" y="566" width="9" height="11" rx="1.5" fill="#23272b"/><path d="M177 569h7M177 572h7" stroke="#6b737a" stroke-width="1"/>
   <ellipse cx="182" cy="567" rx="5.5" ry="3.6" fill="#fffbe0"/><circle class="lights" cx="183" cy="567" r="15" fill="url(#ix-lamp)"/>
   <rect x="-1" y="564" width="3.5" height="11" rx="1" fill="#d63a2a"/><circle class="lights" cx="0" cy="570" r="5" fill="#ff4a3a" opacity=".22"/>
   <rect x="170" y="545" width="7" height="9" rx="2" fill="#23272b"/><rect x="171" y="546" width="2" height="7" fill="#fff" opacity=".4"/>
   <rect x="168" y="582" width="16" height="6" rx="1" fill="#f2f2ee"/><text x="176" y="587.2" text-anchor="middle" font-size="4.2" font-family="Be Vietnam Pro,sans-serif" fill="#222" font-weight="600">43A-84535</text>
   <path d="M22 590 A18 18 0 0 1 58 590Z" fill="#101316"/><path d="M122 590 A18 18 0 0 1 158 590Z" fill="#101316"/>
   <g><circle cx="40" cy="591" r="15" fill="#14181b"/><circle cx="40" cy="591" r="12.5" fill="none" stroke="#2c3236" stroke-width="2"/>
    <g class="wheel"><circle cx="40" cy="591" r="9" fill="url(#ix-rim)"/><g stroke="#4b535a" stroke-width="1.6"><path d="M40 582v18M31 591h18M33.6 584.6l12.8 12.8M46.4 584.6l-12.8 12.8"/></g></g><circle cx="40" cy="591" r="2.6" fill="#2b3035"/></g>
   <g><circle cx="140" cy="591" r="15" fill="#14181b"/><circle cx="140" cy="591" r="12.5" fill="none" stroke="#2c3236" stroke-width="2"/>
    <g class="wheel"><circle cx="140" cy="591" r="9" fill="url(#ix-rim)"/><g stroke="#4b535a" stroke-width="1.6"><path d="M140 582v18M131 591h18M133.6 584.6l12.8 12.8M146.4 584.6l-12.8 12.8"/></g></g><circle cx="140" cy="591" r="2.6" fill="#2b3035"/></g>
  
 </g>
</svg>
<div class="vig"></div><div class="grade"></div><div class="grain"></div>
<div class="i-brand">Sơn Trà Tourist</div>
<button class="i-skip" type="button">${L.skip}</button>
<div class="cap c1"><div class="k">${L.k1}</div><h1>${L.h1}</h1></div>
<div class="cap c2"><div class="k">${L.k2}</div><h1>${L.h2}</h1></div>
<div class="cap c3"><div class="k">${L.k3}</div><h1>${L.h3}</h1></div>
<div class="trip"><i></i><span>${L.a}</span><span>${L.b}</span><span>${L.c}</span></div>
<div class="bar"></div>`;
  // the headings above are decorative here; keep the page's own h1 as the only h1
  host.querySelectorAll("h1").forEach(function(h){ var d = document.createElement("div"); d.className = "h"; d.innerHTML = h.innerHTML; h.replaceWith(d); });
  document.body.appendChild(host);
  var inert = [].slice.call(document.querySelectorAll("body > header, body > main, body > footer, body > nav, body > .skip"));
  inert.forEach(function(e){ e.inert = true; });
  var done = false;
  function finish(){
    if (done) return; done = true;
    inert.forEach(function(e){ e.inert = false; });
    root.classList.remove("intro-on","intro-ready");
    host.remove();
    window.scrollTo(0,0);
  }
  host.querySelector(".i-skip").addEventListener("click", finish);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") finish(); });
  host.addEventListener("animationend", function(e){ if (e.target === host) finish(); });
  setTimeout(finish, 12500);
  try { sessionStorage.setItem("introSeen","1"); } catch(e){}

const NS="http://www.w3.org/2000/svg";
const add=(id,html)=>{document.getElementById(id).insertAdjacentHTML("beforeend",html)};
// hotel windows
let hw="";for(let r=0;r<4;r++)for(let c=0;c<4;c++){if(r==3&&(c==1||c==2))continue;const x=2920+c*50,y=316+r*56,lit=((r*5+c*3)%7)!=2;
 hw+=`<rect x="${x}" y="${y}" width="30" height="34" fill="${lit?'url(#ix-room)':'#2a3b4a'}" class="${lit?'win':''}" style="animation-delay:${(r+c)*.3}s"/>`;
 if(lit&&(r+c)%2==0)hw+=`<rect x="${x}" y="${y}" width="9" height="34" fill="#b0603a" opacity=".5"/>`;
 hw+=`<rect x="${x-4}" y="${y+34}" width="38" height="5" fill="#d8ccb4"/><path d="M${x-4} ${y+34}v-12M${x+34} ${y+34}v-12M${x-4} ${y+28}h38" stroke="#7a6a52" stroke-width="1.2" fill="none"/><path d="M${x+3} ${y+34} L${x+11} ${y} H${x+16} L${x+8} ${y+34}Z" fill="#fff" opacity=".18"/>`}
document.getElementById("ix-hw").innerHTML=hw;

// MID: skyline, river, Dragon Bridge, towers
let m=`<rect x="540" y="506" width="480" height="30" fill="#25284a"/><rect x="1960" y="506" width="500" height="30" fill="#25284a"/>`;
const towers=[[560,50,150],[620,40,110],[670,60,190],[740,44,130],[790,56,230],[860,40,120],[910,60,160],[2000,50,140],[2060,40,100],[2110,64,210],[2190,44,130],[2240,56,170],[2310,40,110],[2360,60,150]];
towers.forEach(([x,w,h],i)=>{
  m+=`<rect x="${x}" y="${506-h}" width="${w}" height="${h}" fill="url(#ix-twr${'ABC'[i%3]})"/><rect x="${x+w-2}" y="${506-h}" width="2" height="${h}" fill="#ffb877" opacity=".6"/><rect x="${x}" y="${506-h}" width="${w}" height="2" fill="#ffb877" opacity=".35"/>`;
  if(h>150)m+=`<rect x="${x+w/2-1}" y="${506-h-14}" width="2" height="14" fill="#4a4d78"/><circle class="win" cx="${x+w/2}" cy="${506-h-15}" r="2" fill="#ff5a4a"/>`;
  const cols=['#ffd98a','#fff2c4','#ffc36b','#9ec9e8'];
  for(let yy=506-h+12;yy<496;yy+=16)for(let xx=x+7;xx<x+w-8;xx+=13)if(((xx*7+yy*3)|0)%5<3)m+=`<rect class="win" style="animation-delay:${((xx+yy)%7)*.3}s" x="${xx}" y="${yy}" width="5" height="7" fill="${cols[((xx*3+yy)|0)%4]}"/>`;
});
m+=`<rect x="540" y="400" width="480" height="106" fill="url(#ix-haze)"/><rect x="1960" y="400" width="500" height="106" fill="url(#ix-haze)"/>`;
// tall landmark tower
m+=`<path d="M1000 506V300l16-40 16 40V506z" fill="#3a3d68"/><path d="M1032 506V300l-16-40V506z" fill="#ffb877" opacity=".3"/><rect x="1006" y="330" width="20" height="3" fill="#ffd98a"/>`;
// river
m+=`<rect x="1040" y="500" width="940" height="36" fill="url(#ix-river)"/><g filter="url(#ix-b3)">`+Array.from({length:14},(_,i)=>`<ellipse class="win" style="animation-delay:${i*.2}s" cx="${1120+i*62}" cy="${514+(i%3)*6}" rx="${14+(i%4)*6}" ry="1.8" fill="#ffd27a" opacity=".5"/>`).join('')+`</g>`;
m+=`<g stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"><g class="wave"><path d="M1100 515h60M1260 522h80M1420 514h50M1600 523h90M1780 516h70M1900 524h60"/></g></g>`;
// Dragon Bridge: deck, piers, golden dragon body
m+=`<rect x="1060" y="470" width="900" height="10" fill="#3b3f66"/>`;
for(let x=1100;x<1960;x+=90)m+=`<rect x="${x}" y="480" width="8" height="22" fill="#2d3057"/>`;
let d="M1080 470";
for(let i=0;i<8;i++){const x0=1080+i*110;d+=` q55 -${i%2?62:78} 110 0`}
m+=`<path class="dragon" d="${d}" fill="none" stroke="#f2b705" stroke-width="9" stroke-linecap="round"/>`;
m+=`<path d="${d}" fill="none" stroke="#fff2b0" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
// dragon head (right end faces the traveller) and tail
m+=`<g class="dragon"><path d="M1960 470 q10 -34 -8 -54 q22 4 34 -8 q-2 16 6 24 q-18 8 -14 38z" fill="#f2b705"/><circle cx="1972" cy="418" r="2.5" fill="#7a2a1a"/><path d="M1986 408l22 -6-8 12z" fill="#e48a2a"/></g>`;
m+=`<path d="M1080 470 q-18 -14 -30 -34 q8 20 14 34z" fill="#f2b705"/>`;
// bridge lights
for(let x=1100;x<1960;x+=60)m+=`<circle class="win" style="animation-delay:${(x%5)*.2}s" cx="${x}" cy="468" r="2.5" fill="#fff2b0"/>`;
add("ix-mid",m);

// NEAR decor: street lamps, palms, umbrellas, boats, scooters
let n="";
for(let x=620;x<3300;x+=300){n+=`<ellipse cx="${x+18}" cy="578" rx="4" ry="24" fill="#ffe7a8" opacity=".28" filter="url(#ix-b3)"/><g><rect x="${x}" y="466" width="4" height="68" fill="#2a3138"/><rect x="${x+2}" y="466" width="2" height="68" fill="#6b737a" opacity=".6"/><path d="M${x+2} 468h16" stroke="#2a3138" stroke-width="4"/><circle class="glow" cx="${x+18}" cy="474" r="30" fill="url(#ix-lamp)"/><circle cx="${x+18}" cy="470" r="4" fill="#ffe7a8"/></g>`}
// palms along beach
const palm=(x,h)=>`<path d="M${x} 548 Q${x-6} ${548-h*.55} ${x+4} ${548-h}" stroke="#3b2a1d" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#1f5a3a" transform="translate(${x+4} ${548-h})"><path d="M0 0Q-40 -10 -62 18Q-30 -4 0 0ZM0 0Q40 -12 64 14Q32 -4 0 0ZM0 0Q-14 -34 -42 -42Q-18 -22 0 0ZM0 0Q14 -34 44 -40Q18 -22 0 0Z"/></g>`;
[[2180,110],[2380,130],[2560,105],[2740,125],[3260,120]].forEach(([x,h])=>n+=palm(x,h));
// beach umbrellas and sunbeds
[[2260,0],[2330,1],[2470,2],[2640,0],[2810,1]].forEach(([x,c])=>{const col=['#c0392b','#2a7fb0','#e6a817'][c];n+=`<rect x="${x}" y="612" width="3" height="36" fill="#5a4a3a"/><path d="M${x-26} 614 Q${x+1} 588 ${x+28} 614Z" fill="${col}"/><path d="M${x-26} 614 Q${x-13} 604 ${x+1} 614 Q${x+14} 604 ${x+28} 614" fill="#fff" opacity=".35"/><rect x="${x-16}" y="640" width="32" height="6" rx="3" fill="#fff" opacity=".85"/>`});
// basket boats
[[2210,648],[2560,652]].forEach(([x,y],i)=>n+=`<g class="boat" style="animation-delay:${i}s"><ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#7a4a24"/><ellipse cx="${x}" cy="${y-3}" rx="20" ry="5" fill="#a86a32"/></g>`);
// oncoming scooters (moving left) in the far lane
const moto=(x,delay,col)=>`<g class="moto" style="animation-delay:${delay}s"><g transform="translate(${x} 566) scale(1.3)"><circle cx="-12" cy="14" r="7" fill="#161b1f"/><circle cx="12" cy="14" r="7" fill="#161b1f"/><path d="M-12 14 L-4 0 H8 L12 14" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-8" y="-6" width="14" height="8" rx="2" fill="${col}"/><circle cx="-1" cy="-16" r="5" fill="#e0b088"/><rect x="-5" y="-11" width="9" height="12" rx="3" fill="#2a3b4a"/><rect x="-16" y="4" width="5" height="3" fill="#ffe7a8"/><ellipse cx="-34" cy="14" rx="26" ry="5" fill="url(#ix-lamp)"/></g></g>`;
n+=moto(1700,3.1,"#b24a3a")+moto(2400,3.7,"#4b8fa6")+moto(3000,4.6,"#c9a15b")+moto(2100,5.3,"#7a4a86");
add("ix-decor",n);

  root.classList.add("intro-ready");
  host.querySelector(".i-skip").focus({preventScroll:true});
})();
