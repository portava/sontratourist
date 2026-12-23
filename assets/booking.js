/* Booking page, car price list and price boxes.
   Loaded before site.js: BK_I18N is merged into the site's translations there.
   The functions below use site.js helpers (tl, t, link, TOURS, ROUTES, view, ICON ...) when they run. */

window.BK_I18N = {
"en": {
"bk.cta": "Book now", "bk.title": "Book your trip",
"bk.lede": "Choose a private car, a tour or a trip made for you. See the price before you send, then get a copy by email and WhatsApp.",
"bk.h1": "What would you like to book?", "bk.h2": "Trip details", "bk.h3": "Your details",
"bk.t.car": "Private car", "bk.t.car.d": "Airport and city transfers, priced per vehicle",
"bk.t.day": "Day tour", "bk.t.day.d": "Guided tours from Da Nang, priced per person",
"bk.t.priv": "Multi-day tour", "bk.t.priv.d": "Private packages with hotel, from 4 adults",
"bk.t.custom": "Custom trip", "bk.t.custom.d": "Honeymoon or your own plan, quoted for you",
"bk.choose": "Choose…", "bk.service": "Route", "bk.other": "Other route (quote)", "bk.otherRoute": "Describe the route",
"bk.vehicle": "Vehicle", "bk.seats": "{n} seats",
"bk.date": "Date", "bk.time": "Pickup time", "bk.flight": "Flight number (for airport pickups)",
"bk.pickup": "Pickup address or hotel", "bk.dropoff": "Drop-off address or hotel",
"bk.pax": "Passengers", "bk.bags": "Suitcases",
"bk.tour": "Tour", "bk.package": "Package", "bk.pk.premium": "Premium", "bk.pk.standard": "Standard / Saver",
"bk.adults": "Adults", "bk.children": "Children (child rate)", "bk.infants": "Small children (free or per policy)",
"bk.childHelp": "Child rates are based on height for Ba Na Hills and Nui Than Tai, and on age for other tours. We confirm before your trip.",
"bk.hotel": "Pickup hotel (name and address)", "bk.arrive": "Arrival flight or hotel",
"bk.min4": "The displayed rate is for groups of at least 4 adults. For smaller groups we will send you a custom quote.",
"bk.c.kind": "Type of trip", "bk.c.honey": "Honeymoon (Our Love Story)", "bk.c.multi": "Multi-day private trip", "bk.c.day": "Private day out", "bk.c.other": "Something else",
"bk.c.start": "Start date", "bk.c.end": "End date", "bk.c.places": "Places you would like to see",
"bk.c.hotelLvl": "Hotel", "bk.c.h0": "No hotel needed", "bk.c.h3": "3-star", "bk.c.h4": "4-star", "bk.c.h5": "5-star / resort",
"bk.c.budget": "Budget per person (optional)", "bk.notes": "Anything else we should know?",
"bk.name": "Full name", "bk.email": "Email", "bk.wa": "WhatsApp number (with country code)", "bk.lang": "Preferred language",
"bk.consent": "I agree that Sơn Trà Tourist may contact me about this booking.",
"bk.submit": "Send booking request", "bk.sum": "Your booking", "bk.est": "Estimated total",
"bk.perVeh": "per vehicle, pay after the trip", "bk.quoteOnly": "Price by quote",
"bk.sumNote": "Prices come from Sơn Trà Tourist's 2026 price list and are confirmed by the operator before your trip. Nothing is paid online.",
"bk.badWa": "Enter your WhatsApp number with the country code, for example +44 7700 900123.",
"bk.sending": "Sending…", "bk.trip": "Booking type", "bk.dates": "Dates",
"bk.copyHead": "My booking request to Sơn Trà Tourist", "bk.mailSubj": "Booking request {ref}",
"bk.done.h": "Your booking request is ready", "bk.done.ref": "Booking reference",
"bk.done.mail": "We emailed a copy to {email}. Sơn Trà Tourist has also received your request by email.",
"bk.done.nomail": "Your request is not sent yet. Tap the green WhatsApp button to send it to Sơn Trà Tourist.",
"bk.done.mailfail": "We could not send the email automatically. Please send your request on WhatsApp or by email below.",
"bk.done.next": "Sơn Trà Tourist will confirm the price and details on WhatsApp. Nothing is charged online.",
"bk.done.wa": "Send to Sơn Trà Tourist on WhatsApp", "bk.done.self": "Save a copy to my WhatsApp",
"bk.done.emailme": "Email me a copy", "bk.done.emailhost": "Send by email instead",
"bk.done.copy": "Copy details", "bk.done.copied": "Copied", "bk.done.new": "Make another booking",
"bk.online": "Book online", "bk.adult": "Adult", "bk.child": "Child", "bk.perPerson": "per person",
"bk.priv4": "The displayed price applies to groups of at least 4 adults.",
"bk.routePrice": "Price per vehicle", "bk.routeQuote": "This route is quoted on request: tell us the pickup, waiting time and return leg.",
"bk.cityNote": "Priced as private car rental: up to 100 km or 10 hours.", "bk.enOnly": "",
"bk.intro": "About this tour", "bk.child.h": "Child pricing policy", "bk.cond.h": "Booking conditions",
"rt.title": "Car price list 2026", "rt.lede": "Official 2026 prices from Sơn Trà Tourist, per vehicle and route.",
"rt.s1": "1. Airport, railway station and hotel transfers", "rt.s2": "2. Sightseeing and tour vehicles",
"rt.route": "Route", "rt.c4": "4 seats", "rt.c7": "7 seats", "rt.c16": "16 seats", "rt.book": "Book", "rt.link": "Car price list",
"rt.note": "Prices in VND per vehicle. Package includes driver, fuel, parking and bridge/ferry fees. Pay after the trip. Flexible sightseeing wait time except private car rental limited to 100 km/10 hours. Extras must be confirmed.",
"rt.airport": "Da Nang airport/station ↔ Da Nang hotel", "rt.hoian1": "Da Nang → Hoi An (one way)", "rt.hoian2": "Da Nang ↔ Hoi An (round trip)",
"rt.hoiana": "Da Nang → Hoiana Resort", "rt.vinpearl": "Da Nang → Vinpearl Nam Hoi An", "rt.bana1": "Da Nang → Ba Na Hills (one way)",
"rt.bana2": "Da Nang ↔ Ba Na Hills (round trip)", "rt.thantai": "Da Nang ↔ Nui Than Tai (round trip)", "rt.mikazuki": "Da Nang → Mikazuki (one way)",
"rt.hue": "Da Nang → Hue city tour", "rt.myson": "Da Nang ↔ My Son (round trip)", "rt.rental": "Private car rental (100 km / 10 hours)",
"tour5.t": "Nui Than Tai Hot Springs Day Tour", "tour5.d": "A relaxing day at the hot spring park, with entry by package and lunch.",
"p4.t": "4 days, 3 nights with Hue", "p4.d": "Hue Imperial City, Ba Na Hills and Da Nang highlights, airport transfers included.",
"r7.t": "Hoi An hotel to Ba Na Hills", "r7.d": "Ask for a quote covering the hotel pickup, waiting time and return leg, not just the outward journey.",
"r8.t": "Da Nang hotel to Hoi An", "r8.d": "A direct hotel transfer or an evening in Hoi An. Agree a return time if needed.",
"r9.t": "Da Nang hotel to Hue", "r9.d": "Say whether it is one-way or a day trip, and whether to stop at Hai Van Pass.",
"r10.t": "Da Nang city sightseeing by private car", "r10.d": "Son Tra Peninsula, Marble Mountains and other stops, based on the hours agreed with the driver."
},
"vi": {
"bk.cta": "Đặt ngay", "bk.title": "Đặt chuyến đi",
"bk.lede": "Chọn xe riêng, tour hoặc chuyến đi theo yêu cầu. Xem giá trước khi gửi, rồi nhận bản sao qua email và WhatsApp.",
"bk.h1": "Bạn muốn đặt gì?", "bk.h2": "Chi tiết chuyến đi", "bk.h3": "Thông tin của bạn",
"bk.t.car": "Xe riêng", "bk.t.car.d": "Đưa đón sân bay và tham quan, giá theo xe",
"bk.t.day": "Tour trong ngày", "bk.t.day.d": "Tour có hướng dẫn từ Đà Nẵng, giá theo người",
"bk.t.priv": "Tour riêng nhiều ngày", "bk.t.priv.d": "Trọn gói kèm khách sạn, từ 4 người lớn",
"bk.t.custom": "Chuyến đi theo yêu cầu", "bk.t.custom.d": "Honeymoon hoặc lịch trình riêng, báo giá riêng",
"bk.choose": "Chọn…", "bk.service": "Tuyến xe", "bk.other": "Tuyến khác (báo giá)", "bk.otherRoute": "Mô tả tuyến đường",
"bk.vehicle": "Loại xe", "bk.seats": "Xe {n} chỗ",
"bk.date": "Ngày đi", "bk.time": "Giờ đón", "bk.flight": "Số hiệu chuyến bay (nếu đón sân bay)",
"bk.pickup": "Điểm đón (địa chỉ hoặc khách sạn)", "bk.dropoff": "Điểm đến (địa chỉ hoặc khách sạn)",
"bk.pax": "Số khách", "bk.bags": "Số vali",
"bk.tour": "Tour", "bk.package": "Gói dịch vụ", "bk.pk.premium": "Gói cao cấp", "bk.pk.standard": "Gói tiêu chuẩn / tiết kiệm",
"bk.adults": "Người lớn", "bk.children": "Trẻ em (giá trẻ em)", "bk.infants": "Trẻ nhỏ (miễn phí hoặc theo quy định)",
"bk.childHelp": "Giá trẻ em tại Bà Nà Hills và Núi Thần Tài tính theo chiều cao; các tour khác tính theo độ tuổi. Công ty xác nhận lại trước ngày đi.",
"bk.hotel": "Khách sạn đón (tên và địa chỉ)", "bk.arrive": "Chuyến bay đến hoặc khách sạn",
"bk.min4": "Giá hiển thị áp dụng cho đoàn từ 4 người lớn. Đoàn ít hơn sẽ được báo giá riêng.",
"bk.c.kind": "Loại chuyến đi", "bk.c.honey": "Honeymoon (Our Love Story)", "bk.c.multi": "Tour riêng nhiều ngày", "bk.c.day": "Một ngày tham quan riêng", "bk.c.other": "Yêu cầu khác",
"bk.c.start": "Ngày bắt đầu", "bk.c.end": "Ngày kết thúc", "bk.c.places": "Điểm bạn muốn đến",
"bk.c.hotelLvl": "Khách sạn", "bk.c.h0": "Không cần khách sạn", "bk.c.h3": "3 sao", "bk.c.h4": "4 sao", "bk.c.h5": "5 sao / resort",
"bk.c.budget": "Ngân sách mỗi người (không bắt buộc)", "bk.notes": "Ghi chú thêm",
"bk.name": "Họ và tên", "bk.email": "Email", "bk.wa": "Số WhatsApp (kèm mã quốc gia)", "bk.lang": "Ngôn ngữ liên hệ",
"bk.consent": "Tôi đồng ý để Sơn Trà Tourist liên hệ về yêu cầu đặt chỗ này.",
"bk.submit": "Gửi yêu cầu đặt chỗ", "bk.sum": "Chuyến đi của bạn", "bk.est": "Tạm tính",
"bk.perVeh": "giá theo xe, thanh toán sau chuyến đi", "bk.quoteOnly": "Báo giá riêng",
"bk.sumNote": "Giá lấy từ bảng giá 2026 của Sơn Trà Tourist và được công ty xác nhận trước chuyến đi. Không thanh toán trực tuyến.",
"bk.badWa": "Nhập số WhatsApp kèm mã quốc gia, ví dụ +84 931 056 777.",
"bk.sending": "Đang gửi…", "bk.trip": "Loại đặt chỗ", "bk.dates": "Ngày",
"bk.copyHead": "Yêu cầu đặt chỗ của tôi với Sơn Trà Tourist", "bk.mailSubj": "Yêu cầu đặt chỗ {ref}",
"bk.done.h": "Đã tạo yêu cầu đặt chỗ", "bk.done.ref": "Mã đặt chỗ",
"bk.done.mail": "Bản sao đã được gửi tới {email}. Sơn Trà Tourist cũng đã nhận yêu cầu qua email.",
"bk.done.nomail": "Yêu cầu chưa được gửi. Bấm nút WhatsApp màu xanh để gửi cho Sơn Trà Tourist.",
"bk.done.mailfail": "Không gửi được email tự động. Vui lòng gửi yêu cầu qua WhatsApp hoặc email bên dưới.",
"bk.done.next": "Sơn Trà Tourist sẽ xác nhận giá và chi tiết qua WhatsApp. Không thu tiền trực tuyến.",
"bk.done.wa": "Gửi cho Sơn Trà Tourist qua WhatsApp", "bk.done.self": "Lưu bản sao vào WhatsApp của tôi",
"bk.done.emailme": "Gửi bản sao vào email của tôi", "bk.done.emailhost": "Gửi qua email",
"bk.done.copy": "Sao chép", "bk.done.copied": "Đã sao chép", "bk.done.new": "Đặt chuyến khác",
"bk.online": "Đặt trực tuyến", "bk.adult": "Người lớn", "bk.child": "Trẻ em", "bk.perPerson": "/ người",
"bk.priv4": "Giá hiển thị áp dụng cho đoàn từ 4 người lớn.",
"bk.routePrice": "Giá theo xe", "bk.routeQuote": "Tuyến này báo giá theo yêu cầu: điểm đón, thời gian chờ và chiều về.",
"bk.cityNote": "Tính theo giá thuê xe riêng: tối đa 100 km hoặc 10 giờ.",
"bk.intro": "Giới thiệu tour", "bk.child.h": "Chính sách giá trẻ em", "bk.cond.h": "Điều kiện áp dụng",
"rt.title": "Bảng giá xe 2026", "rt.lede": "Bảng giá chính thức 2026 của Sơn Trà Tourist, tính theo từng xe và tuyến đường.",
"rt.s1": "1. Đón tiễn sân bay – ga tàu – khách sạn", "rt.s2": "2. Xe du lịch & tham quan",
"rt.route": "Tuyến xe", "rt.c4": "Xe 4 chỗ", "rt.c7": "Xe 7 chỗ", "rt.c16": "Xe 16 chỗ", "rt.book": "Đặt", "rt.link": "Bảng giá xe",
"rt.note": "Giá tính theo VND/xe, theo tuyến đường. Giá trọn gói bao gồm tài xế, xăng xe, phí bến bãi và cầu phà. Thanh toán sau chuyến đi. Thoải mái tham quan, trừ gói thuê xe 100 km / 10 giờ. Giá phát sinh ngoài phạm vi tuyến cần xác nhận riêng.",
"rt.airport": "Ga/sân bay Đà Nẵng ↔ KS Đà Nẵng", "rt.hoian1": "Đà Nẵng → Hội An (1 chiều)", "rt.hoian2": "Đà Nẵng ↔ Hội An (2 chiều)",
"rt.hoiana": "Đà Nẵng → Hoiana Resort", "rt.vinpearl": "Đà Nẵng → Vinpearl Nam Hội An", "rt.bana1": "Đà Nẵng → Bà Nà (1 chiều)",
"rt.bana2": "Đà Nẵng ↔ Bà Nà (2 chiều)", "rt.thantai": "Đà Nẵng ↔ Núi Thần Tài (2 chiều)", "rt.mikazuki": "Đà Nẵng → Mikazuki (1 chiều)",
"rt.hue": "Đà Nẵng → Huế City Tour", "rt.myson": "Đà Nẵng ↔ Mỹ Sơn (2 chiều)", "rt.rental": "Thuê xe riêng (100 km / 10 giờ)",
"tour5.t": "Núi Thần Tài – Tour trong ngày", "tour5.d": "Thư giãn ở công viên suối khoáng nóng, vé vào cổng theo gói và bữa trưa.",
"p4.t": "4 ngày 3 đêm, Huế", "p4.d": "Đại Nội Huế, Bà Nà Hills và Đà Nẵng, đã gồm đưa đón sân bay.",
"r7.t": "Khách sạn Hội An đi Bà Nà Hills", "r7.d": "Yêu cầu báo giá gồm đón tại khách sạn, thời gian chờ và chiều về, không chỉ một chiều.",
"r8.t": "Khách sạn Đà Nẵng đi Hội An", "r8.d": "Đi thẳng từ khách sạn Đà Nẵng đến Hội An hoặc tham quan buổi tối; nên hẹn trước giờ về.",
"r9.t": "Khách sạn Đà Nẵng đi Huế", "r9.d": "Xác nhận chuyến một chiều hay đi về trong ngày và có dừng trên đèo Hải Vân hay không.",
"r10.t": "Xe riêng tham quan thành phố Đà Nẵng", "r10.d": "Bán đảo Sơn Trà, Ngũ Hành Sơn và các điểm khác tùy thời lượng thuê xe."
},
"zh": {
"bk.cta": "立即预订", "bk.title": "预订行程",
"bk.lede": "选择私人包车、一日游或定制行程。提交前即可查看价格，并通过电子邮件和 WhatsApp 收到副本。",
"bk.h1": "您想预订什么？", "bk.h2": "行程详情", "bk.h3": "您的联系方式",
"bk.t.car": "私人包车", "bk.t.car.d": "机场接送及市内用车，按车计价",
"bk.t.day": "一日游", "bk.t.day.d": "从岘港出发的导游团，按人计价",
"bk.t.priv": "多日私人游", "bk.t.priv.d": "含酒店的套餐，4 位成人起",
"bk.t.custom": "定制行程", "bk.t.custom.d": "蜜月或您自己的计划，单独报价",
"bk.choose": "请选择…", "bk.service": "线路", "bk.other": "其他线路（报价）", "bk.otherRoute": "请描述线路",
"bk.vehicle": "车型", "bk.seats": "{n} 座车",
"bk.date": "日期", "bk.time": "接送时间", "bk.flight": "航班号（机场接机时填写）",
"bk.pickup": "上车地点（地址或酒店）", "bk.dropoff": "下车地点（地址或酒店）",
"bk.pax": "乘客人数", "bk.bags": "行李箱数量",
"bk.tour": "线路", "bk.package": "套餐", "bk.pk.premium": "高级套餐", "bk.pk.standard": "标准 / 经济套餐",
"bk.adults": "成人", "bk.children": "儿童（儿童价）", "bk.infants": "幼儿（免费或按规定）",
"bk.childHelp": "巴拿山和神财山的儿童价按身高计算，其他线路按年龄计算。出发前由我们确认。",
"bk.hotel": "接送酒店（名称和地址）", "bk.arrive": "到达航班或酒店",
"bk.min4": "所示价格适用于 4 位及以上成人。人数较少时我们将单独报价。",
"bk.c.kind": "行程类型", "bk.c.honey": "蜜月（Our Love Story）", "bk.c.multi": "多日私人游", "bk.c.day": "私人一日游", "bk.c.other": "其他需求",
"bk.c.start": "开始日期", "bk.c.end": "结束日期", "bk.c.places": "想去的地方",
"bk.c.hotelLvl": "酒店", "bk.c.h0": "不需要酒店", "bk.c.h3": "三星", "bk.c.h4": "四星", "bk.c.h5": "五星 / 度假村",
"bk.c.budget": "每人预算（选填）", "bk.notes": "其他需要说明的事项",
"bk.name": "姓名", "bk.email": "电子邮箱", "bk.wa": "WhatsApp 号码（含国家区号）", "bk.lang": "联系语言",
"bk.consent": "我同意 Sơn Trà Tourist 就此预订与我联系。",
"bk.submit": "提交预订请求", "bk.sum": "您的预订", "bk.est": "预估总价",
"bk.perVeh": "按车计价，行程结束后付款", "bk.quoteOnly": "单独报价",
"bk.sumNote": "价格来自 Sơn Trà Tourist 2026 年价目表，出发前由运营方确认。无需在线付款。",
"bk.badWa": "请输入含国家区号的 WhatsApp 号码，例如 +86 138 0013 8000。",
"bk.sending": "正在发送…", "bk.trip": "预订类型", "bk.dates": "日期",
"bk.copyHead": "我向 Sơn Trà Tourist 提交的预订请求", "bk.mailSubj": "预订请求 {ref}",
"bk.done.h": "已生成预订请求", "bk.done.ref": "预订编号",
"bk.done.mail": "副本已发送至 {email}。Sơn Trà Tourist 也已通过电子邮件收到您的请求。",
"bk.done.nomail": "您的请求尚未发送。请点击绿色的 WhatsApp 按钮发送给 Sơn Trà Tourist。",
"bk.done.mailfail": "无法自动发送电子邮件。请通过下方的 WhatsApp 或电子邮件发送请求。",
"bk.done.next": "Sơn Trà Tourist 将通过 WhatsApp 确认价格和细节。不收取任何在线费用。",
"bk.done.wa": "通过 WhatsApp 发送给 Sơn Trà Tourist", "bk.done.self": "将副本保存到我的 WhatsApp",
"bk.done.emailme": "将副本发到我的邮箱", "bk.done.emailhost": "改用电子邮件发送",
"bk.done.copy": "复制详情", "bk.done.copied": "已复制", "bk.done.new": "再预订一次",
"bk.online": "在线预订", "bk.adult": "成人", "bk.child": "儿童", "bk.perPerson": "/ 人",
"bk.priv4": "所示价格适用于 4 位及以上成人。",
"bk.routePrice": "每车价格", "bk.routeQuote": "此线路需单独报价：请告知上车地点、等候时间和返程。",
"bk.cityNote": "按私人包车计价：最多 100 公里或 10 小时。", "bk.enOnly": "行程详情目前仅提供英文版本。",
"bk.intro": "线路简介", "bk.child.h": "儿童价格政策", "bk.cond.h": "预订条件",
"rt.title": "2026 年包车价目表", "rt.lede": "Sơn Trà Tourist 2026 年官方价格，按车辆和线路计价。",
"rt.s1": "1. 机场、火车站及酒店接送", "rt.s2": "2. 观光及旅游用车",
"rt.route": "线路", "rt.c4": "4 座", "rt.c7": "7 座", "rt.c16": "16 座", "rt.book": "预订", "rt.link": "包车价目表",
"rt.note": "价格以越南盾按车计算，含司机、燃油、停车费及过桥/轮渡费。行程结束后付款。观光等候时间灵活，私人包车限 100 公里/10 小时。额外服务需提前确认。",
"rt.airport": "岘港机场/火车站 ↔ 岘港酒店", "rt.hoian1": "岘港 → 会安（单程）", "rt.hoian2": "岘港 ↔ 会安（往返）",
"rt.hoiana": "岘港 → Hoiana 度假村", "rt.vinpearl": "岘港 → 南会安珍珠（Vinpearl）", "rt.bana1": "岘港 → 巴拿山（单程）",
"rt.bana2": "岘港 ↔ 巴拿山（往返）", "rt.thantai": "岘港 ↔ 神财山（往返）", "rt.mikazuki": "岘港 → Mikazuki（单程）",
"rt.hue": "岘港 → 顺化一日游", "rt.myson": "岘港 ↔ 美山（往返）", "rt.rental": "私人包车（100 公里 / 10 小时）",
"tour5.t": "神财山温泉一日游", "tour5.d": "在温泉公园放松一天，按套餐含门票及午餐。",
"p4.t": "4天3晚顺化之旅", "p4.d": "顺化皇城、巴拿山及岘港精华，含机场接送。",
"r7.t": "会安酒店至巴拿山", "r7.d": "报价请包含酒店接送、等候时间及返程，而不仅是单程。",
"r8.t": "岘港酒店至会安", "r8.d": "酒店直达会安，或晚上游览会安；如需返程请提前约定时间。",
"r9.t": "岘港酒店至顺化", "r9.d": "请说明是单程还是一日往返，以及是否在海云岭停留。",
"r10.t": "岘港市区私人包车观光", "r10.d": "山茶半岛、五行山等景点，按与司机约定的时长安排。"
},
"ru": {
"bk.cta": "Заказать", "bk.title": "Бронирование поездки",
"bk.lede": "Выберите машину с водителем, тур или индивидуальную поездку. Цена видна до отправки, а копию вы получите по e-mail и в WhatsApp.",
"bk.h1": "Что вы хотите забронировать?", "bk.h2": "Детали поездки", "bk.h3": "Ваши контакты",
"bk.t.car": "Машина с водителем", "bk.t.car.d": "Трансферы из аэропорта и по городу, цена за машину",
"bk.t.day": "Однодневный тур", "bk.t.day.d": "Туры с гидом из Дананга, цена за человека",
"bk.t.priv": "Многодневный тур", "bk.t.priv.d": "Пакеты с отелем, от 4 взрослых",
"bk.t.custom": "Индивидуальная поездка", "bk.t.custom.d": "Медовый месяц или ваш план, цена по запросу",
"bk.choose": "Выберите…", "bk.service": "Маршрут", "bk.other": "Другой маршрут (по запросу)", "bk.otherRoute": "Опишите маршрут",
"bk.vehicle": "Автомобиль", "bk.seats": "{n} мест",
"bk.date": "Дата", "bk.time": "Время подачи", "bk.flight": "Номер рейса (для встречи в аэропорту)",
"bk.pickup": "Откуда (адрес или отель)", "bk.dropoff": "Куда (адрес или отель)",
"bk.pax": "Пассажиры", "bk.bags": "Чемоданы",
"bk.tour": "Тур", "bk.package": "Пакет", "bk.pk.premium": "Премиум", "bk.pk.standard": "Стандарт / Эконом",
"bk.adults": "Взрослые", "bk.children": "Дети (детский тариф)", "bk.infants": "Маленькие дети (бесплатно или по правилам)",
"bk.childHelp": "Для Ба На Хиллз и Нуйтханьтай детский тариф зависит от роста, для других туров — от возраста. Мы подтвердим перед поездкой.",
"bk.hotel": "Отель для встречи (название и адрес)", "bk.arrive": "Рейс прибытия или отель",
"bk.min4": "Указанная цена действует для групп от 4 взрослых. Для меньших групп мы пришлём отдельное предложение.",
"bk.c.kind": "Тип поездки", "bk.c.honey": "Медовый месяц (Our Love Story)", "bk.c.multi": "Многодневная индивидуальная поездка", "bk.c.day": "Индивидуальный день", "bk.c.other": "Другое",
"bk.c.start": "Дата начала", "bk.c.end": "Дата окончания", "bk.c.places": "Что хотите посмотреть",
"bk.c.hotelLvl": "Отель", "bk.c.h0": "Отель не нужен", "bk.c.h3": "3 звезды", "bk.c.h4": "4 звезды", "bk.c.h5": "5 звёзд / курорт",
"bk.c.budget": "Бюджет на человека (необязательно)", "bk.notes": "Что ещё нам нужно знать?",
"bk.name": "Имя и фамилия", "bk.email": "E-mail", "bk.wa": "Номер WhatsApp (с кодом страны)", "bk.lang": "Язык общения",
"bk.consent": "Я согласен(на), что Sơn Trà Tourist свяжется со мной по этому бронированию.",
"bk.submit": "Отправить заявку", "bk.sum": "Ваше бронирование", "bk.est": "Предварительная сумма",
"bk.perVeh": "за машину, оплата после поездки", "bk.quoteOnly": "Цена по запросу",
"bk.sumNote": "Цены взяты из прайс-листа Sơn Trà Tourist на 2026 год и подтверждаются перед поездкой. Онлайн-оплаты нет.",
"bk.badWa": "Введите номер WhatsApp с кодом страны, например +7 912 345 67 89.",
"bk.sending": "Отправка…", "bk.trip": "Тип бронирования", "bk.dates": "Даты",
"bk.copyHead": "Моя заявка в Sơn Trà Tourist", "bk.mailSubj": "Заявка {ref}",
"bk.done.h": "Заявка создана", "bk.done.ref": "Номер бронирования",
"bk.done.mail": "Копия отправлена на {email}. Sơn Trà Tourist также получила вашу заявку по e-mail.",
"bk.done.nomail": "Заявка ещё не отправлена. Нажмите зелёную кнопку WhatsApp, чтобы отправить её в Sơn Trà Tourist.",
"bk.done.mailfail": "Не удалось автоматически отправить e-mail. Отправьте заявку через WhatsApp или по e-mail ниже.",
"bk.done.next": "Sơn Trà Tourist подтвердит цену и детали в WhatsApp. Онлайн-оплаты нет.",
"bk.done.wa": "Отправить в Sơn Trà Tourist через WhatsApp", "bk.done.self": "Сохранить копию в мой WhatsApp",
"bk.done.emailme": "Отправить копию на мой e-mail", "bk.done.emailhost": "Отправить по e-mail",
"bk.done.copy": "Скопировать", "bk.done.copied": "Скопировано", "bk.done.new": "Новое бронирование",
"bk.online": "Забронировать онлайн", "bk.adult": "Взрослый", "bk.child": "Ребёнок", "bk.perPerson": "/ чел.",
"bk.priv4": "Указанная цена действует для групп от 4 взрослых.",
"bk.routePrice": "Цена за машину", "bk.routeQuote": "Цена по запросу: укажите место подачи, время ожидания и обратный путь.",
"bk.cityNote": "По тарифу аренды машины: до 100 км или 10 часов.", "bk.enOnly": "Подробная программа пока доступна только на английском.",
"bk.intro": "О туре", "bk.child.h": "Детские цены", "bk.cond.h": "Условия бронирования",
"rt.title": "Цены на автомобили 2026", "rt.lede": "Официальные цены Sơn Trà Tourist на 2026 год, за машину и маршрут.",
"rt.s1": "1. Трансферы: аэропорт, вокзал, отель", "rt.s2": "2. Экскурсионные поездки",
"rt.route": "Маршрут", "rt.c4": "4 места", "rt.c7": "7 мест", "rt.c16": "16 мест", "rt.book": "Забронировать", "rt.link": "Цены на авто",
"rt.note": "Цены в VND за машину. Включены водитель, топливо, парковка, мосты и паромы. Оплата после поездки. Свободное время ожидания на экскурсиях, кроме аренды машины (до 100 км / 10 часов). Дополнительные услуги согласуются заранее.",
"rt.airport": "Аэропорт/вокзал Дананга ↔ отель в Дананге", "rt.hoian1": "Дананг → Хойан (в одну сторону)", "rt.hoian2": "Дананг ↔ Хойан (туда и обратно)",
"rt.hoiana": "Дананг → Hoiana Resort", "rt.vinpearl": "Дананг → Vinpearl Нам Хойан", "rt.bana1": "Дананг → Ба На Хиллз (в одну сторону)",
"rt.bana2": "Дананг ↔ Ба На Хиллз (туда и обратно)", "rt.thantai": "Дананг ↔ Нуйтханьтай (туда и обратно)", "rt.mikazuki": "Дананг → Mikazuki (в одну сторону)",
"rt.hue": "Дананг → экскурсия в Хюэ", "rt.myson": "Дананг ↔ Мишон (туда и обратно)", "rt.rental": "Аренда машины (100 км / 10 часов)",
"tour5.t": "Горячие источники Нуйтханьтай, однодневный тур", "tour5.d": "Отдых в парке горячих источников, вход по выбранному пакету и обед.",
"p4.t": "4 дня, 3 ночи с Хюэ", "p4.d": "Императорский город Хюэ, Ба На Хиллз и Дананг, трансферы из аэропорта включены.",
"r7.t": "Отель в Хойане — Ба На Хиллз", "r7.d": "Запросите цену с подачей к отелю, ожиданием и обратной дорогой, а не только в одну сторону.",
"r8.t": "Отель в Дананге — Хойан", "r8.d": "Прямой трансфер или вечер в Хойане; при необходимости договоритесь о времени возвращения.",
"r9.t": "Отель в Дананге — Хюэ", "r9.d": "Уточните: в одну сторону или на день, и нужна ли остановка на перевале Хайван.",
"r10.t": "Экскурсия по Данангу на машине с водителем", "r10.d": "Полуостров Шонча, Мраморные горы и другие места — по согласованному с водителем времени."
},
"ko": {
"bk.cta": "예약하기", "bk.title": "여행 예약",
"bk.lede": "전용 차량, 투어 또는 맞춤 여행을 선택하세요. 보내기 전에 가격을 확인하고, 이메일과 WhatsApp으로 사본을 받으세요.",
"bk.h1": "무엇을 예약하시겠어요?", "bk.h2": "여행 정보", "bk.h3": "예약자 정보",
"bk.t.car": "전용 차량", "bk.t.car.d": "공항·시내 이동, 차량당 요금",
"bk.t.day": "데이 투어", "bk.t.day.d": "다낭 출발 가이드 투어, 1인당 요금",
"bk.t.priv": "다일 프라이빗 투어", "bk.t.priv.d": "호텔 포함 패키지, 성인 4명부터",
"bk.t.custom": "맞춤 여행", "bk.t.custom.d": "허니문 또는 원하는 일정, 별도 견적",
"bk.choose": "선택하세요…", "bk.service": "노선", "bk.other": "기타 노선 (견적)", "bk.otherRoute": "노선을 적어 주세요",
"bk.vehicle": "차량", "bk.seats": "{n}인승",
"bk.date": "날짜", "bk.time": "픽업 시간", "bk.flight": "항공편 번호 (공항 픽업 시)",
"bk.pickup": "픽업 장소 (주소 또는 호텔)", "bk.dropoff": "도착 장소 (주소 또는 호텔)",
"bk.pax": "인원", "bk.bags": "캐리어 수",
"bk.tour": "투어", "bk.package": "패키지", "bk.pk.premium": "프리미엄", "bk.pk.standard": "스탠다드 / 세이버",
"bk.adults": "성인", "bk.children": "아동 (아동 요금)", "bk.infants": "유아 (무료 또는 규정에 따름)",
"bk.childHelp": "바나힐과 누이탄타이는 키 기준, 다른 투어는 나이 기준으로 아동 요금이 적용됩니다. 출발 전에 확인해 드립니다.",
"bk.hotel": "픽업 호텔 (이름과 주소)", "bk.arrive": "도착 항공편 또는 호텔",
"bk.min4": "표시된 요금은 성인 4명 이상 기준입니다. 인원이 적으면 별도 견적을 보내 드립니다.",
"bk.c.kind": "여행 종류", "bk.c.honey": "허니문 (Our Love Story)", "bk.c.multi": "다일 프라이빗 여행", "bk.c.day": "프라이빗 하루 여행", "bk.c.other": "기타",
"bk.c.start": "시작일", "bk.c.end": "종료일", "bk.c.places": "가고 싶은 곳",
"bk.c.hotelLvl": "호텔", "bk.c.h0": "호텔 필요 없음", "bk.c.h3": "3성급", "bk.c.h4": "4성급", "bk.c.h5": "5성급 / 리조트",
"bk.c.budget": "1인당 예산 (선택)", "bk.notes": "추가 요청 사항",
"bk.name": "이름", "bk.email": "이메일", "bk.wa": "WhatsApp 번호 (국가 번호 포함)", "bk.lang": "연락 언어",
"bk.consent": "이 예약과 관련해 Sơn Trà Tourist가 연락하는 데 동의합니다.",
"bk.submit": "예약 요청 보내기", "bk.sum": "예약 내용", "bk.est": "예상 금액",
"bk.perVeh": "차량당, 여행 후 결제", "bk.quoteOnly": "별도 견적",
"bk.sumNote": "가격은 Sơn Trà Tourist 2026년 요금표 기준이며 출발 전에 확정됩니다. 온라인 결제는 없습니다.",
"bk.badWa": "국가 번호를 포함한 WhatsApp 번호를 입력하세요. 예: +82 10 1234 5678",
"bk.sending": "보내는 중…", "bk.trip": "예약 종류", "bk.dates": "날짜",
"bk.copyHead": "Sơn Trà Tourist 예약 요청 내용", "bk.mailSubj": "예약 요청 {ref}",
"bk.done.h": "예약 요청이 만들어졌습니다", "bk.done.ref": "예약 번호",
"bk.done.mail": "{email}(으)로 사본을 보냈습니다. Sơn Trà Tourist도 이메일로 요청을 받았습니다.",
"bk.done.nomail": "아직 요청이 전송되지 않았습니다. 초록색 WhatsApp 버튼을 눌러 Sơn Trà Tourist에 보내세요.",
"bk.done.mailfail": "이메일을 자동으로 보내지 못했습니다. 아래 WhatsApp 또는 이메일로 요청을 보내 주세요.",
"bk.done.next": "Sơn Trà Tourist가 WhatsApp으로 요금과 세부 사항을 확정해 드립니다. 온라인 결제는 없습니다.",
"bk.done.wa": "WhatsApp으로 Sơn Trà Tourist에 보내기", "bk.done.self": "내 WhatsApp에 사본 저장",
"bk.done.emailme": "내 이메일로 사본 받기", "bk.done.emailhost": "이메일로 보내기",
"bk.done.copy": "내용 복사", "bk.done.copied": "복사됨", "bk.done.new": "다른 예약하기",
"bk.online": "온라인 예약", "bk.adult": "성인", "bk.child": "아동", "bk.perPerson": "/ 1인",
"bk.priv4": "표시된 요금은 성인 4명 이상 기준입니다.",
"bk.routePrice": "차량당 요금", "bk.routeQuote": "이 노선은 별도 견적입니다. 픽업 장소, 대기 시간, 복귀 일정을 알려 주세요.",
"bk.cityNote": "전용 차량 대여 요금 기준: 최대 100km 또는 10시간.", "bk.enOnly": "상세 일정은 현재 영어로만 제공됩니다.",
"bk.intro": "투어 소개", "bk.child.h": "아동 요금 정책", "bk.cond.h": "예약 조건",
"rt.title": "2026 차량 요금표", "rt.lede": "Sơn Trà Tourist 2026년 공식 요금, 차량 및 노선별.",
"rt.s1": "1. 공항·기차역·호텔 이동", "rt.s2": "2. 관광 및 투어 차량",
"rt.route": "노선", "rt.c4": "4인승", "rt.c7": "7인승", "rt.c16": "16인승", "rt.book": "예약", "rt.link": "차량 요금",
"rt.note": "요금은 차량당 VND입니다. 기사, 연료, 주차비, 다리·페리 요금 포함. 여행 후 결제. 관광 대기 시간은 자유롭게, 단 차량 대여는 100km/10시간 이내. 추가 사항은 사전 확인이 필요합니다.",
"rt.airport": "다낭 공항/기차역 ↔ 다낭 호텔", "rt.hoian1": "다낭 → 호이안 (편도)", "rt.hoian2": "다낭 ↔ 호이안 (왕복)",
"rt.hoiana": "다낭 → 호이아나 리조트", "rt.vinpearl": "다낭 → 빈펄 남호이안", "rt.bana1": "다낭 → 바나힐 (편도)",
"rt.bana2": "다낭 ↔ 바나힐 (왕복)", "rt.thantai": "다낭 ↔ 누이탄타이 (왕복)", "rt.mikazuki": "다낭 → 미카즈키 (편도)",
"rt.hue": "다낭 → 후에 시티 투어", "rt.myson": "다낭 ↔ 미선 (왕복)", "rt.rental": "전용 차량 대여 (100km / 10시간)",
"tour5.t": "누이탄타이 온천 데이 투어", "tour5.d": "온천 공원에서 보내는 여유로운 하루, 패키지별 입장권과 점심 포함.",
"p4.t": "3박 4일 후에 여행", "p4.d": "후에 황성, 바나힐, 다낭 명소, 공항 픽업·샌딩 포함.",
"r7.t": "호이안 호텔 → 바나힐", "r7.d": "편도만이 아니라 호텔 픽업, 대기 시간, 복귀까지 포함해 견적을 요청하세요.",
"r8.t": "다낭 호텔 → 호이안", "r8.d": "호텔에서 호이안으로 바로 이동하거나 저녁 나들이. 필요하면 복귀 시간을 정하세요.",
"r9.t": "다낭 호텔 → 후에", "r9.d": "편도인지 당일 왕복인지, 하이반 패스 정차 여부를 알려 주세요.",
"r10.t": "다낭 시내 전용 차량 관광", "r10.d": "선짜 반도, 오행산 등 기사와 정한 시간에 맞춰 둘러봅니다."
}
};

