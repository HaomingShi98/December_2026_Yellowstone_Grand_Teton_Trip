"use strict";
const bi=(en,zh)=>({en,zh});
const link=(en,zh,url)=>({...bi(en,zh),url});
const nps='https://www.nps.gov';
const fb='https://www.fontainebleaulasvegas.com';
const sources={
  grte:link('Grand Teton road status','大提顿实时路况',nps+'/grte/planyourvisit/conditions.htm'),
  gtWinter:link('Grand Teton winter roads and trails','大提顿冬季步道图',nps+'/thingstodo/teton-park-road-winter.htm'),
  gtAccess:link('Winter visitor facilities','大提顿冬季设施',nps+'/grte/planyourvisit/winter.htm'),
  gtClosures:link('Wildlife closures','野生动物季节封区',nps+'/grte/learn/management/wildlife-closures.htm'),
  yell:link('Yellowstone road status','黄石实时道路',nps+'/yell/planyourvisit/parkroads.htm'),
  gw:link('Discovery Center: hours, tickets and photos','熊狼中心开放、门票与照片','https://www.grizzlydiscoveryctr.org/visit'),
  astoria:link('Astoria reservations and photos','Astoria 预约与照片','https://astoriahotspringspark.org/hot-springs/'),
  wy:link('WY 511','怀俄明州 511','https://www.wyoroad.info/'),
  id:link('Idaho 511','爱达荷州 511','https://511.idaho.gov/'),
  mt:link('Montana 511','蒙大拿州 511','https://www.511mt.net/'),
  foodY:link('Yellowstone winter dining','黄石园内冬季餐饮','https://www.yellowstonenationalparklodges.com/dining/winter-dining/'),
  fbDining:link('Fontainebleau dining and photos','Fontainebleau 餐厅与照片',fb+'/dining/restaurants/?restaurant_cuisine=115%7C137%7C119'),
  fbBook:link('Amex property benefits','Amex 酒店权益','https://www.americanexpress.com/en-us/travel/discover/property/Fontainebleau-Las-Vegas')
};
const note=(en,zh,enText,zhText,links=[])=>({title:bi(en,zh),body:bi(enText,zhText),links});
const day=(num,region,title,summary,notes,pins=[],photo)=>({num,region,title,summary,notes,pins,photo});
const days=[
day(1,'tetons',bi('Land in Jackson Hole','抵达杰克逊'),bi('Pick up the car, stock up for the park, and settle into Jackson.','取车、采购，再入住杰克逊。'),[
 note('Arrival & hotel','抵达与住宿','Fly into JAC and collect the Hertz car. Stay at Wyoming Inn of Jackson Hole, 930 W Broadway, Dec 20–23.','飞抵 JAC 后到 Hertz 取车。12/20–23 入住 Wyoming Inn of Jackson Hole，930 W Broadway。'),
 note('Snow chains & return policy','雪链与退货政策','Ask Hertz if chains or tire socks are allowed for the assigned vehicle and confirm its tire size. Call Clark’s Carquest (1185 W Broadway) about stock and Sunday hours. NAPA (990 S Hwy 89) lists Sundays closed. Ask about an unopened full refund and keep the receipt, packaging and payment card. Target (510 S Hwy 89) is a general supplies backup.','问 Hertz 实际车辆轮胎尺寸、是否允许使用雪链或雪袜。先向 Clark’s Carquest（1185 W Broadway）确认库存与周日营业。NAPA（990 S Hwy 89）周日休息。先问未拆封能否全退，保留包装、收据和原付款卡。一般物资可去 Target（510 S Hwy 89）。',[link('Carquest','Carquest 门店','https://carquest.llp.meetsoci.com/wy/jackson/6090/'),link('NAPA','NAPA 门店','https://www.napaonline.com/en/wy/jackson/store/25950/')]),
 note('Groceries & dinner','采购与晚餐','Albertsons, 105 Buffalo Way: breakfast, sandwiches, water, snacks, and local Cream + Sugar huckleberry ice cream if stocked. Buy the Christmas meals by Dec 24. Try Pig Candy Salad at Café Genevieve (135 E Broadway) or Hong Kong–style ribs at China Fun (826 W Broadway).','到 Albertsons（105 Buffalo Way）买即食早餐、三明治、饮水、零食。有货就买本地 Cream + Sugar 越橘冰淇淋。12/24 前补齐圣诞简餐。餐饮可选 Café Genevieve（135 E Broadway）的 Pig Candy Salad，或 China Fun（826 W Broadway）的避风塘排骨。',[link('Ice cream packaging','冰淇淋包装','https://www.albertsons.com/shop/pd/huckleberry-ice-cream-pint-case-16-oz/960483543'),link('Café Genevieve','Café Genevieve 菜单','https://genevievejh.com/food'),link('China Fun','鹿角酒家菜单','https://www.chinafun826.com/menu/')])
],['town'],'town'),
day(2,'tetons',bi('Tetons & elk with a guide','大提顿与马鹿保护区跟团'),bi('7:00 AM pickup, winter wildlife, then an evening in Jackson.','早上 7:00 接车，白天看野生动物，傍晚回杰克逊。'),[
 note('Booked winter day trip','已订冬季一日团','Eat before pickup. Bring binoculars, a long lens, spare batteries, gloves and a thermos. Look for elk at the National Elk Refuge and follow the guide’s instructions.','接车前吃早餐。带双筒、长焦、备用电池、手套和保温杯。在 National Elk Refuge 找马鹿，听从向导安排。',[link('Tour page and photos','跟团详情与照片','https://www.getyourguide.com/jackson-wyoming-l891/teton-full-day-grand-teton-winter-wonderland-tour-t202954/')]),
 note('Jackson after the tour','回镇后','Photograph the Town Square antler arches and browse Jackson Mercantile. Dinner ideas: LA galbi or tofu stew at BAPP, burgers at Snake River Brewing, and ice cream at Moo’s.','到 Town Square 拍鹿角拱门，逛 Jackson Mercantile。晚餐可选 BAPP 的 LA 烤排骨或豆腐汤、Snake River Brewing 的汉堡，饭后吃 Moo’s 冰淇淋。',[link('BAPP','BAPP 菜单','https://bappinjh.com/'),link('Snake River Brewing','Snake River Brewing 菜单','https://www.snakeriverbrewing.com/menus/main-menu')])
],['elk','town'],'elk'),
day(3,'tetons',bi('A full day in Grand Teton','大提顿全天自驾'),bi('Overlooks along the highway, with Taggart Lake as the first choice for a winter hike.','沿主公路看雪山，想徒步就优先去 Taggart Lake。'),[
 note('The winter drive','冬季自驾路线','Jackson → South Boundary Turnout → optional Moose chapel → Albright View → Snake River Overlook → Moran Junction → Jackson Lake Overlook. Add Colter Bay or drive toward Rockefeller Parkway / Flagg Ranch if time and visibility allow. Use only open, cleared pullouts. Yellowstone’s South Entrance is closed to ordinary cars. The chapel is listed year-round, but parking and interior access may vary. Bring lunch; Trapper Grill is seasonal.','Jackson → 南侧公园木牌 → 可选 Moose 教堂 → Albright → Snake River Overlook → Moran Junction → Jackson Lake Overlook。时间和天气允许再去 Colter Bay 或 Rockefeller Parkway／Flagg Ranch。只停开放且清雪的停车湾。黄石南门不对普通车开放。教堂列全年开放，但停车和室内通行看当天。Trapper Grill 冬休，自带午餐。',[sources.grte,sources.gtAccess,link('Chapel','Moose 教堂',nps+'/thingstodo/chapeltransfiguration.htm')]),
 note('Taggart Lake or Colter Bay','Taggart Lake 或 Colter Bay','Taggart’s winter hike is about 3.0 mi round trip with 400 ft of climbing. A shorter walk on the gated Teton Park Road also works. At Colter Bay, the usual Lakeshore loop is 2.2 mi; check snow and signage and turn back as needed. The visitor center, marina and dining are closed for winter.','Taggart Lake 冬季约往返 3 英里、爬升 400 英尺，也可沿封车的 Teton Park Road 短走再折返。Colter Bay 的 Lakeshore 常规环线 2.2 英里，冬季按雪况和标识折返。游客中心、码头服务和餐饮冬休。',[sources.gtWinter,sources.gtClosures,link('Colter Bay trail','Colter Bay 湖滨步道',nps+'/thingstodo/colterlakeshore.htm')]),
 note('Save the longer trails for the right conditions','这些路线留到条件合适时','Mount Moran and Mountain View turnouts are inside the winter vehicle closure. Jenny Lake Scenic Drive, visitor center and boat shuttle are closed. Taggart to Jenny Lake takes about 8 mi round trip on the NPS winter route; the usual Jenny Lake loop is 7.1 mi. Hidden Falls adds mileage beyond the winter approach; Moose Ponds requires snowshoes or skis in winter. Grand View Point is listed for summer and fall. Signal Mountain summit road closes to cars; the winter summit outing is about 12 mi round trip.','Mount Moran 和 Mountain View 停车点在冬季封车路段。Jenny Lake 景观路、游客中心及渡船冬休。NPS 的 Taggart 至 Jenny Lake 冬季路线约往返 8 英里，常规环湖另为 7.1 英里。Hidden Falls 还需额外走路，Moose Ponds 冬季须雪鞋或越野滑雪板。Grand View Point 列夏秋；Signal Mountain 冬季封车，雪地登顶约往返 12 英里。',[link('Grand View Point','Grand View Point 路线',nps+'/thingstodo/grandview.htm'),link('Moose Ponds','Moose Ponds 路线',nps+'/thingstodo/mooseponds.htm'),link('Trail conditions','步道状况',nps+'/grte/planyourvisit/backcountry-trail-conditions.htm')]),
 note('Town stops and food','回镇景点与餐饮','The National Elk Refuge visitor center at 532 N Cache St normally opens 9 AM–5 PM, except federal holidays. The antler arches are a good evening stop. Try Snake River Roasting or Persephone for breakfast; Thai Plate, Annie’s Thai or Glorietta for dinner. Museum or CocoLove if open. In Teton Village, try Southcable Café, Café 6311 or Corsa. Keep hot springs for Day 8 unless plans change.','马鹿保护区游客中心（532 N Cache St）通常 9:00–17:00，联邦假日关闭。傍晚可回镇拍鹿角门。早餐可去 Snake River Roasting 或 Persephone；晚餐可选 Thai Plate、Annie’s Thai 或 Glorietta。博物馆或 CocoLove 视营业情况。若去 Teton Village，可选 Southcable Café、Café 6311 或 Corsa。温泉通常留到第 8 天。',[link('Refuge visitor center','保护区游客中心','https://www.fws.gov/locations/national-elk-refuge-refuge/facilities/national-elk-refuge-greater-yellowstone-visitor'),link('Persephone','Persephone 菜单','https://persephonebakery.com/pages/menu'),link('Corsa','Corsa 菜单','https://www.corsajh.com/')])
],['sign','taggart','overlook','colter','lake','elk','town'],'jenny-lake'),
day(4,'yellowstone',bi('Cross Idaho to West Yellowstone','经爱达荷转场西黄石'),bi('Drive outside the park. Visit the bear and wolf center if you arrive early.','走园外公路。如果到得早，顺路看熊和狼。'),[
 note('Drive, fuel & hotel','路线、加油与入住','Fuel up in Jackson. Check WY-22 / ID-33 and Idaho roads, download offline maps and allow extra time over the pass. Stay at Starlite Yellowstone, 301 Madison St, Dec 23–25.','在 Jackson 加油，查 WY-22／ID-33 与爱达荷路况，下载离线地图，给山口留出余量。12/23–25 住 Starlite Yellowstone，301 Madison St。',[sources.wy,sources.id]),
 note('Discovery Center and dinner','熊狼中心与晚餐','The Grizzly & Wolf Discovery Center lists 9 AM–4 PM, last entry 3:30 PM. Check town restaurant hours. Firehole BBQ lists a seasonal closure; keep it for another trip. Try huckleberry ice cream if Espresso & Ice Cream House is open.','熊狼中心 9:00–16:00，15:30 停止入场。查镇上餐厅营业表。Firehole BBQ 属季节性营业，留作下次备选。若 Espresso & Ice Cream House 开门，可吃越橘冰淇淋。',[sources.gw,link('Local dining hours','西黄石餐饮营业表','https://destinationyellowstone.com/stay/restaurants-food/restaurant-hours/')])
],['west','center']),
day(5,'yellowstone',bi('Old Faithful by snowcoach','乘雪地巴士去老忠实'),bi('Christmas Eve in the geyser basin. Booked tour: 8 AM–4 PM.','平安夜游间歇泉区。已订 8:00–16:00 雪地巴士。'),[
 note('Guided winter access','冬季进园方式','Join the Yellowstone Vacations snowcoach from West Yellowstone. Bring lunch and a hot drink. Consider Running Bear (538 Madison Ave) for breakfast only if holiday hours allow. If the coach stop permits it, try Geyser Grill or Obsidian Dining Room. Confirm Christmas Eve dinner hours and pack the Dec 25 meals tonight.','从西黄石坐 Yellowstone Vacations 雪地巴士。自带午餐和热饮。若平安夜营业且时间允许可在 Running Bear（538 Madison Ave）吃早餐；停车时间够再考虑 Geyser Grill 或 Obsidian Dining Room。提前确认晚餐并补齐 12/25 简餐。',[link('Snowcoach and photos','雪地巴士与照片','https://www.yellowstonevacations.com/tour/west-yellowstone-snowcoach-tours/'),link('Running Bear menu','Running Bear 菜单','https://runningbearwestyellowstone.com/'),sources.foodY])
],['west','faithful']),
day(6,'yellowstone',bi('Christmas drive to Gardiner','圣诞节转场加德纳'),bi('Take the outside route via Bozeman and Livingston. Choose one hot spring if time allows.','走园外公路，经 Bozeman、Livingston，路上可选一个温泉。'),[
 note('Drive & supplies','行车与补给','West Yellowstone → US‑191 → Bozeman / I‑90 → Livingston → US‑89 → Gardiner. Fuel before departure. Costco Bozeman, including its gas station, is closed Christmas Day; buy supplies on Dec 24. Stay at Corral Villas Yellowstone, 301 S Yellowstone St, Dec 25–27. Follow Yer’ Nose BBQ is closed for winter. Ask about Christmas service at Mammoth Hotel Dining Room.','West Yellowstone → US‑191 → Bozeman／I‑90 → Livingston → US‑89 → Gardiner。出发前加油。Bozeman Costco 及其加油站圣诞当天关闭，12/24 先买齐。12/25–27 住 Corral Villas Yellowstone，301 S Yellowstone St。Follow Yer’ Nose BBQ 冬休，可询问 Mammoth Hotel Dining Room 圣诞安排。',[sources.mt,sources.yell,sources.foodY]),
 note('Two hot spring choices','温泉二选一','Bozeman Hot Springs (81123 Gallatin Rd) lists Christmas 10 AM–4 PM and $34 for adults without a Montana ID; includes dry sauna, steam room, showers and complimentary towels. Yellowstone Hot Springs (24 E Gate Rd) normally lists $18 and $4 towel rentals; verify Christmas hours directly.','Bozeman Hot Springs（81123 Gallatin Rd）圣诞节 10:00–16:00，无 Montana ID 成人 $34，有干桑拿、蒸汽房、淋浴及免费毛巾。Yellowstone Hot Springs（24 E Gate Rd）常规成人 $18、毛巾租 $4，圣诞时间需直接确认。',[link('Bozeman holiday hours','Bozeman 节日营业','https://bozemanhotsprings.co/hours-location/'),link('Bozeman pool photos','Bozeman 泳池照片','https://bozemanhotsprings.co/pools/'),link('Yellowstone Hot Springs','Yellowstone 温泉','https://yellowstonehotspringsmt.com/hours-prices/')])
],['west','bozeman','gardiner','ys-springs']),
day(7,'yellowstone',bi('Dawn wildlife in Lamar Valley','拉马尔山谷清晨找狼'),bi('Use the North Entrance and look for wolves, bison, and elk from open pullouts.','从北门进园，在开放停车湾找狼、野牛和马鹿。'),[
 note('Winter corridor','冬季自驾走廊','Gardiner → Mammoth → Tower Junction → Lamar Valley. Around 5 AM is the earliest planned start; use weather and road conditions to decide. Scan near Blacktail Plateau and Slough Creek from designated pullouts. Hayden Valley is outside the regular winter driving route.','Gardiner → Mammoth → Tower Junction → Lamar Valley。最早可 05:00 出发，按雪况决定。可在 Blacktail Plateau、Slough Creek 一带的合法停车湾扫描。Hayden Valley 不在冬季普通车辆路线内。',[sources.yell,link('Lamar Valley photo and overview','拉马尔山谷图文',nps+'/places/000/lamar-valley-predators-and-prey.htm')]),
 note('Watch from a distance','远距离观赏','Bring binoculars, spotting scope or long lens and a tripod. Stay at least 100 yd from bears and wolves and 25 yd from other wildlife. Look for coyotes, red foxes and bighorn sheep too. A guided safari is optional, starting around $350 per guest with a two-person minimum.','带双筒、观鸟镜或长焦与三脚架。与熊、狼至少保持 100 码，与其余野生动物至少保持 25 码。也留意郊狼、赤狐和大角羊。可选向导团约 $350/人起，至少两人。',[link('Winter wildlife guidance','NPS 冬季观赏提示',nps+'/articles/000/plan-like-a-park-ranger-top-10-tips-for-a-winter-visit-to-yellowstone-national-park.htm'),link('Guide option','冬季向导团','https://yellowstonesafari.com/yellowstone-winter-wildlife-safari/')])
],['gardiner','mammoth','lamar']),
day(8,'yellowstone',bi('Back to Jackson, then soak','回杰克逊，视时间泡温泉'),bi('One more wildlife look, an outside-park drive, and the snow-chain return reminder.','早上再找一次动物，走园外公路，记得退未拆封的雪链。'),[
 note('Optional morning wildlife','上午加看动物（可选）','Try near Gardiner again and aim to leave around noon. Visit the West Yellowstone Discovery Center only if the outside-park route takes you there well before its 3:30 PM last entry; otherwise head to Jackson. Stay at Hampton Inn Jackson Hole, 350 S Hwy 89. Refuel and pack for the early return.','上午可在 Gardiner 附近再找动物，约中午离镇。若园外路线能明显早于 15:30 抵达，才去西黄石熊狼中心，否则直奔 Jackson。住 Hampton Inn Jackson Hole，350 S Hwy 89。提前加油并收拾行李。',[sources.gw,sources.mt,sources.id,sources.wy]),
 note('Return unopened snow chains','退未拆封的雪链','After the mountain drive, and once you know you won’t need them to get to JAC, take unused, unopened gear back to the original store with receipt and payment card. Confirm full-refund terms and Sunday hours. NAPA is closed Sundays; call Carquest. Keep Monday’s 7 AM Hertz deadline.','跑完山口、确认次日去机场不需要后，带原封未用雪链、收据和原付款卡回原店，确认全退及周日营业。NAPA 周日关门，Carquest 先电话。别影响周一 07:00 的 Hertz 还车。'),
 note('Astoria or the Snake River pin','Astoria 或 Snake River 野温泉','Astoria is the reliable paid option if you can book and arrive on time. Listed standard adult admission was $26.25 and the regular Sunday final session was 3–4:45 PM; confirm at booking. Pack swimsuit, towel and water shoes. The wild-spring approach pin is 43.300111, −110.768917. Public access, riverbank parking and winter approach are unverified. Consider only in daylight if access and river conditions are safe.','Astoria 是更好安排的付费选项，成人标准票参考 $26.25，周日常规末场 15:00–16:45，预约时确认。带泳衣、毛巾和涉水鞋。野温泉路口坐标 43.300111, −110.768917。冬季公共通行、停车和河岸路况未核实，只在白天且确认通行与水况安全时考虑。',[sources.astoria])
],['center','wild','astoria','town']),
day(9,'vegas',bi('Fly to Las Vegas','飞往拉斯维加斯'),bi('Hertz return by 7 AM in Jackson Hole; settle into Fontainebleau.','在 Jackson Hole 早上 07:00 前还车，随后入住 Fontainebleau。'),[
 note('Return car and check in','还车与入住','Confirm Hertz key drop the evening before. Fly JAC → LAS and check into Fontainebleau Las Vegas, 2777 S Las Vegas Blvd.','前晚确认 Hertz 钥匙投递和还车流程。JAC → LAS，入住 Fontainebleau Las Vegas，2777 S Las Vegas Blvd。'),
 note('Verify credits at check-in','入住时核对餐饮额度','Ask for the written benefit sheet. Amex FHR lists daily breakfast for two; the expected $100 breakfast amount and separate $150 dining credit are booking-specific and unconfirmed. Confirm eligible outlets, takeout, tax, tips and timing. Charge eligible purchases to the room and check the folio.','向前台要书面权益。Amex FHR 列每日双人早餐；预期 $100 早餐额度及 $150 餐饮额需按本次订单核实。问清可用店、外带、税费、小费和截止时间。合资格消费挂房账并核对账单。',[sources.fbBook,sources.fbDining])
],['fb']),
day(10,'vegas',bi('A slow day on the Strip','拉斯维加斯轻松一日'),bi('Breakfast, pool or Wynn, then choose tacos, wagyu, or delivery.','吃早餐，泡泳池或逛 Wynn，再选塔可、和牛或外卖。'),[
 note('Vida, pool and Wynn','Vida、泳池与 Wynn','Try Vida for breakfast if the hotel lists it as eligible; estimate $30–50 per person. Most Fontainebleau pools close for winter, and one guest pool is planned weather permitting. Check same-day hours. For photos and shopping, try Wynn Plaza Shops / Encore Esplanade, normally 10 AM–9 PM. Try Washing Potato for dim sum if using a confirmed resort dining credit.','若 Vida 符合权益，可去吃早餐，预算约 $30–50/人。酒店大部分泳池冬休，另有一个住客泳池视天气开放，确认当天时段。拍照购物可去 Wynn Plaza 或 Encore Esplanade，通常 10:00–21:00。使用确认的酒店餐饮额可考虑 Washing Potato 点心。',[link('Vida menu','Vida 菜单',fb+'/uploads/2025/12/Vida_Menu_12192025.pdf'),link('Pool photos and status','泳池照片与状态',fb+'/experiences/pools/'),link('Wynn shopping and photos','Wynn 购物与照片','https://www.wynnlasvegas.com/hotel-information/retail'),sources.fbDining]),
 note('Tacos or all-you-can-eat wagyu','塔可或和牛自助','Tacos El Gordo, 3041 S Las Vegas Blvd: suadero about $3.95 or lengua about $4.95. Chubby Cattle BBQ, 4525 Spring Mountain Rd #106: nonmember menu reference $58–88; confirm A5 tier. Mikiya, 3930 Spring Mountain Rd: wagyu shabu, budget $50–100 and confirm local price.','Tacos El Gordo（3041 S Las Vegas Blvd）：Suadero 约 $3.95、Lengua 约 $4.95。Chubby Cattle BBQ（4525 Spring Mountain Rd #106）非会员参考 $58–88，确认哪个档有 A5。Mikiya（3930 Spring Mountain Rd）做和牛涮锅，预算 $50–100，到店核价。',[link('Tacos menu and photos','塔可菜单与照片','https://tacoselgordobc.com/menu/'),link('Chubby Cattle photos','和牛烤肉照片','https://chubbycattle.com/locations/las-vegas/'),link('Mikiya menu and photos','和牛涮锅菜单与照片','https://mikiyashabu.com/project/las-vegas-nv/')]),
 note('Delivery credits & shortlist','外卖额度与名单','Eligible U.S. Amex Platinum: up to $35 Uber Cash in December. Activated eligible Sapphire Reserve DashPass: $15 on a qualifying DoorDash order, separate from grocery offers. Use the hotel address in the app. Molly Tea, 3400 S Jones Blvd #20: jasmine milk tea about $7.99. Jollibee, 3890 S Maryland Pkwy: 2pc Chickenjoy with spaghetti about $14.99. A local HEYTEA location wasn’t verified.','合资格美国 Amex Platinum 12 月 Uber Cash 最高 $35。已激活的合资格 Chase Sapphire Reserve DashPass 可有一笔合格 DoorDash 订单 $15，日用品优惠另算。用酒店地址查外送。Molly Tea（3400 S Jones Blvd #20）茉莉奶茶约 $7.99；Jollibee（3890 S Maryland Pkwy）两块炸鸡配意面约 $14.99。未核实本地 HEYTEA 门店。',[link('Molly Tea products','茉莉奶白产品图','https://usa.mollytea.com/store-map-address-search/'),link('Jollibee menu photos','Jollibee 菜单照片','https://www.ubereats.com/store/jollibee-3890-s-maryland-pkwy/kYu4dZSIWAalyv7mlZEljw'),link('Chase terms','Chase 条款','https://www.chase.com/sapphire-cards/reserve-tenth-anniversary')])
],['fb','wynn','tacos']),
day(11,'vegas',bi('Pastries, then fly home','买可颂，飞回北卡'),bi('Use eligible breakfast before checkout. Aim to reach LAS by noon.','退房前使用可用早餐额度，计划中午前到 LAS。'),[
 note('Chez Bon Bon & checkout','Chez Bon Bon 与退房','Confirm same-day breakfast or eligible remaining dining balance before charging pastries to the room. Croissant about $7 and coffee about $6–9; check the counter price. Checkout timing follows the flight.','先确认可用当日早餐或仍有效的餐饮余额，再把糕点挂房账。可颂约 $7，咖啡约 $6–9，现场核价。按航班时间退房。',[link('Bakery menu','烘焙菜单',fb+'/uploads/2026/03/ChezBonBon_Menu_03122026.pdf#page=1')]),
 note('American Airlines return','美国航空回程','Dec 30: AA1878 → AA1564, LAS 2:07 PM Pacific to RDU 11:59 PM Eastern. One connection, 6 hr 52 min, economy. Public schedules point to DFW; confirm segments and gates in the AA reservation. Personal item and carry-on; no checked bag in the itinerary.','12/30 航班 AA1878 → AA1564。LAS 14:07（太平洋时间）出发，RDU 23:59（美东时间）抵达。一次中转，6 小时 52 分，经济舱。公开班表指向 DFW，航段与登机口以 AA 订单为准。每人一件随身包、一件登机箱，无托运。',[link('Manage AA trip','查询 AA 行程','https://www.aa.com/reservation/view/find-your-reservation')])
],['fb','las'])
];
const pin=(id,group,en,zh,query,coords,source)=>({id,group,title:bi(en,zh),query,coords,source});
const pins=[
 pin('town','tetons','Jackson Town Square','杰克逊镇广场','Jackson Town Square, Jackson WY'),
 pin('elk','tetons','National Elk Refuge Visitor Center','马鹿保护区游客中心','532 N Cache St, Jackson WY'),
 pin('sign','tetons','South Boundary Turnout','南侧公园木牌','Grand Teton National Park Sign South, Wyoming'),
 pin('taggart','tetons','Taggart Lake trailhead','Taggart Lake 步道停车场','Taggart Lake Trailhead',[43.692522,-110.732287],link('NPS parking pin','NPS 停车场坐标',nps+'/grte/planyourvisit/parking.htm')),
 pin('overlook','tetons','Snake River Overlook','蛇河观景台','Snake River Overlook',[43.75171,-110.60817],link('NPS parking pin','NPS 停车场坐标',nps+'/grte/planyourvisit/sroverlookcl.htm')),
 pin('colter','tetons','Colter Bay parking','Colter Bay 停车场','Colter Bay Village Parking',[43.905559,-110.640113],link('NPS parking pin','NPS 停车场坐标',nps+'/grte/planyourvisit/parking.htm')),
 pin('lake','tetons','Jackson Lake Overlook','杰克逊湖观景台','Jackson Lake Overlook, Grand Teton WY'),
 pin('astoria','tetons','Astoria Hot Springs Park','Astoria 温泉','Astoria Hot Springs Park, Wyoming'),
 pin('wild','tetons','Snake River wild-spring approach','蛇河野温泉路口','43.300111,-110.768917',[43.300111,-110.768917],bi('Unverified winter access','冬季可达性未核实')),
 pin('west','yellowstone','Yellowstone West Entrance','黄石西门','Yellowstone West Entrance',[44.658408,-111.097186],link('NPS entrance pin · winter snowcoach','NPS 西门坐标 · 冬季雪地巴士',nps+'/yell/planyourvisit/maps.htm')),
 pin('center','yellowstone','Grizzly & Wolf Discovery Center','熊狼探索中心','Grizzly and Wolf Discovery Center, West Yellowstone MT'),
 pin('faithful','yellowstone','Old Faithful','老忠实间歇泉','Old Faithful Geyser',[44.459670,-110.828630],link('NPS pin · snowcoach day','NPS 坐标 · 雪地巴士日',nps+'/yell/planyourvisit/maps.htm')),
 pin('bozeman','yellowstone','Bozeman Hot Springs','Bozeman 温泉','81123 Gallatin Rd, Bozeman MT'),
 pin('gardiner','yellowstone','Yellowstone North Entrance','黄石北门','Yellowstone North Entrance',[45.029553,-110.7087],link('NPS entrance pin','NPS 北门坐标',nps+'/yell/planyourvisit/maps.htm')),
 pin('mammoth','yellowstone','Mammoth Hot Springs','猛犸温泉区','Mammoth Hot Springs, Yellowstone',[44.976331,-110.700936],link('NPS area pin','NPS 区域坐标',nps+'/yell/planyourvisit/maps.htm')),
 pin('lamar','yellowstone','Lamar Valley','拉马尔山谷','Lamar Valley, Yellowstone National Park'),
 pin('ys-springs','yellowstone','Yellowstone Hot Springs','黄石温泉（园外）','24 E Gate Rd, Gardiner MT',[45.113509,-110.792306],link('Operator GPS pin','场地方坐标','https://yellowstonehotspringsmt.com/hours-prices/')),
 pin('fb','vegas','Fontainebleau Las Vegas','Fontainebleau 拉斯维加斯','2777 S Las Vegas Blvd, Las Vegas NV'),
 pin('wynn','vegas','Wynn Plaza Shops','Wynn 购物区','3131 S Las Vegas Blvd, Las Vegas NV'),
 pin('tacos','vegas','Tacos El Gordo · Strip','Tacos El Gordo 塔可','3041 S Las Vegas Blvd, Las Vegas NV'),
 pin('las','vegas','Harry Reid International Airport','拉斯维加斯机场','Harry Reid International Airport LAS')
];
const regions={
 all:bi('All days','全部'),
 tetons:bi('Jackson & Grand Teton','杰克逊与大提顿'),
 yellowstone:bi('Yellowstone','黄石'),
 vegas:bi('Las Vegas','拉斯维加斯')
};
const gallery=[
 ['tetons',bi('The Tetons','大提顿群峰')],['jackson-lake',bi('Jackson Lake Overlook','杰克逊湖观景台')],
 ['elk',bi('National Elk Refuge','国家马鹿保护区')],['chapel',bi('Chapel of the Transfiguration','大提顿木教堂')],
 ['south-sign',bi('South Boundary Turnout','南侧公园木牌')],['albright',bi('Albright View Overlook','Albright 观景台')],
 ['jenny-lake',bi('Jenny Lake · winter road closed','Jenny Lake · 冬季封车')],['town',bi('Jackson Town Square','杰克逊镇广场')],
 ['mount-moran',bi('Mount Moran Turnout · winter road closed','Mount Moran · 冬季封车')]
];

