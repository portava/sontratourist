/* Trip assistant: a chat panel that answers from the site's own data (prices, tours, transfers),
   looks up a trip by its booking reference, and hands over to the host on WhatsApp.
   No AI service and no key: every answer comes from data already on this site.
   Trip status comes from assets/trips.json, which the host edits. */
(function(){
  if (!window.SITE) return;
  const cfg = window.BOOKING_CONFIG || {};
  const HOST = (cfg.hostWhatsApp || "84931056777").replace(/\D/g, "");
  const BASE = (window.SITE.base || "/sontratourist/");
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const L = () => (typeof current === "string" && current) || window.SITE.lang || "en";
  const vn = n => (typeof vnd === "function" ? vnd(n) : n.toLocaleString("en-US") + "₫");
  const wa = text => `https://wa.me/${HOST}?text=${encodeURIComponent(text)}`;
  const REF = /ST-\d{6}-[A-Z0-9]{4}/i;

  const S = {
    en:{ open:"Trip assistant", title:"Trip assistant", sub:"Prices, trip status, pickups", ph:"Ask a question or type your booking reference", send:"Send", close:"Close",
      hi:"Hello! I can check your trip, tell you prices, and help with pickups. Your booking reference looks like ST-261224-AB12.",
      chips:["Check my trip","Airport transfer price","Tour prices","Change or cancel","Talk to a person"],
      human:"Message us on WhatsApp", book:"Book online", rates:"Car price list", tours:"See tours",
      notfound:"I could not find that reference. Please check it. It looks like ST-261224-AB12 and is on your confirmation. If it is right, the host may not have added it yet.",
      askref:"Please type your booking reference (it looks like ST-261224-AB12).",
      mytrips:"Trips saved on this device:", none:"I do not see a trip saved on this device. Type your booking reference to look it up.",
      st:{pending:"Received, waiting for the host to confirm",confirmed:"Confirmed",driver:"Driver assigned",ontheway:"Driver is on the way",pickedup:"Guest picked up",done:"Trip completed",cancelled:"Cancelled"},
      f:{pickup:"Pickup",driver:"Driver",phone:"Driver phone",vehicle:"Vehicle",note:"Note",date:"Date",time:"Time"},
      saved:"Your request is saved. The host has not confirmed it yet. You will get the confirmation by email or WhatsApp. Reference",
      confirmBtn:"I confirm, I will be there", changeBtn:"Ask to change this trip", statusBtn:"Ask host for an update",
      pickup:"For a pickup, share your flight number and hotel when you book. The host confirms the exact time, and the driver's name and phone appear here under your reference once assigned.",
      change:"Changes and cancellations are handled by the host. Message us with your booking reference and what you need.",
      pay:"The fare shown is an estimate. The host confirms the final fare and how to pay when your trip is confirmed. For details, message us.",
      contact:"You can reach the host on WhatsApp, Zalo, Kakao, LINE or WeChat at +84 931 056 777, or by email at sontratourist.dn@gmail.com.",
      price:"Adult / child price per person", from:"Private car, per vehicle (4 / 7 / 16 seats)", quote:"This one is priced by quote.", min:"Minimum 4 adults.",
      adult:"adult", child:"child", generic:"I am not sure about that one. I can help with prices, tours, transfers and checking a trip. For anything else, the host will answer on WhatsApp.",
      thanks:"You are welcome! Safe travels." },
    vi:{ open:"Trợ lý chuyến đi", title:"Trợ lý chuyến đi", sub:"Giá, trạng thái chuyến, đón khách", ph:"Hỏi hoặc nhập mã đặt chỗ của bạn", send:"Gửi", close:"Đóng",
      hi:"Xin chào! Tôi có thể kiểm tra chuyến đi, báo giá và hỗ trợ đón khách. Mã đặt chỗ có dạng ST-261224-AB12.",
      chips:["Kiểm tra chuyến của tôi","Giá xe đón sân bay","Giá tour","Đổi hoặc hủy","Nói chuyện với nhân viên"],
      human:"Nhắn WhatsApp cho chúng tôi", book:"Đặt online", rates:"Bảng giá xe", tours:"Xem tour",
      notfound:"Tôi không tìm thấy mã này. Vui lòng kiểm tra lại. Mã có dạng ST-261224-AB12 và có trong xác nhận của bạn. Nếu đúng, có thể chủ xe chưa cập nhật.",
      askref:"Vui lòng nhập mã đặt chỗ (dạng ST-261224-AB12).",
      mytrips:"Chuyến đã lưu trên thiết bị này:", none:"Tôi không thấy chuyến nào lưu trên thiết bị này. Hãy nhập mã đặt chỗ để tra cứu.",
      st:{pending:"Đã nhận, chờ chủ xe xác nhận",confirmed:"Đã xác nhận",driver:"Đã phân công tài xế",ontheway:"Tài xế đang đến",pickedup:"Đã đón khách",done:"Chuyến đi hoàn tất",cancelled:"Đã hủy"},
      f:{pickup:"Điểm đón",driver:"Tài xế",phone:"SĐT tài xế",vehicle:"Xe",note:"Ghi chú",date:"Ngày",time:"Giờ"},
      saved:"Yêu cầu của bạn đã được lưu. Chủ xe chưa xác nhận. Bạn sẽ nhận xác nhận qua email hoặc WhatsApp. Mã",
      confirmBtn:"Tôi xác nhận, tôi sẽ có mặt", changeBtn:"Yêu cầu đổi chuyến này", statusBtn:"Hỏi chủ xe cập nhật",
      pickup:"Để được đón, hãy cho biết số hiệu chuyến bay và khách sạn khi đặt. Chủ xe xác nhận giờ chính xác, tên và số điện thoại tài xế sẽ hiện ở đây theo mã của bạn khi đã phân công.",
      change:"Việc đổi hoặc hủy do chủ xe xử lý. Hãy nhắn kèm mã đặt chỗ và yêu cầu của bạn.",
      pay:"Giá hiển thị là giá tham khảo. Chủ xe sẽ xác nhận giá cuối và cách thanh toán khi xác nhận chuyến. Vui lòng nhắn để biết thêm.",
      contact:"Liên hệ qua WhatsApp, Zalo, Kakao, LINE hoặc WeChat số +84 931 056 777, hoặc email sontratourist.dn@gmail.com.",
      price:"Giá mỗi người lớn / trẻ em", from:"Xe riêng, giá mỗi xe (4 / 7 / 16 chỗ)", quote:"Tour này báo giá riêng.", min:"Tối thiểu 4 người lớn.",
      adult:"người lớn", child:"trẻ em", generic:"Tôi chưa chắc về câu này. Tôi hỗ trợ về giá, tour, xe đưa đón và kiểm tra chuyến. Các việc khác chủ xe sẽ trả lời qua WhatsApp.",
      thanks:"Không có chi! Chúc bạn thượng lộ bình an." },
    zh:{ open:"行程助手", title:"行程助手", sub:"价格、行程状态、接送", ph:"提问，或输入您的预订编号", send:"发送", close:"关闭",
      hi:"您好！我可以查询行程、告知价格并协助接送。预订编号格式如 ST-261224-AB12。",
      chips:["查询我的行程","机场接送价格","旅游价格","更改或取消","联系真人"],
      human:"通过 WhatsApp 联系我们", book:"在线预订", rates:"包车价目表", tours:"查看行程",
      notfound:"未找到该编号，请核对。编号格式如 ST-261224-AB12，可在确认信息中找到。若无误，可能店家尚未录入。",
      askref:"请输入预订编号（格式如 ST-261224-AB12）。",
      mytrips:"此设备上保存的行程：", none:"此设备上没有保存的行程。请输入预订编号查询。",
      st:{pending:"已收到，等待店家确认",confirmed:"已确认",driver:"已安排司机",ontheway:"司机正在前往",pickedup:"已接到客人",done:"行程已完成",cancelled:"已取消"},
      f:{pickup:"上车地点",driver:"司机",phone:"司机电话",vehicle:"车辆",note:"备注",date:"日期",time:"时间"},
      saved:"您的申请已保存，店家尚未确认。确认信息将通过邮件或 WhatsApp 发送。编号",
      confirmBtn:"我确认，我会准时到", changeBtn:"申请更改此行程", statusBtn:"向店家询问进度",
      pickup:"接送请在预订时提供航班号和酒店。店家会确认具体时间，司机分配后其姓名和电话会显示在此处。",
      change:"更改和取消由店家处理。请发送您的预订编号和需求。",
      pay:"所示价格为预估价。行程确认时店家会确认最终价格和付款方式。详情请联系我们。",
      contact:"可通过 WhatsApp、Zalo、Kakao、LINE 或微信联系 +84 931 056 777，或发邮件至 sontratourist.dn@gmail.com。",
      price:"每位成人 / 儿童价格", from:"私人包车，每车价格（4 / 7 / 16 座）", quote:"此行程需报价。", min:"至少 4 位成人。",
      adult:"成人", child:"儿童", generic:"这个我不太确定。我可以协助价格、行程、接送和查询行程。其他问题店家会在 WhatsApp 回复。",
      thanks:"不客气！祝旅途愉快。" },
    ru:{ open:"Помощник по поездке", title:"Помощник по поездке", sub:"Цены, статус поездки, встреча", ph:"Задайте вопрос или введите номер брони", send:"Отправить", close:"Закрыть",
      hi:"Здравствуйте! Я проверю вашу поездку, подскажу цены и помогу со встречей. Номер брони выглядит так: ST-261224-AB12.",
      chips:["Проверить поездку","Цена трансфера из аэропорта","Цены на туры","Изменить или отменить","Связаться с человеком"],
      human:"Написать в WhatsApp", book:"Забронировать", rates:"Прайс на авто", tours:"Смотреть туры",
      notfound:"Не нашёл такой номер. Проверьте его: он выглядит как ST-261224-AB12 и указан в подтверждении. Если всё верно, хозяин мог ещё не внести его.",
      askref:"Введите номер брони (вида ST-261224-AB12).",
      mytrips:"Поездки, сохранённые на этом устройстве:", none:"На этом устройстве нет сохранённых поездок. Введите номер брони для поиска.",
      st:{pending:"Получено, ждём подтверждения",confirmed:"Подтверждено",driver:"Водитель назначен",ontheway:"Водитель в пути",pickedup:"Гость встречен",done:"Поездка завершена",cancelled:"Отменено"},
      f:{pickup:"Встреча",driver:"Водитель",phone:"Телефон водителя",vehicle:"Автомобиль",note:"Примечание",date:"Дата",time:"Время"},
      saved:"Заявка сохранена, но ещё не подтверждена хозяином. Подтверждение придёт по почте или в WhatsApp. Номер",
      confirmBtn:"Подтверждаю, буду на месте", changeBtn:"Попросить изменить поездку", statusBtn:"Узнать статус у хозяина",
      pickup:"Для встречи при бронировании укажите номер рейса и отель. Точное время подтвердит хозяин, а имя и телефон водителя появятся здесь по вашему номеру после назначения.",
      change:"Изменения и отмены обрабатывает хозяин. Напишите номер брони и что нужно.",
      pay:"Указанная цена ориентировочная. Итоговую цену и способ оплаты хозяин подтвердит при подтверждении поездки. Подробности — в сообщении.",
      contact:"Связь через WhatsApp, Zalo, Kakao, LINE или WeChat: +84 931 056 777, почта sontratourist.dn@gmail.com.",
      price:"Цена за взрослого / ребёнка", from:"Авто с водителем, цена за машину (4 / 7 / 16 мест)", quote:"Цена по запросу.", min:"Минимум 4 взрослых.",
      adult:"взрослый", child:"ребёнок", generic:"Не уверен в ответе. Я помогаю с ценами, турами, трансферами и проверкой поездки. По остальному ответит хозяин в WhatsApp.",
      thanks:"Пожалуйста! Хорошей поездки." },
    ko:{ open:"여행 도우미", title:"여행 도우미", sub:"요금, 여행 상태, 픽업", ph:"질문하거나 예약번호를 입력하세요", send:"보내기", close:"닫기",
      hi:"안녕하세요! 여행 확인, 요금 안내, 픽업을 도와드립니다. 예약번호는 ST-261224-AB12 형식입니다.",
      chips:["내 여행 확인","공항 픽업 요금","투어 요금","변경 또는 취소","담당자와 연결"],
      human:"WhatsApp으로 문의", book:"온라인 예약", rates:"차량 요금표", tours:"투어 보기",
      notfound:"예약번호를 찾지 못했습니다. 확인해 주세요. 확인서에 있는 ST-261224-AB12 형식입니다. 맞다면 아직 등록되지 않았을 수 있습니다.",
      askref:"예약번호(ST-261224-AB12 형식)를 입력해 주세요.",
      mytrips:"이 기기에 저장된 여행:", none:"이 기기에 저장된 여행이 없습니다. 예약번호를 입력해 조회하세요.",
      st:{pending:"접수됨, 호스트 확인 대기",confirmed:"확정됨",driver:"기사 배정됨",ontheway:"기사 이동 중",pickedup:"픽업 완료",done:"여행 완료",cancelled:"취소됨"},
      f:{pickup:"픽업",driver:"기사",phone:"기사 전화",vehicle:"차량",note:"메모",date:"날짜",time:"시간"},
      saved:"요청이 저장되었으며 호스트가 아직 확인하지 않았습니다. 확정은 이메일이나 WhatsApp으로 받게 됩니다. 번호",
      confirmBtn:"확인했습니다, 나가겠습니다", changeBtn:"이 여행 변경 요청", statusBtn:"호스트에게 진행 문의",
      pickup:"픽업은 예약 시 항공편 번호와 호텔을 알려 주세요. 정확한 시간은 호스트가 확정하고, 기사 이름과 전화번호는 배정 후 예약번호로 여기에 표시됩니다.",
      change:"변경과 취소는 호스트가 처리합니다. 예약번호와 요청 내용을 보내 주세요.",
      pay:"표시된 요금은 예상 금액입니다. 최종 요금과 결제 방법은 여행 확정 시 호스트가 안내합니다. 자세한 내용은 문의해 주세요.",
      contact:"WhatsApp, Zalo, Kakao, LINE, WeChat +84 931 056 777 또는 이메일 sontratourist.dn@gmail.com 으로 연락하세요.",
      price:"성인 / 아동 1인 요금", from:"전용 차량, 차량당 요금 (4 / 7 / 16인승)", quote:"견적 요금 투어입니다.", min:"성인 최소 4명.",
      adult:"성인", child:"아동", generic:"잘 모르겠습니다. 요금, 투어, 이동, 여행 확인을 도와드립니다. 그 외는 호스트가 WhatsApp으로 답변합니다.",
      thanks:"천만에요! 즐거운 여행 되세요." }
  };
  const s = () => S[L()] || S.en;

  /* what people type, in every language of the site */
  const W = {
    status:/(status|where is|driver|on the way|my trip|my booking|check|track|trang thai|chuyen cua toi|kiem tra|tai xe|行程|查询|状态|司机|预订|статус|проверить|водитель|поездк|брон|상태|확인|조회|기사|예약|내 여행)/,
    pickup:/(pick ?up|pickup|meet|arrival|land|flight|don khach|đon|接|机场接|встреч|трансфер|픽업|마중)/,
    change:/(change|cancel|reschedule|modify|doi|huy|更改|取消|改期|изменить|отмен|перенести|변경|취소)/,
    pay:/(pay|payment|deposit|card|cash|refund|thanh toan|coc|付款|支付|定金|оплат|предоплат|결제|보증금|환불)/,
    human:/(human|person|agent|host|owner|call|whatsapp|talk to|nhan vien|chu xe|真人|人工|客服|человек|оператор|담당자|사람|상담)/,
    contact:/(contact|phone|email|address|zalo|kakao|line|wechat|lien he|so dien thoai|联系|电话|контакт|телефон|연락|전화)/,
    price:/(price|cost|how much|fare|rate|gia|bao nhieu|多少钱|价格|费用|цен|стоим|сколько|가격|요금|얼마)/,
    book:/(book|reserve|dat |dat cho|预订|订|заброни|예약)/,
    tours:/(tour|trip|visit|du lich|行程|旅游|тур|투어)/,
    thanks:/(thank|thanks|cam on|谢谢|спасибо|감사|고마)/,
    hello:/^(hi|hello|hey|xin chao|chao|你好|您好|здравствуй|привет|안녕)/
  };
  const TOURQ = [
    ["nui-than-tai-tour", /(nui than tai|than tai|thantai|神仙|нуи|누이|신따이)/],
    ["ba-na-hills-tour-ghep", /(ba na|bana|巴拿|ба на|бана|바나)/],
    ["hue-city-tour", /(hue|顺化|хюэ|후에)/],
    ["hoi-an-city-tour", /(hoi an|hoian|会安|хойан|호이안)/],
    ["da-nang-city-tour", /(da nang|danang|岘港|дананг|다낭)/],
    ["honeymoon-our-love-story", /(honeymoon|love story|trang mat|蜜月|медовый|허니문)/]
  ];
  const AIR = /(airport|san bay|sân bay|dad\b|机场|аэропорт|공항)/;

  /* ---------- trip lookup ---------- */
  let TRIPS = null;
  function loadTrips(){
    if (TRIPS) return Promise.resolve(TRIPS);
    return fetch(BASE + "assets/trips.json?v=" + Math.floor(Date.now() / 300000)).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => (TRIPS = j));
  }
  const local = () => { try { return JSON.parse(localStorage.getItem("stTrips") || "[]") || []; } catch(e){ return []; } };

  /* live status from the Supabase tracker (see backend/supabase.sql); null if not connected or not found */
  function liveTrip(ref){
    const be = window.ST_BACKEND || {};
    if (!be.url || !be.anonKey) return Promise.resolve(null);
    return fetch(be.url.replace(/\/$/, "") + "/rest/v1/rpc/st_trip_status", {
      method: "POST", headers: { "Content-Type": "application/json", apikey: be.anonKey, Authorization: "Bearer " + be.anonKey },
      body: JSON.stringify({ p_ref: ref })
    }).then(r => r.ok ? r.json() : null).catch(() => null);
  }
  function tripCard(ref, rec, mine){
    const x = s(), row = (k, v) => v ? `<div><dt>${esc(x.f[k])}</dt><dd>${esc(v)}</dd></div>` : "";
    let h = `<p data-live="${esc(ref)}"><b>${esc(ref)}</b></p>`;
    if (rec){
      h += `<p class="as-st as-${esc(rec.status || "pending")}">${esc(x.st[rec.status] || x.st.pending)}</p><dl class="as-dl">` +
        row("pickup", rec.pickup) + row("driver", rec.driver) + row("phone", rec.phone) + row("vehicle", rec.vehicle) + row("note", rec.note) + "</dl>";
    } else if (mine){
      h += `<p class="as-st as-pending">${esc(x.st.pending)}</p><dl class="as-dl">` + row("date", mine.date) + row("time", mine.time) + "</dl><p>" + esc(x.saved) + ` ${esc(ref)}.</p>`;
    }
    const btn = (label, msg) => `<a class="as-btn" target="_blank" rel="noopener" href="${wa(msg)}">${esc(label)}</a>`;
    const live = rec && !["done", "cancelled"].includes(rec.status);
    h += `<div class="as-acts">` +
      (live && rec.status !== "pending" ? btn(x.confirmBtn, `Hello, I confirm my trip ${ref}. I will be there.`) : "") +
      btn(x.statusBtn, `Hello, please update me on my trip ${ref}.`) +
      (live || !rec ? btn(x.changeBtn, `Hello, I would like to change my trip ${ref}.`) : "") + `</div>`;
    return h;
  }
  async function lookup(ref){
    ref = ref.toUpperCase();
    const live = await liveTrip(ref);
    const tr = live ? {} : await loadTrips();
    const rec = live || (tr[ref] && !ref.startsWith("_") ? tr[ref] : null);
    const mine = local().find(t => t.ref === ref) || null;
    return rec || mine ? tripCard(ref, rec, mine) : `<p>${esc(s().notfound)}</p>` + humanBtn(`Hello, can you check my booking ${ref}?`);
  }
  function myTrips(){
    const l = local(), x = s();
    if (!l.length) return `<p>${esc(x.none)}</p>`;
    return `<p>${esc(x.mytrips)}</p>` + l.slice(0, 3).map(t => `<button type="button" class="as-ref" data-ref="${esc(t.ref)}">${esc(t.ref)} ${esc(t.date || "")}</button>`).join("");
  }

  /* ---------- prices ---------- */
  const tname = T => (typeof tTitle === "function" ? tTitle(T) : T.slug);
  function tourPrice(slug){
    const T = TOURS.find(q => q.slug === slug), P = TOUR_PRICE[slug], x = s();
    if (!T) return "";
    if (P === null) return `<p><b>${esc(tname(T))}</b>: ${esc(x.quote)}</p>`;
    const rg = v => Array.isArray(v) ? vn(v[0]) + " – " + vn(v[1]) : vn(v);
    let a, c;
    if (P.pk){ a = rg(P.pk.premium.a) + " / " + rg(P.pk.standard.a); c = rg(P.pk.premium.c) + " / " + rg(P.pk.standard.c); }
    else { a = rg(P.a); c = rg(P.c); }
    return `<p><b>${esc(tname(T))}</b><br>${esc(x.adult)} ${esc(a)} · ${esc(x.child)} ${esc(c)}${P.min ? "<br>" + esc(x.min) : ""}</p>`;
  }
  const carRow = id => { const r = RATES.find(q => q.id === id); return r ? r.p.map(vn).join(" / ") : ""; };
  const link = (href, label) => `<a class="as-btn" href="${BASE}${L()}/${href}">${esc(label)}</a>`;
  const humanBtn = msg => `<div class="as-acts"><a class="as-btn as-wa" target="_blank" rel="noopener" href="${wa(msg || "Hello, I have a question about my trip.")}">${esc(s().human)}</a></div>`;

  async function answer(q){
    const x = s(), n = norm(q), m = q.match(REF);
    if (m) return await lookup(m[0]);
    if (W.thanks.test(n)) return `<p>${esc(x.thanks)}</p>`;
    if (W.hello.test(n.trim())) return `<p>${esc(x.hi)}</p>`;
    if (W.change.test(n)) return `<p>${esc(x.change)}</p>` + humanBtn("Hello, I would like to change or cancel my trip. My reference: ");
    if (W.pay.test(n)) return `<p>${esc(x.pay)}</p>` + humanBtn("Hello, I have a question about payment.");
    for (const [slug, re] of TOURQ) if (!AIR.test(n) && re.test(n)) return tourPrice(slug) + `<div class="as-acts">${link("book/?tour=" + slug, x.book)}</div>`;
    if (AIR.test(n) || (W.pickup.test(n) && W.price.test(n))){
      return `<p><b>${esc(x.from)}</b><br>${esc(carRow("airport"))}</p><p>${esc(x.pickup)}</p><div class="as-acts">${link("book/?rate=airport", x.book)}${link("car-service/", x.rates)}</div>`;
    }
    if (W.pickup.test(n)) return `<p>${esc(x.pickup)}</p><div class="as-acts">${link("book/?type=car", x.book)}</div>`;
    if (W.status.test(n)) return `<p>${esc(x.askref)}</p>` + myTrips();
    if (W.price.test(n) || W.tours.test(n)){
      const day = TOURS.filter(T => T.kind === "day").map(T => tourPrice(T.slug)).join("");
      return `<p>${esc(x.price)}</p>${day}<div class="as-acts">${link("tours/", x.tours)}${link("car-service/", x.rates)}</div>`;
    }
    if (W.book.test(n)) return `<div class="as-acts">${link("book/", x.book)}</div>`;
    if (W.human.test(n) || W.contact.test(n)) return `<p>${esc(x.contact)}</p>` + humanBtn();
    return `<p>${esc(x.generic)}</p>` + humanBtn("Hello, I have a question: " + q.slice(0, 200));
  }

  /* ---------- panel ---------- */
  let root, log, input, open = false, first = true;
  function say(html, who){
    const d = document.createElement("div"); d.className = "as-m as-" + who; d.innerHTML = html;
    log.append(d); log.scrollTop = log.scrollHeight; return d;
  }
  function chips(){
    const x = s(), keys = ["trip", "air", "tours", "change", "human"];
    const wrap = $(".as-chips", root); wrap.innerHTML = "";
    x.chips.forEach((c, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = c; b.dataset.k = keys[i]; wrap.append(b); });
  }
  async function ask(q){
    q = q.trim(); if (!q) return;
    say(esc(q), "me");
    const w = say("…", "bot");
    try { w.innerHTML = await answer(q); } catch(e){ w.innerHTML = `<p>${esc(s().generic)}</p>` + humanBtn(); }
    log.scrollTop = log.scrollHeight;
  }
  // keep a shown trip up to date while the panel is open
  setInterval(() => {
    if (!open || !log) return;
    const nodes = log.querySelectorAll("[data-live]"); const last = nodes[nodes.length - 1];
    if (!last) return;
    const msg = last.closest(".as-m"), ref = last.dataset.live;
    liveTrip(ref).then(rec => { if (rec && msg && msg.isConnected){ const h = tripCard(ref, rec, null); if (msg.innerHTML !== h){ msg.innerHTML = h; } } });
  }, 30000);
  function labels(){
    const x = s();
    $(".as-fab span", root).textContent = x.open; $(".as-h b", root).textContent = x.title; $(".as-h small", root).textContent = x.sub;
    input.placeholder = x.ph; input.setAttribute("aria-label", x.ph); $(".as-send", root).textContent = x.send; $(".as-x", root).setAttribute("aria-label", x.close);
    chips();
  }
  function build(){
    root = document.createElement("div"); root.className = "as"; root.lang = L();
    root.innerHTML = `<button type="button" class="as-fab" aria-expanded="false" aria-controls="as-panel"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"/></svg><span></span></button>
      <div class="as-p" id="as-panel" role="dialog" aria-label="Trip assistant" hidden>
        <div class="as-h"><div><b></b><small></small></div><button type="button" class="as-x">×</button></div>
        <div class="as-log" role="log" aria-live="polite"></div>
        <div class="as-chips"></div>
        <form class="as-f"><input type="text" autocomplete="off" maxlength="300"><button class="as-send" type="submit"></button></form>
      </div>`;
    document.body.append(root);
    log = $(".as-log", root); input = $(".as-f input", root);
    const panel = $(".as-p", root), fab = $(".as-fab", root);
    const toggle = on => {
      open = on; panel.hidden = !on; fab.setAttribute("aria-expanded", on); root.classList.toggle("on", on);
      if (on){ root.lang = L(); labels(); if (first){ first = false; say(`<p>${esc(s().hi)}</p>`, "bot"); } setTimeout(() => input.focus(), 50); } else fab.focus();
    };
    fab.addEventListener("click", () => toggle(!open));
    $(".as-x", root).addEventListener("click", () => toggle(false));
    root.addEventListener("keydown", e => { if (e.key === "Escape" && open) toggle(false); });
    $(".as-f", root).addEventListener("submit", e => { e.preventDefault(); const v = input.value; input.value = ""; ask(v); });
    root.addEventListener("click", e => {
      const c = e.target.closest(".as-chips button"), r = e.target.closest(".as-ref");
      if (r){ ask(r.dataset.ref); return; }
      if (!c) return;
      const x = s(), k = c.dataset.k;
      if (k === "trip"){ say(esc(c.textContent), "me"); say(`<p>${esc(x.askref)}</p>` + myTrips(), "bot"); input.focus(); }
      else if (k === "air") ask(L() === "en" ? "airport transfer price" : c.textContent);
      else if (k === "tours") ask(L() === "en" ? "tour prices" : c.textContent);
      else if (k === "change") ask(L() === "en" ? "change or cancel" : c.textContent);
      else { say(esc(c.textContent), "me"); say(`<p>${esc(x.contact)}</p>` + humanBtn(), "bot"); }
    });
    // follow the site's language picker
    const sel = document.querySelector(".lang-pick select");
    if (sel) sel.addEventListener("change", () => setTimeout(() => { root.lang = L(); labels(); }, 60));
    labels();
    // a link like ?trip=ST-… opens the assistant on that trip
    const q = new URLSearchParams(location.search).get("trip");
    if (q && REF.test(q)){ toggle(true); ask(q.match(REF)[0]); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