/* ---- Prices, copied from sontratourist.com (2026) ---- */
/* Car rate card, VND per vehicle: [4 seats, 7 seats, 16 seats] */
const RATES = [
  {id:"airport",  sec:1, p:[120000,150000,300000]},
  {id:"hoian1",   sec:1, p:[250000,300000,450000]},
  {id:"hoian2",   sec:1, p:[500000,600000,900000]},
  {id:"hoiana",   sec:1, p:[350000,400000,600000]},
  {id:"vinpearl", sec:1, p:[400000,450000,700000]},
  {id:"bana1",    sec:2, p:[300000,350000,600000]},
  {id:"bana2",    sec:2, p:[600000,700000,1000000]},
  {id:"thantai",  sec:2, p:[700000,800000,1200000]},
  {id:"mikazuki", sec:2, p:[400000,500000,700000]},
  {id:"hue",      sec:2, p:[1800000,2000000,3000000]},
  {id:"myson",    sec:2, p:[1000000,1100000,1400000]},
  {id:"rental",   sec:2, p:[1000000,1200000,1500000]}
];
const SEATS = [4, 7, 16];
/* Tour prices per person. Ranges are [min, max]. min = adults needed for the displayed rate. */
const TOUR_PRICE = {
  "da-nang-city-tour":       {a:790000,  c:590000},
  "hoi-an-city-tour":        {a:1190000, c:890000},
  "hue-city-tour":           {a:1490000, c:1090000},
  "ba-na-hills-tour-ghep":   {a:1690000, c:1390000},
  "nui-than-tai-tour":       {pk:{premium:{a:970000, c:679000}, standard:{a:[701000,904000], c:[490700,632800]}}},
  "tour-rieng-2-ngay-1-dem": {a:2290000, c:1490000, min:4},
  "tour-rieng-3-ngay-2-dem": {a:4290000, c:2990000, min:4},
  "tour-rieng-4-ngay-3-dem-hue":          {a:5890000, c:4190000, min:4},
  "tour-rieng-4-ngay-3-dem-nui-than-tai": {a:5490000, c:3890000, min:4},
  "honeymoon-our-love-story": null
};
/* Which rate-card row prices each transfer page: [rate id, default seats] (null = quote) */
const ROUTE_RATE = { r1:["hoian1"], r2:["airport"], r3:["hoian1"], r4:["airport",7], r5:["airport",16], r6:["bana1"], r7:null, r8:["hoian1"], r9:["hue"], r10:["rental"] };