// Inline day galleries. Venue and seasonal views are captioned as such.
const dayPhotos = [
 [
  {
   "title": {
    "en": "Jackson Hole Airport · winter arrival",
    "zh": "杰克逊机场 · 冬季抵达"
   },
   "url": "https://architizer-prod.imgix.net/media/1498061880255CLB_Gensler-Jackson_Hole_Airport2-6256.jpg?auto=format%2Ccompress&cs=strip&q=60&w=1680",
   "source": "https://www.jacksonhole.com/environment",
   "backup": "https://www.datocms-assets.com/50871/1632326196-winter-air-air-09.jpg?fit=crop&h=480&w=640",
   "local": "assets/reference-b3af7e24469f0d91.jpg"
  },
  {
   "title": {
    "en": "Wyoming Inn · exterior",
    "zh": "Wyoming Inn · 酒店外观"
   },
   "url": "https://assets.simpleviewinc.com/simpleview/image/upload/crm/wyoming/27737-3753-9765_1e231fb2-fcdf-7a31-218ccbbcfbcc5f20.jpg",
   "source": "https://travelwyoming.com/listing/wyoming-inn-of-jackson-hole/1464/",
   "local": "assets/reference-07ab2d4b26752ae2.jpg"
  },
  {
   "title": {
    "en": "Albertsons · Jackson storefront",
    "zh": "Albertsons · 杰克逊门店"
   },
   "url": "https://dynl.mktgcdn.com/p/SwibaPZd0Kwm6dTves-WcVNWhT-TsIZlYWc5_ugMvdo/600x450.jpg",
   "source": "https://local.albertsons.com/wy/jackson/105-buffalo-way.html",
   "local": "assets/reference-61ababe3fc4de1a1.jpg"
  },
  {
   "title": {
    "en": "Cream + Sugar · local ice cream",
    "zh": "Cream + Sugar · 本地冰淇淋"
   },
   "url": "https://goldbelly.imgix.net/uploads/showcase_media_asset/image/98141/best-seller-artisan-ice-cream-6-pints.6659aa2ce26c4218697cfaa427cd9f09.jpg?ixlib=rails-3.1.0",
   "source": "https://goldbelly.imgix.net/uploads/showcase_media_asset/image/98141/best-seller-artisan-ice-cream-6-pints.6659aa2ce26c4218697cfaa427cd9f09.jpg?ixlib=rails-3.1.0",
   "local": "assets/reference-8126224bd634f56c.jpg"
  },
  {
   "title": {
    "en": "Café Genevieve · salad",
    "zh": "Café Genevieve · 沙拉"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/6213ed76d396833430b2b3cf/67b968b9-0717-46f0-9941-586201f6db9f/Salad.jpg",
   "source": "https://genevievejh.com/",
   "local": "assets/reference-37d461ac1d6f04e0.jpg"
  },
  {
   "title": {
    "en": "China Fun · menu reference",
    "zh": "鹿角酒家 · 菜单参考"
   },
   "url": "https://menu.restaurantguru.com/m7/menu-China-Fun-Restaurant-1.jpg",
   "source": "https://www.chinafun826.com/menu/",
   "local": "assets/reference-bea0f444d27faece.jpg"
  },
  {
   "title": {
    "en": "Target · Jackson store",
    "zh": "Target · 杰克逊门店"
   },
   "url": "https://assets1.progressivegrocer.com/images/v/max_width_1440/files/2023-01/jackson_hole_wyoming.jpg",
   "source": "https://progressivegrocer.com/behind-targets-physical-store-strategy",
   "local": "assets/reference-ca95183dc3d6683e.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "National Elk Refuge · winter sleigh scene",
    "zh": "国家马鹿保护区 · 冬季雪橇"
   },
   "url": "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-09/SleighRides-NatlElkRefuge-WY-LoriIversonUSFWS.jpg?itok=dcNsRNmQ",
   "source": "https://www.fws.gov/media/sleigh-riding-national-elk-refuge",
   "local": "assets/reference-5b81e74d4401b913.jpg"
  },
  {
   "title": {
    "en": "Town Square · elk antler arches",
    "zh": "杰克逊镇广场 · 鹿角拱门"
   },
   "asset": "town"
  },
  {
   "title": {
    "en": "Jackson Mercantile · storefront",
    "zh": "Jackson Mercantile · 店面"
   },
   "url": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/ab/41/21/photo0jpg.jpg?h=1600&s=1&w=1600",
   "source": "https://www.mapquest.com/us/wyoming/jackson-mercantile-279566203",
   "local": "assets/reference-6aa059ffa36a485a.jpg"
  },
  {
   "title": {
    "en": "BAPP · LA galbi plate",
    "zh": "BAPP · LA 烤牛排骨"
   },
   "url": "https://static.spotapps.co/spots/86/ff03d97adc441d9a0dc616ae285c4a/full",
   "source": "https://bappinjh.com/",
   "local": "assets/reference-343e87062f394323.jpg"
  },
  {
   "title": {
    "en": "Snake River Brewing · burger",
    "zh": "Snake River Brewing · 汉堡"
   },
   "url": "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/cjuolgty/3e84ee2e-5617-45ec-884e-139a2d2db682.jpeg",
   "source": "https://www.snakeriverbrewing.com/menus/main-menu",
   "local": "assets/reference-3e778fa6f76acd83.jpg"
  },
  {
   "title": {
    "en": "Moo’s · huckleberry ice cream",
    "zh": "Moo’s · 越橘冰淇淋"
   },
   "url": "https://www.thedailymeal.com/img/gallery/the-best-food-and-drink-in-wyoming-for-2019/Wyoming_Best_Ice_Cream_Stand_edit.jpg",
   "source": "https://www.thedailymeal.com/best-food-drink-wyoming-gallery/",
   "local": "assets/reference-c49c97b6fba0f3bd.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Taggart Lake · winter snowshoeing",
    "zh": "Taggart Lake · 冬季雪鞋徒步"
   },
   "url": "https://www.themandagies.com/wp-content/uploads/2020/01/Taggart-Lake-Trail-Snowshoeing-Grand-Teton-The-Mandagies-47-725x483.jpg",
   "source": "https://www.themandagies.com/taggart-lake-trail-snowshoeing/",
   "backup": "https://afar.brightspotcdn.com/dims4/default/a009a9c/2147483647/strip/true/crop/2400x1600%2B0%2B1/resize/1800x1200%21/quality/90/?url=https%3A%2F%2Fk3-prod-afar-media.s3.us-west-2.amazonaws.com%2Fbrightspot%2F08%2F48%2F1e88b4d843dcae9100307fd89003%2Ftaggart-lake-snowshoeing-jackson-hole-photo-courtesy-of-visit-jackson-hole.jpg",
   "local": "assets/reference-02d1029256c1d879.jpg"
  },
  {
   "title": {
    "en": "South Boundary Turnout · park sign",
    "zh": "南侧公园入口木牌"
   },
   "asset": "south-sign"
  },
  {
   "title": {
    "en": "Albright View · Teton Range",
    "zh": "Albright · 大提顿山景"
   },
   "asset": "albright"
  },
  {
   "title": {
    "en": "Snake River Overlook · river bend",
    "zh": "蛇河观景台 · 河湾"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/5d3b81294cc35f00018be9fd/1601423717221-DKZ0KAGHEP5ZEQC8FX5C/Snake%2BRiver%2BOverlook%2BGrand%2BTeton%2BPhotography",
   "source": "https://www.brettdeacon.com/photo/first-light-snake-river-overlook/",
   "backup": "https://www.brettdeacon.com/images/xl/_DSC5079_tonemapped_DxO.jpg",
   "local": "assets/reference-81acdccefae85b04.jpg"
  },
  {
   "title": {
    "en": "Moose chapel · exterior",
    "zh": "Moose 木教堂 · 外观"
   },
   "asset": "chapel"
  },
  {
   "title": {
    "en": "Mount Moran Turnout · seasonal view",
    "zh": "Mount Moran · 暖季景观"
   },
   "asset": "mount-moran"
  },
  {
   "title": {
    "en": "Mountain View Turnout · seasonal view",
    "zh": "Mountain View · 暖季景观"
   },
   "asset": "tetons"
  },
  {
   "title": {
    "en": "Jackson Lake Overlook · lake and peaks",
    "zh": "杰克逊湖观景台 · 湖与山"
   },
   "asset": "jackson-lake"
  },
  {
   "title": {
    "en": "Rockefeller Parkway · roadside view",
    "zh": "Rockefeller Parkway · 公路风景"
   },
   "asset": "rockefeller"
  },
  {
   "title": {
    "en": "Colter Bay · Lakeshore Trail",
    "zh": "Colter Bay · 湖滨步道"
   },
   "url": "https://www.nps.gov/common/uploads/cropped_image/primary/36AA0C4D-9EB3-1581-A906F3DA48774092.jpg?mode=crop&quality=90&width=1600",
   "source": "https://www.nps.gov/places/000/colter-bay-lakeshore-trail.htm",
   "local": "assets/reference-a53ad5d5162900c3.jpg"
  },
  {
   "title": {
    "en": "Jenny Lake · summer access reference",
    "zh": "Jenny Lake · 暖季参考"
   },
   "asset": "jenny-lake"
  },
  {
   "title": {
    "en": "Hidden Falls · cascade",
    "zh": "Hidden Falls · 瀑布"
   },
   "url": "https://i0.wp.com/wanderfulplans.com/wp-content/uploads/2023/04/grand-teton-hidden-falls.jpg?resize=768%2C1024&ssl=1",
   "source": "https://wanderfulplans.com/3-days-in-both-grand-teton-and-yellowstone-national-parks/",
   "local": "assets/reference-6451c12be22439ea.jpg"
  },
  {
   "title": {
    "en": "Moose Ponds · trail view",
    "zh": "Moose Ponds · 步道风景"
   },
   "url": "https://d2exd72xrrp1s7.cloudfront.net/www/000/1k7/1i/1i88g76vx4rpk4twk45dnmva64skgjdup-uhi67454646/0?width=768&height=576&crop=true",
   "source": "https://www.komoot.com/highlight/5907934",
   "local": "assets/reference-ef6002405314dd61.jpg"
  },
  {
   "title": {
    "en": "Grand View Point · panorama",
    "zh": "Grand View Point · 山景"
   },
   "url": "https://home.nps.gov/common/uploads/cropped_image/primary/F4D617A8-A8D3-8A6A-5157807566A48BC2.jpg?mode=crop&quality=90&width=1300",
   "source": "https://home.nps.gov/thingstodo/grandview.htm",
   "local": "assets/reference-1d610c006095199d.jpg"
  },
  {
   "title": {
    "en": "Signal Mountain · summit view",
    "zh": "Signal Mountain · 山顶"
   },
   "url": "https://www.touropia.com/gfx/b/2021/08/signal_mountain_summit_road.jpg",
   "source": "https://www.touropia.com/things-to-do-in-grand-teton-national-park/",
   "local": "assets/reference-c71f498465ab9266.jpg"
  },
  {
   "title": {
    "en": "Refuge visitor center · nearby elk",
    "zh": "保护区游客中心 · 附近马鹿"
   },
   "asset": "elk"
  },
  {
   "title": {
    "en": "Jackson Town Square · antler arch",
    "zh": "杰克逊镇广场 · 鹿角拱门"
   },
   "asset": "town"
  },
  {
   "title": {
    "en": "Snake River Roasting · café",
    "zh": "Snake River Roasting · 咖啡馆"
   },
   "url": "https://i.shgcdn.com/4058e5e4-6b0e-4aa7-a0c1-87ab686ea173/-/format/auto/-/preview/3000x3000/-/quality/lighter/",
   "source": "https://www.snakeriverroastingco.com/pages/location-cafe",
   "backup": "https://www.snakeriverroastingco.com/cdn/shop/files/Resized_Grid_Images5_1080x1080_crop_center.png?v=1676570925",
   "local": "assets/reference-d09c52709011dc06.jpg"
  },
  {
   "title": {
    "en": "Persephone Bakery · breakfast sandwich",
    "zh": "Persephone Bakery · 早餐三明治"
   },
   "url": "https://persephonebakery.com/cdn/shop/files/Masonry_Egg_Sandwich_1440x640%402x.jpg?v=1708189386",
   "source": "https://persephonebakery.com/",
   "local": "assets/reference-d03bace8de28ba44.jpg"
  },
  {
   "title": {
    "en": "Annie’s Thai · pad kee mao",
    "zh": "Annie’s Thai · 醉面"
   },
   "url": "https://imagedelivery.net/9lr8zq_Jvl7h6OFWqEi9IA/8b0cc7eb-5a7c-4102-630e-3dbc19144800/public",
   "source": "https://www.anniesthaikitchen.com/",
   "local": "assets/reference-775d42605f1ef3f3.jpg"
  },
  {
   "title": {
    "en": "Glorietta · pasta",
    "zh": "Glorietta · 意面"
   },
   "url": "https://www.thedailymeal.com/img/gallery/the-best-food-and-drink-in-wyoming-for-2019/11-wyoming-glorietta.jpg",
   "source": "https://www.gloriettajackson.com/",
   "local": "assets/reference-99db85ad9e20b1b4.jpg"
  },
  {
   "title": {
    "en": "Jackson Hole History Museum · exhibition",
    "zh": "杰克逊历史博物馆 · 展览"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/629906b303dd78021f3dbb33/c888add2-d722-4ca3-91e3-02aadd333cac/4720-001-00_JHHM_2024AV39-266.jpg",
   "source": "https://www.acmwy.com/projects-1/jackson-hole-history-museum",
   "local": "assets/reference-9934c84962430b9d.jpg"
  },
  {
   "title": {
    "en": "CocoLove / Atelier Ortega · chocolate",
    "zh": "CocoLove / Atelier Ortega · 巧克力"
   },
   "url": "https://www.atelierortegachocolates.com/uploads/6/5/2/9/6529295/s879918867889213895_p40_i3_w672.jpeg",
   "source": "https://www.atelierortegachocolates.com/store/p40/Chocolate_Covered_Espresso_Beans.html",
   "local": "assets/reference-3f007ab6ba85c4f3.jpg"
  },
  {
   "title": {
    "en": "Southcable Café · menu reference",
    "zh": "Southcable Café · 菜单参考"
   },
   "url": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/62/9b/ec/southcable-cafe.jpg?h=400&s=1&w=500",
   "source": "https://www.tripadvisor.com.br/Restaurant_Review-g60562-d12591833-Reviews-Southcable_Cafe-Teton_Village_Jackson_Hole_Wyoming.html",
   "local": "assets/reference-540bfa2481a8ae45.jpg"
  },
  {
   "title": {
    "en": "Café 6311 · breakfast counter",
    "zh": "Café 6311 · 早餐柜台"
   },
   "url": "https://www.datocms-assets.com/50871/1704821416-nc-010524-foodtour-2426.jpg",
   "source": "https://www.jacksonhole.com/dining/cafe-6311",
   "local": "assets/reference-ddd64a0fa4184f6b.jpg"
  },
  {
   "title": {
    "en": "Corsa · wood-fired pizza reference",
    "zh": "Corsa · 烤炉披萨参考"
   },
   "url": "https://images.happycow.net/venues/1024/18/57/hcmp185756_1852442.jpeg",
   "source": "https://www.corsajh.com/",
   "local": "assets/reference-a3623fa393f5e569.jpg"
  },
  {
   "title": {
    "en": "Thai Plate · restaurant reference",
    "zh": "Thai Plate · 餐厅参考"
   },
   "url": "https://images.happycow.net/venues/1024/20/06/hcmp200630_2215051.jpeg",
   "source": "https://www.google.com/maps/search/?api=1&query=Thai+Plate+Jackson+Wyoming",
   "local": "assets/reference-7790094b3ca68d28.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "West Yellowstone · snowy downtown",
    "zh": "西黄石 · 雪中街景"
   },
   "url": "https://destinationyellowstone.com/wp-content/uploads/media/Madison-Ave-West-Yellowstone-MT_courtesy-of-West-Yellowstone-Chamber-1024x683.jpg",
   "source": "https://destinationyellowstone.com/winter-family-fun-in-west-yellowstone/",
   "local": "assets/reference-8a0ef1d0fb4b3b30.jpg"
  },
  {
   "title": {
    "en": "Grizzly & Wolf Discovery Center · wolves",
    "zh": "熊狼探索中心 · 灰狼"
   },
   "url": "https://cdn.westyellowstonenet.com/images/content/1268_3072_West_Yellowstone_Zoo_lg.jpg",
   "source": "https://www.grizzlydiscoveryctr.org/animals/wolves",
   "backup": "https://camperchronicles.com/wp-content/uploads/2022/06/aimg_1088.jpg",
   "local": "assets/reference-c50fee17e728ed4f.jpg"
  },
  {
   "title": {
    "en": "Grizzly & Wolf Discovery Center · grizzly",
    "zh": "熊狼探索中心 · 灰熊"
   },
   "url": "https://cdn.givecloud.co/s/files/2/0000/1040/files/rip-9_1280x960.jpg",
   "source": "https://www.grizzlydiscoveryctr.org/visit",
   "local": "assets/reference-741fdf9252d2897e.jpg"
  },
  {
   "title": {
    "en": "Starlite Yellowstone · hotel exterior",
    "zh": "Starlite Yellowstone · 酒店外观"
   },
   "url": "https://stories.hilton.com/uploads/2025/09/Starlite-Yellowstone-Tapestry-Collection-by-Hilton-Exterior.jpeg",
   "source": "https://stories.hilton.com/releases/starlite-yellowstone-tapestry-collection-by-hilton-now-open",
   "local": "assets/reference-0de3009063cf11ba.jpg"
  },
  {
   "title": {
    "en": "Firehole BBQ · BBQ plate (seasonal)",
    "zh": "Firehole BBQ · 烧烤拼盘（季节性）"
   },
   "url": "https://cdn.casago.com/uploads/sites/65/firehole-bbq-plate-300x296.jpg",
   "source": "https://casago.com/yellowstone/restaurants/firehole-bar-b-que-co",
   "backup": "https://cdn.casago.com/uploads/sites/65/firehole-bbq-exterior-1024x768.jpg",
   "local": "assets/reference-5d48a36a0b9f7506.jpg"
  },
  {
   "title": {
    "en": "Espresso & Ice Cream House · ice cream",
    "zh": "Espresso & Ice Cream House · 冰淇淋"
   },
   "url": "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format%3Dwebp%2Cw%3D720/QwRY54Li1HMwD7oNfqAHGusHlGQeBTQS1zZJYSdVX4",
   "source": "https://www.thetakeout.com/food/espresso-and-ice-cream-house-west-yellowstone/",
   "local": "assets/reference-46b772f24a940da1.webp"
  }
 ],
 [
  {
   "title": {
    "en": "Old Faithful · winter eruption",
    "zh": "老忠实间歇泉 · 冬季喷发"
   },
   "url": "https://upload.wikimedia.org/wikipedia/commons/8/86/Old_Faithful_Geyser_from_Observation_Point_%2849522587816%29.jpg",
   "source": "https://commons.wikimedia.org/wiki/File%3AOld_Faithful_Geyser_from_Observation_Point_%2849522587816%29.jpg",
   "backup": "https://www.yellowstonenationalparklodges.com/content/uploads/2019/12/32523127378_3fcb1f9a0b_k.jpg",
   "local": "assets/reference-58bf40e20a70b06a.jpg"
  },
  {
   "title": {
    "en": "Yellowstone · winter snowcoach",
    "zh": "黄石 · 冬季雪地巴士"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/627527b3cbb8af69cc61a944/ca41401f-f29b-426e-be5c-d8817487f728/West-Yellowstone-Snowcoach-Winter.jpg?format=2500w",
   "source": "https://www.yellowstonevacations.com/tour/west-yellowstone-snowcoach-tours/",
   "local": "assets/reference-b77c4508145686ef.jpg"
  },
  {
   "title": {
    "en": "Running Bear · pecan cinnamon roll",
    "zh": "Running Bear · 山核桃肉桂卷"
   },
   "url": "https://roadfood.com/.image/w_1200%2Ch_675%2Cg_auto%2Cc_fill/MTM6MDAwMDAwMDAwMDI3MTYw/7e593b90-6a95-4ff0-9092-ccb84ec78a39-e1533081464278.jpeg",
   "source": "https://roadfood.com/restaurants/running-bear-pancake-house",
   "local": "assets/reference-a24ce140900f8232.jpg"
  },
  {
   "title": {
    "en": "Geyser Grill · venue",
    "zh": "Geyser Grill · 餐厅"
   },
   "url": "https://www.yellowstonenationalparklodges.com/content/uploads/2017/04/Old-Faithful-Snow-Lodge-Geyser-Grill.jpg",
   "source": "https://www.yellowstonenationalparklodges.com/restaurant/old-faithful-snow-lodge-geyser-grill/",
   "local": "assets/reference-35db2700b3270be5.jpg"
  },
  {
   "title": {
    "en": "Obsidian Dining Room · lodge interior",
    "zh": "Obsidian Dining Room · 餐厅内景"
   },
   "url": "https://www.yellowstonenationalparklodges.com/content/uploads/2017/04/Old-Faithful-Snow-Lodge-Dining-Room-1-1024x687.jpg",
   "source": "https://www.yellowstonenationalparklodges.com/restaurant/old-faithful-snow-lodge-obsidian-dining-room/",
   "local": "assets/reference-09f94ec6c73d2383.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Gardiner · Roosevelt Arch in winter",
    "zh": "加德纳 · 冬季罗斯福拱门"
   },
   "url": "https://1.bp.blogspot.com/-G_dZKCH94Ok/XF56ajybj9I/AAAAAAAA4kg/0P_AZSpsFoIu4pd4c3p4n0V6gkZK0iSeACKgBGAs/s1600/winter%2Barch.jpg",
   "source": "https://www.peternoahthomas.com/2019/02/winter-arch.html",
   "local": "assets/reference-170575fa0b61d0b2.jpg"
  },
  {
   "title": {
    "en": "Bozeman Hot Springs · pools",
    "zh": "Bozeman 温泉 · 泳池"
   },
   "url": "https://www.hotspringslist.com/images/bozeman_hot_springs_usa.webp",
   "source": "https://bozemanhotsprings.co/pools/",
   "local": "assets/reference-079be459de6cfcc6.webp"
  },
  {
   "title": {
    "en": "Yellowstone Hot Springs · outdoor pools",
    "zh": "黄石温泉 · 露天池"
   },
   "url": "https://media-cdn.tripadvisor.com/media/photo-s/17/f0/8d/0b/img-20190615-wa0004-largejpg.jpg",
   "source": "https://yellowstonehotspringsmt.com/",
   "backup": "https://www.visitgardinermt.com/media/com_ingallery/cache/picture_3842834183488693046.jpg",
   "local": "assets/reference-c21b0f4ad7bd22ce.jpg"
  },
  {
   "title": {
    "en": "Corral Villas · lodging",
    "zh": "Corral Villas · 住宿"
   },
   "url": "https://lirp.cdn-website.com/963b14f6/dms3rep/multi/opt/8YB1MSWnS7e-5GzVefy-Ig-1920w.jpg",
   "source": "https://www.corralvillas.com/",
   "local": "assets/reference-bb2a5fd2f9f7fca1.jpg"
  },
  {
   "title": {
    "en": "Costco Bozeman · storefront",
    "zh": "Bozeman Costco · 门店"
   },
   "url": "https://s3-media0.fl.yelpcdn.com/bphoto/Rc7jyPJvqUT-cE5ty0JV9A/l.jpg",
   "source": "https://www.yelp.com/biz/costco-bozeman-3",
   "local": "assets/reference-6eb6a08e95765c9a.jpg"
  },
  {
   "title": {
    "en": "Mammoth Hotel Dining Room · interior",
    "zh": "Mammoth Hotel Dining Room · 餐厅内景"
   },
   "url": "https://www.yellowstonenationalparklodges.com/content/uploads/2023/11/ynp-mammoth-dining1.jpg",
   "source": "https://www.yellowstonenationalparklodges.com/restaurant/mammoth-hotel-dining-room/ynp-mammoth-dining1/",
   "local": "assets/reference-4256044a4b60b8d0.jpg"
  },
  {
   "title": {
    "en": "Follow Yer’ Nose BBQ · smoke shack",
    "zh": "Follow Yer’ Nose BBQ · 烧烤店"
   },
   "url": "https://static.wixstatic.com/media/128e3d_c2eacff776c74adc9f7e7f2d0c422829~mv2.jpg/v1/fill/w_915%2Ch_686%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/128e3d_c2eacff776c74adc9f7e7f2d0c422829~mv2.jpg",
   "source": "https://www.followyernosebbq.com/",
   "local": "assets/reference-bf8121acfc43eab2.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Lamar Valley · winter landscape",
    "zh": "拉马尔山谷 · 冬季风景"
   },
   "url": "https://www.gonomad.com/wp-content/uploads/2020/10/Lamar-Valley.jpg",
   "source": "https://www.nps.gov/places/000/lamar-valley-predators-and-prey.htm",
   "local": "assets/reference-96b2e3e716e8ec37.jpg"
  },
  {
   "title": {
    "en": "Mammoth Hot Springs · winter terraces",
    "zh": "猛犸温泉 · 冬季台地"
   },
   "url": "https://a-us.storyblok.com/f/1017207/4000x5000/74fe4a65ed/45_brynn-pedrick-xf64x7otirg-unsplash-copy.jpg",
   "source": "https://www.wildsam.com/stories/winter-yellowstone-national-park",
   "local": "assets/reference-9cae2be20c5c7bec.jpg"
  },
  {
   "title": {
    "en": "Slough Creek Trail · winter skiers",
    "zh": "Slough Creek 步道 · 冬季滑雪"
   },
   "url": "https://npgallery.nps.gov/GetAsset/48e997bc-48c1-4e82-af96-72dd471fd862/proxymdres.jpg?",
   "source": "https://npgallery.nps.gov/AssetDetail/48e997bc-48c1-4e82-af96-72dd471fd862",
   "backup": "https://npgallery.nps.gov/GetAsset/48e997bc-48c1-4e82-af96-72dd471fd862/proxylores.jpg?",
   "local": "assets/reference-5ffcf32c55423074.jpg"
  },
  {
   "title": {
    "en": "Discovery Center · wolf viewing backup",
    "zh": "熊狼探索中心 · 看狼备选"
   },
   "url": "https://cdn.westyellowstonenet.com/images/content/1268_3072_West_Yellowstone_Zoo_lg.jpg",
   "source": "https://www.grizzlydiscoveryctr.org/animals/wolves",
   "local": "assets/reference-c50fee17e728ed4f.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Astoria Hot Springs Park · soaking pools",
    "zh": "Astoria 温泉公园 · 温泉池"
   },
   "url": "https://www.stjohns.health/images/events/Astoria-Hot-Springs.jpg",
   "source": "https://astoriahotspringspark.org/hot-springs/",
   "local": "assets/reference-ae09af0e347dcfaf.jpg"
  },
  {
   "title": {
    "en": "Snake River · wild-spring reference",
    "zh": "蛇河 · 野温泉参考"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/5fa073017debe0328dda8f9c/1629587995463-3BDQNYG7CFFTF1F0UJ7N/Astoria%2BHot%2BSprings%2B%281%29.jpg",
   "source": "https://www.wanderinraw.com/post/astoria-mineral-hot-springs",
   "local": "assets/reference-b544a29cf27f3196.jpg"
  },
  {
   "title": {
    "en": "Discovery Center · wolves",
    "zh": "熊狼探索中心 · 灰狼"
   },
   "url": "https://cdn.westyellowstonenet.com/images/content/1268_3072_West_Yellowstone_Zoo_lg.jpg",
   "source": "https://www.grizzlydiscoveryctr.org/animals/wolves",
   "backup": "https://camperchronicles.com/wp-content/uploads/2022/06/aimg_1088.jpg",
   "local": "assets/reference-c50fee17e728ed4f.jpg"
  },
  {
   "title": {
    "en": "Hampton Inn Jackson Hole · winter exterior",
    "zh": "Hampton Inn Jackson Hole · 冬季外观"
   },
   "url": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/528930837.jpg?k=04754795b5a247a56b327ff41537fbb53abf44c0eb7e6e0dc7797f484c2dd873&o=",
   "source": "https://www.jacksonholewy.com/directory/hampton-inn-jackson-hole1/",
   "backup": "https://jhcr.imgix.net/images/exterior_winter_shot_2.jpg?auto=compress%2Cformat&fit=max&h=1080&q=80&s=c53cdc2b299ce3be0f7b69b04c9f4e42&w=1920",
   "local": "assets/reference-c2e7326d612ba2af.jpg"
  },
  {
   "title": {
    "en": "The Bistro · appetizer reference",
    "zh": "The Bistro · 前菜参考"
   },
   "url": "https://cdn.sanity.io/images/2t27tguw/production/8a4efd200ae62fc6cd1a65193989eb6d550d778a-3000x2000.jpg?auto=format&rect=296%2C0%2C2704%2C2000&w=1280",
   "source": "https://thecloudveil.com/dining",
   "local": "assets/reference-884bc8e298a859c2.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Fontainebleau Las Vegas · exterior",
    "zh": "Fontainebleau · 酒店外观"
   },
   "url": "https://www.fontainebleaulasvegas.com/uploads/2024/02/1-1-2.jpg",
   "source": "https://www.fontainebleaulasvegas.com/",
   "local": "assets/reference-1b9a59fca3fe0743.jpg"
  },
  {
   "title": {
    "en": "Jackson Hole Airport · terminal view",
    "zh": "杰克逊机场 · 航站楼"
   },
   "url": "https://architizer-prod.imgix.net/media/1498061880255CLB_Gensler-Jackson_Hole_Airport2-6256.jpg?auto=format%2Ccompress&cs=strip&q=60&w=1680",
   "source": "https://www.jacksonhole.com/environment",
   "backup": "https://www.datocms-assets.com/50871/1632326196-winter-air-air-09.jpg?fit=crop&h=480&w=640",
   "local": "assets/reference-b3af7e24469f0d91.jpg"
  },
  {
   "title": {
    "en": "Harry Reid Airport · terminal",
    "zh": "拉斯维加斯机场 · 航站楼"
   },
   "url": "https://storage.googleapis.com/cdn.thenevadaindependent.com/2023/07/REID%20AIRPORT%20052423-5.jpg",
   "source": "https://thenevadaindependent.com/",
   "local": "assets/reference-0247f82ee3900abd.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Vida · avocado toast",
    "zh": "Vida · 牛油果吐司"
   },
   "url": "https://www.fontainebleaulasvegas.com/uploads/2025/06/fountj93556-1_455x455.jpg",
   "source": "https://www.fontainebleaulasvegas.com/dining/restaurants/vida/",
   "local": "assets/reference-ba141e2a1fc56470.jpg"
  },
  {
   "title": {
    "en": "Wynn · atrium reference",
    "zh": "Wynn · 中庭参考"
   },
   "url": "https://images.squarespace-cdn.com/content/v1/58e40f431e5b6c3e98059cf5/1660754489936-S88TX4E0U6EO4GFGJ9T6/Wynn%2BAtrium.jpg",
   "source": "https://www.wynnlasvegas.com/hotel-information/retail",
   "local": "assets/reference-c31c1b7bb063da6c.jpg"
  },
  {
   "title": {
    "en": "Fontainebleau · pool deck reference",
    "zh": "Fontainebleau · 泳池区参考"
   },
   "url": "https://www.fontainebleaulasvegas.com/uploads/2024/08/FBLV_Pool_14-e1722972369680.jpg",
   "source": "https://www.fontainebleaulasvegas.com/experiences/",
   "local": "assets/reference-2bc4ad25cdc6699c.jpg"
  },
  {
   "title": {
    "en": "Washing Potato · dim sum",
    "zh": "Washing Potato · 点心"
   },
   "url": "https://www.fontainebleaulasvegas.com/uploads/2025/06/fountaink95589_745x588_image-5.jpg",
   "source": "https://www.fontainebleaulasvegas.com/dining/restaurants/washing-potato/",
   "local": "assets/reference-8cfbc43e782b1637.jpg"
  },
  {
   "title": {
    "en": "Tacos El Gordo · adobada tacos",
    "zh": "Tacos El Gordo · 腌猪肉塔可"
   },
   "url": "https://lasvegasthenandnow.com/wp-content/uploads/2021/07/Adobada-Tacos-El-Gordo-Taco-1024x768.jpg",
   "source": "https://lasvegasthenandnow.com/how-to-order-at-tacos-el-gordo-las-vegas-a-look-at-the-tacos/",
   "backup": "https://lasvegasthenandnow.com/wp-content/uploads/2021/07/Steak-Taco-at-Tacos-El-Gordo-Las-Vegas-1024x1024.jpg",
   "local": "assets/reference-33a784751002c872.jpg"
  },
  {
   "title": {
    "en": "Chubby Cattle · wagyu BBQ",
    "zh": "Chubby Cattle · 和牛烧烤"
   },
   "url": "https://imgcache.dealmoon.com/fsvrugccache.dealmoon.com/ugc/8f2/c6b/130/b1d28582addc080b60a3196.jpg_1280_1280_3_4e0e.jpg",
   "source": "https://chubbycattle.com/locations/las-vegas/",
   "backup": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/b6/82/0b/caption.jpg?h=-1&s=1&w=1200",
   "local": "assets/reference-6d4119356ea325ac.jpg"
  },
  {
   "title": {
    "en": "Mikiya · wagyu shabu platter",
    "zh": "Mikiya · 涮锅和牛拼盘"
   },
   "url": "https://s6.localdatacdn.com/images/9013409/d_mikiya_wagyu_shabu_house_photo.jpg?q=69b65b304d23a",
   "source": "https://mikiyashabu.com/project/las-vegas-nv/",
   "backup": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/82/42/70/caption.jpg?h=1200&s=1&w=1200",
   "local": "assets/reference-b1b5293d91fe5ce4.jpg"
  },
  {
   "title": {
    "en": "Molly Tea · jasmine tea (Houston store)",
    "zh": "茉莉奶白 · 茉莉鲜奶茶（休斯敦门店）"
   },
   "url": "https://images.axios.com/KRMwy61TV7BsmCamTzeN4rVDLcw=/0x963:5712x4176/1366x768/2026/02/11/1770833807420.jpeg",
   "source": "https://www.axios.com/local/houston/2026/02/13/houston-molly-tea-review",
   "local": "assets/reference-2d0da82b2de09ca7.jpg"
  },
  {
   "title": {
    "en": "Jollibee · Chickenjoy",
    "zh": "Jollibee · 招牌炸鸡"
   },
   "url": "https://cdn.shopify.com/s/files/1/0580/3245/5858/products/jolly-spaghetti-with-2pc-chickenjoy.jpg?v=1635459547",
   "source": "https://www.jollibeefoods.com/",
   "local": "assets/reference-1f8a9f7fa8838dd7.jpg"
  }
 ],
 [
  {
   "title": {
    "en": "Chez Bon Bon · pastry display",
    "zh": "Chez Bon Bon · 糕点柜台"
   },
   "url": "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/4c98e250-82f1-42b0-810e-ec80e4f1d5da/3.jpg",
   "source": "https://joe.coffee/locations/nv/las-vegas/chez-bon-bon-las-vegas/",
   "local": "assets/reference-705e1f392b570c2a.jpg"
  },
  {
   "title": {
    "en": "Harry Reid Airport · terminal",
    "zh": "拉斯维加斯机场 · 航站楼"
   },
   "url": "https://storage.googleapis.com/cdn.thenevadaindependent.com/2023/07/REID%20AIRPORT%20052423-5.jpg",
   "source": "https://thenevadaindependent.com/",
   "local": "assets/reference-0247f82ee3900abd.jpg"
  }
 ]
];