const vnd = n => Array.isArray(n) ? vnd(n[0]) + " – " + vnd(n[1]) : Math.round(n).toLocaleString("en-US") + "₫";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bkLink = q => link("book") + (q ? "?" + q : "");

/* ---- Price box on tour pages ---- */
function tourPriceBox(T){
  const P = TOUR_PRICE[T.slug];
  if (P === undefined) return `<p class="d-price">${tPrice(T)}</p>`;
  if (P === null) return `<p class="d-price">${tl("ui.quote")}</p>`;
  const row = (label, v) => `<tr><th scope="row">${label}</th><td>${vnd(v)}<small> ${tl("bk.perPerson")}</small></td></tr>`;
  let rows = "";
  if (P.pk) rows = ["premium","standard"].map(k => row(tl("bk.pk."+k) + " · " + tl("bk.adult"), P.pk[k].a) + row(tl("bk.pk."+k) + " · " + tl("bk.child"), P.pk[k].c)).join("");
  else rows = row(tl("bk.adult"), P.a) + row(tl("bk.child"), P.c);
  return `<table class="pbox">${rows}</table>${P.min ? `<p class="pnote">${tl("bk.priv4")}</p>` : ""}`;
}
function tourBookHref(T){ return T.slug === "honeymoon-our-love-story" ? bkLink("type=custom&kind=honey") : bkLink("tour=" + T.slug); }

/* ---- Price box on transfer pages ---- */
function routePriceBox(R){
  const m = ROUTE_RATE[R.k];
  if (!m) return `<p class="d-price">${tl("ui.quoteFare")}</p><p class="pnote">${tl("bk.routeQuote")}</p>`;
  const rate = RATES.find(x => x.id === m[0]);
  const rows = SEATS.map((s, i) => `<tr${m[1] === s ? ' class="on"' : ""}><th scope="row">${tl("rt.c"+s)}</th><td>${vnd(rate.p[i])}</td></tr>`).join("");
  return `<p class="plabel">${tl("bk.routePrice")} · ${tl("rt."+rate.id)}</p><table class="pbox">${rows}</table>
    <p class="pnote">${R.k === "r10" ? tl("bk.cityNote") + " " : ""}${tl("bk.perVeh")}.</p>`;
}
function routeBookHref(R){ return bkLink("route=" + R.slug); }

/* ---- Tour details from the original site ---- */
function tourDetails(T){
  const D = (window.TOUR_DATA || {})[T.slug];
  if (!D) return null;
  const lang = D[current] ? current : "en", X = D[lang];
  const list = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  return `<section class="ti">
    <h2>${tl("ti.h")}</h2>${lang !== current && tl("bk.enOnly") ? `<p class="note" lang="en">${tl("bk.enOnly")}</p>` : ""}
    <div lang="${HTML_LANG[lang]}">
    <p class="ti-intro">${esc(X.intro)}</p>
    <h3>${tl("ti.sched")}</h3>${TOUR_PRICE[T.slug] ? `<p class="ti-flex">${tl("bk.flex")} <a href="${tourBookHref(T)}">${tl("bk.flexBtn")} →</a></p>` : ""}<ol class="sched">${X.schedule.map(s => `<li><time>${esc(s.time)}</time><span>${esc(s.text)}</span></li>`).join("")}</ol>
    ${X.note ? `<p class="note">${esc(X.note)}</p>` : ""}
    <div class="ti-cols"><div><h3>${tl("ti.incl")}</h3>${list(X.included)}</div><div><h3>${tl("ti.excl")}</h3>${list(X.excluded)}</div></div>
    ${X.child ? `<h3>${tl("bk.child.h")}</h3><p>${esc(X.child)}</p>` : ""}
    <h3>${tl("bk.cond.h")}</h3><p>${esc(X.cond)}</p>${X.pnote && X.pnote !== X.cond ? `<p class="note">${esc(X.pnote)}</p>` : ""}
    </div></section>`;
}

/* ---- Car price list page ---- */
function pageRates(){
  const table = sec => `<h2 class="rt-h">${tl("rt.s"+sec)}</h2>
    <table class="rates"><thead><tr><th scope="col">${tl("rt.route")}</th>${SEATS.map(s => `<th scope="col">${tl("rt.c"+s)}</th>`).join("")}<th><span class="vh">${tl("rt.book")}</span></th></tr></thead>
    <tbody>${RATES.filter(r => r.sec === sec).map(r => `<tr><th scope="row">${tl("rt."+r.id)}</th>${r.p.map((p, i) => `<td data-label="${tl("rt.c"+SEATS[i])}">${vnd(p)}</td>`).join("")}<td><a class="btn btn-ghost btn-sm" href="${bkLink("rate=" + r.id)}">${tl("rt.book")}</a></td></tr>`).join("")}</tbody></table>`;
  view.innerHTML = `<div class="list-hero" style="--img:url('${OWNP("transitb_1")}')"><div class="wrap">${backLink()}<h1>${tl("rt.title")}</h1><p>${tl("rt.lede")}</p></div></div>
  <section class="view-sec"><div class="wrap rt-wrap">${table(1)}${table(2)}<p class="rt-note">${tl("rt.note")}</p>
    <p class="rt-cta"><a class="btn btn-gold" href="${bkLink("type=car")}">${tl("bk.online")}</a> <a class="btn btn-ghost" href="${link("routes")}">${tl("ui.allRoutes")}</a></p></div></section>`;
}

/* ---- Booking page ---- */
const DRAFT = "stBookingDraft";
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k) || "null"); } catch(e){ return null; } },
                set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} },
                del(k){ try { localStorage.removeItem(k); } catch(e){} } };
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const PLACES = ["linhung","marble","hanmarket","dncity","mykhe","hoian","thanhha","baymau","bana","thantai","haivan","imperial","thienmu","khaidinh"];

function pageBook(){
  const q = new URLSearchParams(location.search);
  const f = (name, label, input, cls) => `<div class="f ${cls || ""}"><label for="bk-${name}">${tl(label)}</label>${input}</div>`;
  const inp = (name, type, extra) => `<input id="bk-${name}" name="${name}" type="${type}" ${extra || ""}>`;
  const num = (name, min, val) => inp(name, "number", `min="${min}" max="60" step="1" value="${val}" inputmode="numeric"`);
  const sel = (name, opts, extra) => `<select id="bk-${name}" name="${name}" ${extra || ""}>${opts}</select>`;
  const opt = (v, label) => `<option value="${v}">${esc(label)}</option>`;
  const choose = `<option value="">${tl("bk.choose")}</option>`;
  const dayTours = TOURS.filter(T => T.kind === "day"), privTours = TOURS.filter(T => T.kind === "private" && TOUR_PRICE[T.slug]);
  const types = ["car","day","priv","custom"];

  view.innerHTML = `<div class="list-hero bk-hero" style="--img:url('${UNS("1693282815001-0471e68d3bc0")}')"><div class="wrap">${backLink()}<h1>${tl("bk.title")}</h1><p>${tl("bk.lede")}</p></div></div>
  <section class="view-sec"><div class="wrap bk">
  <form id="bk-form" class="bk-form" novalidate>
    <fieldset class="bk-sec"><legend><span class="bk-n">1</span>${tl("bk.h1")}</legend>
      <div class="bk-types">${types.map(k => `<label class="bk-type"><input type="radio" name="type" value="${k}"><b>${tl("bk.t."+k)}</b><span>${tl("bk.t."+k+".d")}</span></label>`).join("")}</div>
    </fieldset>
    <fieldset class="bk-sec"><legend><span class="bk-n">2</span>${tl("bk.h2")}</legend>
      <p class="bk-pick">${tl("bk.h1")}</p>
      <fieldset class="bk-g" data-g="car" hidden><legend class="vh">${tl("bk.t.car")}</legend><div class="bk-grid">
        ${f("c_rate", "bk.service", sel("c_rate", choose + [1,2].map(s => `<optgroup label="${esc(tl("rt.s"+s))}">${RATES.filter(r => r.sec === s).map(r => opt(r.id, tl("rt."+r.id))).join("")}</optgroup>`).join("") + opt("other", tl("bk.other")), "required"), "wide")}
        ${f("c_other", "bk.otherRoute", inp("c_other", "text", 'maxlength="200"'), "wide bk-other")}
        <div class="f wide"><span class="lbl" id="bk-veh-l">${tl("bk.vehicle")}</span><div class="bk-veh" role="radiogroup" aria-labelledby="bk-veh-l">${SEATS.map(s => `<label><input type="radio" name="c_seats" value="${s}"${s === 4 ? " checked" : ""}><b>${tl("bk.seats").replace("{n}", s)}</b><span class="vp" data-s="${s}"></span></label>`).join("")}</div></div>
        ${f("c_date", "bk.date", inp("c_date", "date", `required min="${today()}"`))}
        ${f("c_time", "bk.time", inp("c_time", "time", "required"))}
        ${f("c_pickup", "bk.pickup", inp("c_pickup", "text", 'required maxlength="200" autocomplete="off"'), "wide")}
        ${f("c_dropoff", "bk.dropoff", inp("c_dropoff", "text", 'required maxlength="200" autocomplete="off"'), "wide")}
        ${f("c_flight", "bk.flight", inp("c_flight", "text", 'maxlength="20"'))}
        ${f("c_pax", "bk.pax", num("c_pax", 1, 2))}
        ${f("c_bags", "bk.bags", num("c_bags", 0, 2))}
      </div></fieldset>
      <fieldset class="bk-g" data-g="day" hidden><legend class="vh">${tl("bk.t.day")}</legend><div class="bk-grid">
        ${f("d_tour", "bk.tour", sel("d_tour", choose + dayTours.map(T => opt(T.slug, tTitle(T))).join(""), "required"), "wide")}
        <div class="f wide bk-pk"><span class="lbl" id="bk-pk-l">${tl("bk.package")}</span><div class="bk-veh" role="radiogroup" aria-labelledby="bk-pk-l">${["premium","standard"].map((k, i) => `<label><input type="radio" name="d_pk" value="${k}"${i ? "" : " checked"}><b>${tl("bk.pk."+k)}</b><span>${vnd(TOUR_PRICE["nui-than-tai-tour"].pk[k].a)}</span></label>`).join("")}</div></div>
        ${f("d_date", "bk.date", inp("d_date", "date", `required min="${today()}"`))}
        ${f("d_time", "bk.time", inp("d_time", "time", 'required step="300"'))}
        <p class="note wide bk-shared" hidden>${tl("bk.shared")}</p>
        <div class="f wide bk-stays" data-p="d"></div>
        <div class="wide bk-plan" aria-live="polite"></div>
        ${f("d_adults", "bk.adults", num("d_adults", 1, 2))}
        ${f("d_children", "bk.children", num("d_children", 0, 0))}
        ${f("d_infants", "bk.infants", num("d_infants", 0, 0))}
        <p class="note wide">${tl("bk.childHelp")}</p>
        ${f("d_hotel", "bk.hotel", inp("d_hotel", "text", 'required maxlength="200"'), "wide")}
      </div></fieldset>
      <fieldset class="bk-g" data-g="priv" hidden><legend class="vh">${tl("bk.t.priv")}</legend><div class="bk-grid">
        ${f("p_tour", "bk.tour", sel("p_tour", choose + privTours.map(T => opt(T.slug, tTitle(T))).join(""), "required"), "wide")}
        ${f("p_date", "bk.c.start", inp("p_date", "date", `required min="${today()}"`))}
        ${f("p_time", "bk.daily", inp("p_time", "time", 'required step="300" value="08:00"'))}
        <div class="f wide bk-stays" data-p="p"></div>
        ${f("p_adults", "bk.adults", num("p_adults", 1, 4))}
        ${f("p_children", "bk.children", num("p_children", 0, 0))}
        ${f("p_infants", "bk.infants", num("p_infants", 0, 0))}
        <p class="note wide bk-min4">${tl("bk.min4")}</p>
        <p class="note wide">${tl("bk.childHelp")}</p>
        ${f("p_arrive", "bk.arrive", inp("p_arrive", "text", 'maxlength="200"'), "wide")}
      </div></fieldset>
      <fieldset class="bk-g" data-g="custom" hidden><legend class="vh">${tl("bk.t.custom")}</legend><div class="bk-grid">
        ${f("x_kind", "bk.c.kind", sel("x_kind", ["honey","multi","day","other"].map(k => opt(k, tl("bk.c."+k))).join("")), "wide")}
        ${f("x_start", "bk.c.start", inp("x_start", "date", `required min="${today()}"`))}
        ${f("x_end", "bk.c.end", inp("x_end", "date", `min="${today()}"`))}
        ${f("x_adults", "bk.adults", num("x_adults", 1, 2))}
        ${f("x_children", "bk.children", num("x_children", 0, 0))}
        <fieldset class="f wide bk-places"><legend class="lbl">${tl("bk.c.places")}</legend><div>${PLACES.map(k => `<label><input type="checkbox" name="x_places" value="${k}"><span>${esc(lmName(k))}</span></label>`).join("")}</div></fieldset>
        ${f("x_hotel", "bk.c.hotelLvl", sel("x_hotel", ["h3","h4","h5","h0"].map(k => opt(k, tl("bk.c."+k))).join("")))}
        ${f("x_budget", "bk.c.budget", inp("x_budget", "text", 'maxlength="60"'))}
      </div></fieldset>
    </fieldset>
    <fieldset class="bk-sec"><legend><span class="bk-n">3</span>${tl("bk.h3")}</legend><div class="bk-grid">
      ${f("name", "bk.name", inp("name", "text", 'required maxlength="100" autocomplete="name"'), "wide")}
      ${f("email", "bk.email", inp("email", "email", 'required maxlength="120" autocomplete="email"'))}
      ${f("wa", "bk.wa", inp("wa", "tel", 'required maxlength="25" autocomplete="tel" placeholder="+84 931 056 777"'))}
      ${f("lang", "bk.lang", sel("lang", Object.keys(LANG_NAMES).map(l => `<option value="${l}"${l === current ? " selected" : ""}>${LANG_NAMES[l]}</option>`).join("")))}
      ${f("notes", "bk.notes", `<textarea id="bk-notes" name="notes" rows="3" maxlength="1000"></textarea>`, "wide")}
      <div class="f wide bk-hp" aria-hidden="true"><label for="bk-company">Company</label><input id="bk-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="bk-consent wide"><input type="checkbox" id="bk-consent" name="consent" required><div><label for="bk-consent">${tl("bk.consent")}</label> <a href="${link("privacy")}" target="_blank" rel="noopener">${tl("f.privacy")}</a></div></div>
    </div></fieldset>
    <div class="bk-send"><p class="bk-total-inline" aria-hidden="true"></p><button class="btn btn-gold" type="submit">${tl("bk.submit")}</button><p class="note">${tl("bk.sumNote")}</p></div>
  </form>
  <div class="bk-sum" aria-live="polite"></div>
  </div></section>`;

  const form = view.querySelector("#bk-form"), sum = view.querySelector(".bk-sum");
  const val = n => { const el = form.elements[n]; return el ? (el.value || "").trim() : ""; };
  const int = n => Math.max(0, parseInt(val(n), 10) || 0);
  const type = () => (form.querySelector('input[name="type"]:checked') || {}).value || "";
  const groups = form.querySelectorAll(".bk-g");

  /* restore a draft, then apply ?tour= / ?route= / ?rate= / ?type= from the link */
  const draft = store.get(DRAFT);
  if (draft) Object.entries(draft).forEach(([k, v]) => {
    const els = form.querySelectorAll(`[name="${k}"]`);
    els.forEach(el => { if (el.type === "radio" || el.type === "checkbox") el.checked = [].concat(v).includes(el.value); else if (k !== "company") el.value = v; });
  });
  const setType = k => { const r = form.querySelector(`input[name="type"][value="${k}"]`); if (r) r.checked = true; };
  const setSeats = s => { const r = form.querySelector(`input[name="c_seats"][value="${s}"]`); if (r) r.checked = true; };
  const qt = q.get("tour"), qr = q.get("route"), qrate = q.get("rate"), qtype = q.get("type");
  if (qt && TOUR_PRICE[qt] !== undefined){
    const T = TOURS.find(x => x.slug === qt);
    if (T && TOUR_PRICE[qt] === null){ setType("custom"); form.elements.x_kind.value = "honey"; }
    else if (T){
      const pre = T.kind === "day" ? "d" : "p";
      setType(T.kind === "day" ? "day" : "priv");
      if (draft && draft[pre + "_tour"] !== qt){          // a different tour than the saved draft: start from its suggested times
        form.elements[pre + "_time"].value = "";
        Object.keys(draft).forEach(k => { if (k.startsWith(pre + "_stay_")) delete draft[k]; });
      }
      form.elements[pre + "_tour"].value = qt;
    }
  } else if (qr){
    const R = ROUTES.find(x => x.slug === qr);
    if (R){ setType("car"); const m = ROUTE_RATE[R.k];
      form.elements.c_rate.value = m ? m[0] : "other"; if (!m) form.elements.c_other.value = t(R.k + ".t", current);
      if (m && m[1]) setSeats(m[1]);
      const ends = { dad:"pl.dad", dnhotel:"pl.danang", hoianhotel:"pl.hoian", bana:"pl.bana", imperial:"pl.hue" };
      const a = R.stops[0], b = R.stops[R.stops.length - 1];
      if (!form.elements.c_pickup.value && ends[a]) form.elements.c_pickup.value = tl(ends[a]);
      if (!form.elements.c_dropoff.value && ends[b] && b !== a) form.elements.c_dropoff.value = tl(ends[b]);
    }
  } else if (qrate && RATES.some(r => r.id === qrate)){ setType("car"); form.elements.c_rate.value = qrate; }
  else if (qtype && types.includes(qtype)){ setType(qtype); if (q.get("kind")) form.elements.x_kind.value = q.get("kind"); }

  /* time at each stop: one select per stop, rebuilt when the tour changes */
  const stayOf = (pre, slug) => { const T = TOURS.find(x => x.slug === slug); if (!T) return [];
    const ks = T.stops.filter(k => !PICKUP_PTS.has(k)); if (pre === "d" && TOUR_PRICE[slug]) ks.push("_lunch");
    return ks.map(k => { const el = form.elements[`${pre}_stay_${k}`]; return [k, el ? +el.value : defStay(k)]; }); };
  function renderStays(pre){
    const box = form.querySelector(`.bk-stays[data-p="${pre}"]`), slug = val(pre + "_tour");
    if (box.dataset.slug === slug) return;
    const keep = {}; box.querySelectorAll("select").forEach(el => keep[el.name] = el.value);
    box.dataset.slug = slug;
    const T = TOURS.find(x => x.slug === slug);
    if (!T){ box.innerHTML = ""; return; }
    const rows = stayOf(pre, slug).map(([k]) => {
      const name = `${pre}_stay_${k}`, v = +(keep[name] || (draft && draft[name]) || defStay(k));
      const opts = (STAY_OPTS.includes(v) ? STAY_OPTS : STAY_OPTS.concat(v).sort((a, b) => a - b))
        .map(m => `<option value="${m}"${m === v ? " selected" : ""}>${m ? fmtDur(m, current) : tl(k === "_lunch" ? "bk.noLunch" : "bk.skip")}</option>`).join("");
      return `<div class="bk-stay"><label for="bk-${name}">${k === "_lunch" ? tl("bk.lunch") : esc(lmName(k))}</label><select id="bk-${name}" name="${name}">${opts}</select></div>`;
    }).join("");
    box.innerHTML = `<span class="lbl">${tl("bk.stays.h")}</span><p class="note">${tl("bk.stays.p")}</p><div class="bk-stay-list">${rows}</div>`;
  }
  function renderPlan(){
    const box = form.querySelector(".bk-plan"), slug = val("d_tour");
    const plan = planDay(slug, val("d_time"), stayOf("d", slug));
    if (!plan){ box.innerHTML = ""; return; }
    box.innerHTML = `<h2>${tl("bk.plan.h")}</h2><ol class="bk-tl">${plan.rows.map(r => r.kind === "drive"
      ? `<li class="drv"><span></span><span>${tl("bk.plan.drive").replace("{m}", fmtDur(r.t1 - r.t0, current))}</span></li>`
      : `<li class="tl-${r.kind}"><time>${hhmm(r.t0)}${r.t1 !== r.t0 ? "–" + hhmm(r.t1) : ""}</time><span>${esc(planLabel(r, current))}</span></li>`).join("")}</ol>
      <p class="bk-tl-total">${tl("bk.plan.total").replace("{t}", fmtDur(plan.end - plan.start, current))}</p>
      <p class="note">${tl("bk.plan.note")}</p>`;
  }
  loadRoads().then(() => { if (view.contains(form)) renderSummary(); });

  /* everything shown on the summary and in the messages */
  function compute(lang){
    const L = k => t(k, lang), k = type(), lines = [];
    let total = null, note = "", warn = "";
    const add = (label, v) => { if (v !== "" && v !== null && v !== undefined) lines.push([L(label), String(v)]); };
    const tourName = slug => { const T = TOURS.find(x => x.slug === slug); return T ? (T.title || L(T.k + ".t")) : ""; };
    if (k) add("bk.trip", L("bk.t." + k));
    if (k === "car"){
      const id = val("c_rate"), seats = +((form.querySelector('input[name="c_seats"]:checked') || {}).value || 4);
      const rate = RATES.find(r => r.id === id);
      add("bk.service", id === "other" ? L("bk.other") + ": " + val("c_other") : rate ? L("rt." + id) : "");
      add("bk.vehicle", L("bk.seats").replace("{n}", seats));
      add("bk.date", val("c_date")); add("bk.time", val("c_time")); add("bk.flight", val("c_flight"));
      add("bk.pickup", val("c_pickup")); add("bk.dropoff", val("c_dropoff"));
      add("bk.pax", int("c_pax")); add("bk.bags", int("c_bags"));
      if (rate){ total = rate.p[SEATS.indexOf(seats)]; note = L("bk.perVeh"); if (id === "rental") note = L("bk.cityNote") + " " + note; }
    } else if (k === "day"){
      const slug = val("d_tour"), P = TOUR_PRICE[slug], a = int("d_adults"), c = int("d_children");
      add("bk.tour", tourName(slug));
      let pa = P && P.a, pc = P && P.c;
      if (P && P.pk){ const pk = (form.querySelector('input[name="d_pk"]:checked') || {}).value || "premium"; add("bk.package", L("bk.pk." + pk)); pa = P.pk[pk].a; pc = P.pk[pk].c; }
      add("bk.date", val("d_date")); add("bk.time", val("d_time"));
      const plan = planDay(slug, val("d_time"), stayOf("d", slug));
      if (plan) add("bk.plan.h", plan.rows.map(r => r.kind === "drive" ? null : `${hhmm(r.t0)}${r.t1 !== r.t0 ? "–" + hhmm(r.t1) : ""} ${planLabel(r, lang)}`).filter(Boolean).join("\n") + "\n" + t("bk.plan.total", lang).replace("{t}", fmtDur(plan.end - plan.start, lang)));
      add("bk.adults", a); add("bk.children", c); if (int("d_infants")) add("bk.infants", int("d_infants"));
      add("bk.hotel", val("d_hotel"));
      if (P){
        const sumOf = (x, n) => Array.isArray(x) ? x.map(v => v * n) : x * n;
        const ta = sumOf(pa, a), tc = sumOf(pc, c);
        total = Array.isArray(ta) ? [ta[0] + tc[0], ta[1] + tc[1]] : ta + tc;
        note = `${a} × ${vnd(pa)}` + (c ? ` + ${c} × ${vnd(pc)}` : "");
      }
    } else if (k === "priv"){
      const slug = val("p_tour"), P = TOUR_PRICE[slug], a = int("p_adults"), c = int("p_children");
      add("bk.tour", tourName(slug)); add("bk.c.start", val("p_date")); add("bk.daily", val("p_time"));
      const st = stayOf("p", slug);
      if (st.length) add("bk.stays.h", st.map(([k, m]) => `${t(LM[k][2], lang)}: ${m ? fmtDur(m, lang) : t("bk.skip", lang)}`).join("\n"));
      add("bk.adults", a); add("bk.children", c);
      if (int("p_infants")) add("bk.infants", int("p_infants"));
      add("bk.arrive", val("p_arrive"));
      if (P){
        if (a >= P.min){ total = P.a * a + P.c * c; note = `${a} × ${vnd(P.a)}` + (c ? ` + ${c} × ${vnd(P.c)}` : ""); }
        else warn = L("bk.min4");
      }
    } else if (k === "custom"){
      add("bk.c.kind", L("bk.c." + val("x_kind")));
      add("bk.dates", [val("x_start"), val("x_end")].filter(Boolean).join(" → "));
      add("bk.adults", int("x_adults")); add("bk.children", int("x_children"));
      add("bk.c.places", [...form.querySelectorAll('input[name="x_places"]:checked')].map(el => t(LM[el.value][2], lang)).join(", "));
      add("bk.c.hotelLvl", L("bk.c." + val("x_hotel"))); add("bk.c.budget", val("x_budget"));
    }
    return { lines, total, note, warn, priced: total !== null };
  }

  function renderSummary(){
    const k = type();
    groups.forEach(g => { const on = g.dataset.g === k; g.hidden = !on; g.disabled = !on; });
    form.querySelector(".bk-pick").hidden = !!k;
    form.querySelector(".bk-other").hidden = val("c_rate") !== "other";
    form.elements.c_other.required = val("c_rate") === "other";
    form.querySelector(".bk-pk").hidden = val("d_tour") !== "nui-than-tai-tour";
    form.querySelector(".bk-shared").hidden = val("d_tour") !== "ba-na-hills-tour-ghep";
    ["d", "p"].forEach(pre => {
      const slug = val(pre + "_tour"), tm = form.elements[pre + "_time"];
      if (slug && tm.dataset.slug !== slug && (!tm.value || tm.dataset.auto)){ tm.value = PICKUP_TIME[slug] || "08:00"; tm.dataset.auto = "1"; }
      tm.dataset.slug = slug; renderStays(pre);
    });
    renderPlan();
    const P = TOUR_PRICE[val("p_tour")];
    form.querySelector(".bk-min4").classList.toggle("warn", !!(P && int("p_adults") < P.min));
    const rate = RATES.find(r => r.id === val("c_rate"));
    form.querySelectorAll(".bk-veh .vp").forEach(el => { el.textContent = rate ? vnd(rate.p[SEATS.indexOf(+el.dataset.s)]) : ""; });
    form.querySelectorAll(".bk-type").forEach(l => l.classList.toggle("on", l.querySelector("input").checked));
    const C = compute(current);
    const totalHTML = C.priced ? `<b>${vnd(C.total)}</b>` : `<b>${tl("bk.quoteOnly")}</b>`;
    sum.innerHTML = `<h2>${tl("bk.sum")}</h2>${C.lines.length ? `<dl>${C.lines.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>` : `<p class="note">${tl("bk.h1")}</p>`}
      <div class="bk-total"><span>${tl("bk.est")}</span>${totalHTML}${C.note ? `<small>${esc(C.note)}</small>` : ""}</div>
      ${C.warn ? `<p class="bk-warn">${esc(C.warn)}</p>` : ""}<p class="note">${tl("bk.sumNote")}</p>
      <p class="bk-help"><a href="${link("rates")}">${tl("rt.link")}</a> · <a href="tel:+84931056777">${PHONE}</a></p>`;
    view.querySelector(".bk-total-inline").innerHTML = k ? `${tl("bk.est")}: ${totalHTML}` : "";
  }
  function saveDraft(){
    const d = {};
    [...form.elements].forEach(el => {
      if (!el.name || el.name === "company" || el.name === "consent") return;
      if (el.type === "radio"){ if (el.checked) d[el.name] = el.value; }
      else if (el.type === "checkbox"){ if (el.checked) (d[el.name] = d[el.name] || []).push(el.value); }
      else if (el.tagName !== "FIELDSET") d[el.name] = el.value;
    });
    store.set(DRAFT, d);
  }
  ["d_time", "p_time"].forEach(n => form.elements[n].addEventListener("input", e => delete e.target.dataset.auto));
  form.addEventListener("input", () => { renderSummary(); saveDraft(); });
  form.addEventListener("change", () => { renderSummary(); saveDraft(); });
  renderSummary();

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const wa = form.elements.wa;
    const digits = val("wa").replace(/[^\d]/g, "");
    wa.setCustomValidity(digits.length >= 8 && digits.length <= 15 ? "" : tl("bk.badWa"));
    if (!type()){ form.querySelector('input[name="type"]').focus(); form.querySelector(".bk-types").classList.add("err"); return; }
    if (!form.reportValidity()) return;
    if (val("company")){ showDone(form, "ST-" + Date.now().toString(36).toUpperCase(), "skipped"); return; }   // spam bot
    const btn = form.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = tl("bk.sending");
    const ref = "ST-" + today().slice(2).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    let status = "none";
    const cfg = window.BOOKING_CONFIG || {}, ej = cfg.emailjs || {};
    if (ej.publicKey && ej.serviceId && ej.templateId){
      const send = (to, name, replyTo, lang, head) => fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ service_id: ej.serviceId, template_id: ej.templateId, user_id: ej.publicKey,
          template_params: { to_email: to, to_name: name, reply_to: replyTo, reference: ref,
            subject: t("bk.mailSubj", lang).replace("{ref}", ref) + " · Sơn Trà Tourist", message: buildText(ref, lang, head) } })
      }).then(r => { if (!r.ok) throw new Error(r.status); });
      try {
        await Promise.all([
          send(val("email"), val("name"), cfg.hostEmail || "", val("lang") || current, true),
          send(cfg.hostEmail, "Sơn Trà Tourist", val("email"), "en", false)
        ]);
        status = "sent";
      } catch(err){ status = "failed"; }
    }
    // keep a copy on this device so the assistant can find the trip later
    try {
      const k = ({car:"c", day:"d", priv:"p", custom:"x"})[type()] || "c";
      const list = store.get("stTrips") || [];
      list.unshift({ ref, type: type(), date: val(k === "x" ? "x_start" : k + "_date"), time: val(k + "_time"), name: val("name"), lang: val("lang") || current, wa: val("wa"), created: Date.now(), text: buildText(ref, "en", false) });
      store.set("stTrips", list.slice(0, 10));
    } catch(err){}
    // send the booking to the live trip tracker (Supabase), if connected
    try {
      const be = window.ST_BACKEND || {};
      if (be.url && be.anonKey){
        const k = ({car:"c", day:"d", priv:"p", custom:"x"})[type()] || "c";
        fetch(be.url.replace(/\/$/, "") + "/rest/v1/rpc/st_create_booking", {
          method: "POST", keepalive: true,
          headers: { "Content-Type": "application/json", apikey: be.anonKey, Authorization: "Bearer " + be.anonKey },
          body: JSON.stringify({ p_ref: ref, p_type: type(), p_date: val(k === "x" ? "x_start" : k + "_date"), p_time: val(k + "_time"),
            p_name: val("name"), p_email: val("email"), p_wa: val("wa"), p_lang: val("lang") || current, p_summary: buildText(ref, "en", false) })
        }).catch(() => {});
      }
    } catch(err){}
    showDone(form, ref, status);
  });

  /* plain-text booking, in one language. head = the guest's own copy */
  function buildText(ref, lang, own){
    const C = compute(lang), L = k => t(k, lang);
    const out = [own ? L("bk.copyHead") : "New booking request from the website", L("bk.done.ref") + ": " + ref, ""];
    C.lines.forEach(([a, b]) => out.push(a + ": " + b));
    out.push(L("bk.est") + ": " + (C.priced ? vnd(C.total) + (C.note ? " (" + C.note + ")" : "") : L("bk.quoteOnly")));
    if (C.warn) out.push(C.warn);
    out.push("", L("bk.name") + ": " + val("name"), L("bk.email") + ": " + val("email"), L("bk.wa") + ": " + val("wa"), L("bk.lang") + ": " + (LANG_NAMES[val("lang")] || ""));
    if (val("notes")) out.push(L("bk.notes") + ": " + val("notes"));
    out.push("", L("bk.sumNote"));
    return out.join("\n");
  }

  function showDone(form, ref, status){
    const cfg = window.BOOKING_CONFIG || {}, host = (cfg.hostWhatsApp || "84931056777").replace(/\D/g, "");
    const lang = val("lang") || current, hostText = buildText(ref, "en", false), ownText = buildText(ref, lang, true);
    const self = val("wa").replace(/\D/g, ""), subj = t("bk.mailSubj", lang).replace("{ref}", ref);
    const msg = status === "sent" ? tl("bk.done.mail").replace("{email}", esc(val("email"))) : status === "failed" ? tl("bk.done.mailfail") : tl("bk.done.nomail");
    store.del(DRAFT);
    view.querySelector(".bk").innerHTML = `<div class="bk-done">
      <p class="bk-ok" aria-hidden="true">✓</p><h2 tabindex="-1">${tl("bk.done.h")}</h2>
      <p class="bk-ref">${tl("bk.done.ref")}: <b>${ref}</b></p>
      <p>${msg}</p><p class="note">${tl("bk.done.next")}</p>
      <div class="bk-actions">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${host}?text=${encodeURIComponent(hostText)}"><img src="${ICON.whatsapp}" alt="" width="20" height="20">${tl("bk.done.wa")}</a>
        ${self ? `<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://wa.me/${self}?text=${encodeURIComponent(ownText)}"><img src="${ICON.whatsapp}" alt="" width="20" height="20">${tl("bk.done.self")}</a>` : ""}
        ${status !== "sent" ? `<a class="btn btn-ghost" href="mailto:${esc(val("email"))}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(ownText)}">✉ ${tl("bk.done.emailme")}</a>
        <a class="btn btn-ghost" href="mailto:${esc(cfg.hostEmail || "sontratourist.dn@gmail.com")}?subject=${encodeURIComponent("Booking request " + ref)}&body=${encodeURIComponent(hostText)}">✉ ${tl("bk.done.emailhost")}</a>` : ""}
        <button class="btn btn-ghost bk-copy" type="button">${tl("bk.done.copy")}</button>
      </div>
      <pre class="bk-text">${esc(ownText)}</pre>
      <p><a class="more" href="${link("book")}">${tl("bk.done.new")}</a></p></div>`;
    const done = view.querySelector(".bk-done");
    done.querySelector(".bk-copy").onclick = e => { navigator.clipboard && navigator.clipboard.writeText(ownText).then(() => { e.target.textContent = tl("bk.done.copied"); }); };
    done.querySelector("h2").focus(); window.scrollTo(0, view.querySelector(".bk").offsetTop - 90);
  }
}


/* ---- Pickup time and time at each stop ---- */
/* Suggested pickup times and stays, taken from the sample schedules on sontratourist.com */
const PICKUP_TIME = { "da-nang-city-tour":"08:00", "hoi-an-city-tour":"08:00", "hue-city-tour":"07:00", "ba-na-hills-tour-ghep":"07:30", "nui-than-tai-tour":"08:00" };
const STAY = { linhung:60, marble:90, hanmarket:60, dncity:15, mykhe:60, thanhha:60, baymau:75, hoian:150, haivan:30, lapan:30,
  imperial:120, thienmu:45, khaidinh:75, banacable:30, golden:60, gardens:60, french:90, bana:360, thantai:300, _lunch:60 };
const STAY_OPTS = [0, 15, 30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 360, 420];
const PICKUP_PTS = new Set(["dad", "dnhotel", "hoianhotel"]);
const SUMMIT = new Set(["bana", "golden", "gardens", "french"]);
const defStay = k => STAY[k] || 60;
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const fmtDur = (min, lang) => { const h = Math.floor(min / 60), m = min % 60;
  return [h ? t("bk.dur.h", lang).replace("{h}", h) : "", m ? t("bk.dur.m", lang).replace("{m}", m) : ""].filter(Boolean).join(" ") || t("bk.dur.m", lang).replace("{m}", 0); };
const planLabel = (r, lang) => r.kind === "pick" ? t("bk.plan.pickup", lang) : r.kind === "back" ? t("bk.plan.back", lang) : r.k === "_lunch" ? t("bk.lunch", lang) : t(LM[r.k][2], lang);

/* drive times from the real road lines in roads.json (also used by the maps) */
let ROADS = null, roadsP = null;
function loadRoads(){
  if (!roadsP) roadsP = fetch((window.SITE ? SITE.base : "") + "assets/roads.json").then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => ROADS = j);
  return roadsP;
}
const kmBetween = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b[1] - a[1]) * r, dLo = (b[0] - a[0]) * r;
  const x = Math.sin(dLa / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const driveMin = km => km / (km > 20 ? 45 : 28) * 60;
function legMin(a, b){
  if (a === b) return 0;
  if (SUMMIT.has(a) && SUMMIT.has(b)) return 10;                                   // walk at the top
  if (SUMMIT.has(a)) return 20 + legMin("banacable", b);                          // cable car down
  if (SUMMIT.has(b) && a !== "banacable") return legMin(a, "banacable") + 20;     // cable car up
  if (a === "banacable" && SUMMIT.has(b)) return 20;
  const leg = ROADS && (ROADS[a + ">" + b] || ROADS[b + ">" + a]);
  let km;
  if (leg){ km = 0; leg.forEach(([kind, pts]) => { for (let i = 1; i < pts.length; i++) km += kmBetween(pts[i - 1], pts[i]); }); }
  else km = kmBetween([LM[a][1], LM[a][0]], [LM[b][1], LM[b][0]]) * 1.35;
  return Math.max(5, Math.ceil(driveMin(km) / 5) * 5);
}
/* a day: pickup at the hotel, drive, stay, ..., lunch around midday, drive back */
function planDay(slug, time, stays){
  const T = TOURS.find(x => x.slug === slug);
  if (!T || T.kind !== "day" || !/^\d\d:\d\d$/.test(time || "")) return null;
  const start = +time.slice(0, 2) * 60 + +time.slice(3), home = T.stops[0] === "hoianhotel" ? "hoianhotel" : "dnhotel";
  const lunch = (stays.find(([k]) => k === "_lunch") || [0, 0])[1];
  const rows = [{ kind:"pick", t0:start, t1:start }];
  let now = start, at = home, lunched = !lunch;
  const eat = () => { rows.push({ kind:"stop", k:"_lunch", t0:now, t1:now + lunch }); now += lunch; lunched = true; };
  stays.filter(([k, m]) => k !== "_lunch" && m > 0).forEach(([k, m]) => {
    const d = legMin(at, k); if (d){ rows.push({ kind:"drive", t0:now, t1:now + d }); now += d; }
    rows.push({ kind:"stop", k, t0:now, t1:now + m }); now += m; at = k;
    if (!lunched && now >= 690) eat();
  });
  if (!lunched) eat();
  const d = legMin(at, home); if (d){ rows.push({ kind:"drive", t0:now, t1:now + d }); now += d; }
  rows.push({ kind:"back", t0:now, t1:now });
  return { rows, start, end: now };
}

const BK_MORE = {
en: { "bk.stays.h":"Time at each stop", "bk.stays.p":"Choose how long you want at each place, or skip it. Your day plan updates as you choose.",
  "bk.skip":"Skip this stop", "bk.noLunch":"No lunch stop", "bk.lunch":"Lunch", "bk.plan.h":"Your day plan", "bk.plan.pickup":"Pickup at your hotel",
  "bk.plan.drive":"Drive about {m}", "bk.plan.back":"Back at your hotel", "bk.plan.total":"Total time: {t}",
  "bk.plan.note":"Times are estimates for normal traffic. Sơn Trà Tourist confirms the final schedule, and any change to the price, before your trip.",
  "bk.shared":"This is a shared tour: your pickup time and stop times are a request. The group schedule is confirmed by the operator.",
  "bk.daily":"Daily pickup time", "bk.dur.h":"{h} h", "bk.dur.m":"{m} min",
  "bk.flex":"Sample times. When you book, you choose your pickup time and how long to spend at each stop.", "bk.flexBtn":"Plan my day" },
vi: { "bk.stays.h":"Thời gian tại mỗi điểm", "bk.stays.p":"Chọn thời gian bạn muốn ở mỗi điểm, hoặc bỏ qua. Lịch trình trong ngày cập nhật theo lựa chọn của bạn.",
  "bk.skip":"Bỏ qua điểm này", "bk.noLunch":"Không dừng ăn trưa", "bk.lunch":"Ăn trưa", "bk.plan.h":"Lịch trình trong ngày của bạn", "bk.plan.pickup":"Đón tại khách sạn",
  "bk.plan.drive":"Di chuyển khoảng {m}", "bk.plan.back":"Về đến khách sạn", "bk.plan.total":"Tổng thời gian: {t}",
  "bk.plan.note":"Thời gian là ước tính khi giao thông bình thường. Sơn Trà Tourist xác nhận lịch trình cuối cùng và mọi thay đổi về giá trước chuyến đi.",
  "bk.shared":"Đây là tour ghép: giờ đón và thời gian tại mỗi điểm là yêu cầu của bạn. Lịch trình của đoàn do công ty xác nhận.",
  "bk.daily":"Giờ đón mỗi ngày", "bk.dur.h":"{h} giờ", "bk.dur.m":"{m} phút",
  "bk.flex":"Giờ tham khảo. Khi đặt tour, bạn tự chọn giờ đón và thời gian ở mỗi điểm.", "bk.flexBtn":"Lên lịch trình của tôi" },
zh: { "bk.stays.h":"每个景点停留时间", "bk.stays.p":"选择在每个地方停留多久，或跳过该景点。行程会随您的选择更新。",
  "bk.skip":"跳过此景点", "bk.noLunch":"不安排午餐", "bk.lunch":"午餐", "bk.plan.h":"您的当日行程", "bk.plan.pickup":"酒店接您",
  "bk.plan.drive":"车程约 {m}", "bk.plan.back":"返回酒店", "bk.plan.total":"总时长：{t}",
  "bk.plan.note":"时间按正常交通估算。Sơn Trà Tourist 会在出发前确认最终行程及任何价格变动。",
  "bk.shared":"这是拼团游：您的接送时间和停留时间为需求申请，团队行程由运营方确认。",
  "bk.daily":"每日接送时间", "bk.dur.h":"{h}小时", "bk.dur.m":"{m}分钟",
  "bk.flex":"以下为参考时间。预订时您可以自选接送时间和每个景点的停留时间。", "bk.flexBtn":"规划我的行程" },
ru: { "bk.stays.h":"Время на каждой остановке", "bk.stays.p":"Выберите, сколько времени провести в каждом месте, или пропустите его. План дня обновляется сразу.",
  "bk.skip":"Пропустить", "bk.noLunch":"Без обеда", "bk.lunch":"Обед", "bk.plan.h":"Ваш план дня", "bk.plan.pickup":"Встреча у отеля",
  "bk.plan.drive":"В пути около {m}", "bk.plan.back":"Возвращение в отель", "bk.plan.total":"Всего: {t}",
  "bk.plan.note":"Время указано примерно, при обычном движении. Sơn Trà Tourist подтвердит итоговое расписание и изменение цены, если оно будет, до поездки.",
  "bk.shared":"Это групповой тур: время встречи и остановок — ваше пожелание. Расписание группы подтверждает оператор.",
  "bk.daily":"Время встречи каждый день", "bk.dur.h":"{h} ч", "bk.dur.m":"{m} мин",
  "bk.flex":"Примерное время. При бронировании вы сами выбираете время встречи и сколько пробыть на каждой остановке.", "bk.flexBtn":"Спланировать день" },
ko: { "bk.stays.h":"장소별 머무는 시간", "bk.stays.p":"장소마다 머물 시간을 고르거나 건너뛰세요. 선택하는 대로 하루 일정이 바뀝니다.",
  "bk.skip":"이 장소 건너뛰기", "bk.noLunch":"점심 없음", "bk.lunch":"점심", "bk.plan.h":"나의 하루 일정", "bk.plan.pickup":"호텔 픽업",
  "bk.plan.drive":"이동 약 {m}", "bk.plan.back":"호텔 도착", "bk.plan.total":"총 소요 시간: {t}",
  "bk.plan.note":"평소 교통 기준 예상 시간입니다. 최종 일정과 가격 변동은 출발 전에 Sơn Trà Tourist가 확정합니다.",
  "bk.shared":"조인 투어입니다. 픽업 시간과 머무는 시간은 요청 사항이며, 단체 일정은 운영사가 확정합니다.",
  "bk.daily":"매일 픽업 시간", "bk.dur.h":"{h}시간", "bk.dur.m":"{m}분",
  "bk.flex":"참고 시간입니다. 예약할 때 픽업 시간과 장소별 머무는 시간을 직접 고를 수 있습니다.", "bk.flexBtn":"내 일정 짜기" }
};
for (const l in BK_MORE) Object.assign(window.BK_I18N[l], BK_MORE[l]);
