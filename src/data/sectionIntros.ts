// Intro copy for hub and list pages: a short `lead` under the h1 (replaces
// the page's old one-line intro) and an `about` block under the article list.
//
// Links in `about` are written [label](path), with the path relative to the
// locale (e.g. [NBA predictions](nba/predictions)). SectionAbout.astro turns
// them into links only when that page exists in the locale; otherwise the
// label is printed as plain text. Still, each locale's copy should only talk
// about sections that locale actually has.
//
// Rules for this copy: write it for this page only (no paragraph that would
// still fit after swapping the team / league names), no dates or numbers that
// go stale, no claims the site can't back (live streams, score predictions,
// Taiwan sports lottery), and no "written by AI".

export type SectionIntro = { lead?: string; about: string[] };
type Lang = 'zh-tw' | 'en' | 'th' | 'bn' | 'tl';

export const SECTION_INTROS: Record<string, Partial<Record<Lang, SectionIntro>>> = {
  // ─── NBA hub ─────────────────────────────────────────────────────────────
  // The hub keeps its own lead (the odds/articles description, SEO-tuned in th).
  nba: {
    'zh-tw': {
      about: [
        'NBA 是我們更新最頻繁的分類，內容分成四種。[預測](nba/predictions)是開賽前的判斷，每場都會明確寫出站哪一邊。[預測驗證](nba/verification)在比賽結束後，用官方數據逐條檢查賽前的理由。[趨勢分析](nba/trends)不談單場比賽，談球隊整季的走向。[賽事知識](nba/guides)解釋規則、賽制和盤口怎麼看。',
        '讀賠率時，我們把它當成市場對勝率的估計，不是答案。賠率 1.25 代表市場認為大約八成會贏，不代表一定贏。賽前文章常常是在解釋「為什麼我們的判斷和盤口不一樣」，或「為什麼盤口已經把某個因素算進去了」。',
        '每場預測最後的命中、部分命中或落空，都會記錄在[預測戰績](record)頁，不挑選、不刪除，失準的比賽和命中的比賽一樣列出來。',
      ],
    },
    en: {
      about: [
        'NBA is the section we update most often, and it comes in four kinds of article. [Predictions](nba/predictions) are made before tip-off and always name a side. [Verification](nba/verification) pieces go back after the game and check each pre-game reason against the official numbers. [Trends](nba/trends) leave single games aside and look at where a team\'s season is heading. [Guides](nba/guides) explain the rules, the formats and how to read a betting line.',
        'We treat odds as the market\'s estimate of the chances, not as the answer. Odds of 1.25 mean the market gives a team roughly an 80% chance of winning, not that the win is certain. Much of a pre-game piece is spent explaining why our read differs from the line, or why the line has already priced something in.',
        'Every pick ends up on the [track record](record) page as a hit, a partial hit or a miss. Nothing is picked out or deleted: the misses are listed right next to the hits.',
      ],
    },
    th: {
      about: [
        'NBA เป็นหมวดที่เราอัปเดตบ่อยที่สุด เนื้อหาแบ่งเป็นสี่แบบ [ทำนายผล](nba/predictions) คือการวิเคราะห์ก่อนเกม และระบุชัดทุกเกมว่าเลือกฝั่งไหน [ตรวจสอบผลทำนาย](nba/verification) คือการย้อนกลับมาหลังจบเกม เพื่อเทียบเหตุผลก่อนเกมทีละข้อกับสถิติทางการ [เทรนด์](nba/trends) ไม่พูดถึงเกมเดียว แต่ดูทิศทางของทีมตลอดฤดูกาล ส่วน [ความรู้ NBA](nba/guides) อธิบายกติกา รูปแบบการแข่งขัน และวิธีอ่านราคาต่อรอง',
        'เรามองราคาต่อรองเป็นการประเมินโอกาสของตลาด ไม่ใช่คำตอบ ราคา 1.25 หมายความว่าตลาดให้โอกาสชนะราวแปดในสิบ ไม่ได้แปลว่าชนะแน่ บทวิเคราะห์ก่อนเกมจำนวนมากจึงอธิบายว่าทำไมมุมมองของเราต่างจากราคา หรือทำไมราคาได้คิดปัจจัยบางอย่างไว้แล้ว',
        'ผลของทุกคำทาย ไม่ว่าจะถูก ถูกบางส่วน หรือพลาด จะถูกบันทึกไว้ในหน้า [สถิติผลทำนาย](record) เราไม่คัดเลือกและไม่ลบ เกมที่ทายพลาดก็แสดงไว้เหมือนกับเกมที่ทายถูก',
      ],
    },
    tl: {
      about: [
        'Ang NBA ang seksyong pinakamadalas naming i-update, at may tatlong uri ito ng artikulo. Ang [mga hula](nba/predictions) ay isinusulat bago ang laro at laging may malinaw na pinipiling panig. Ang [beripikasyon](nba/verification) ay bumabalik pagkatapos ng laro para suriin ang bawat dahilan bago ang laro gamit ang opisyal na numero. Ang [trends](nba/trends) ay hindi tungkol sa isang laro kundi sa direksyon ng buong season ng isang koponan.',
        'Tinitingnan namin ang odds bilang tantiya ng merkado sa tsansa, hindi bilang sagot. Ang odds na 1.25 ay nangangahulugang mga 80% ang tsansa ng koponan na manalo ayon sa merkado, hindi na siguradong panalo. Kaya madalas ipinapaliwanag ng mga artikulo bago ang laro kung bakit iba ang basa namin sa linya, o kung bakit nakapresyo na sa linya ang isang bagay.',
        'Nakatala ang bawat hula sa pahinang [track record](record) bilang tama, bahagyang tama o mali. Walang pinipili o binubura: nakalista ang mga mali katabi ng mga tama.',
      ],
    },
    bn: {
      about: [
        'এই বিভাগে NBA-র দুই ধরনের লেখা আছে। [পূর্বাভাস](nba/predictions)-এ মৌসুমের আগে পূর্ব ও পশ্চিম কনফারেন্সের র‍্যাংকিং নিয়ে আমাদের স্পষ্ট মতামত। [গাইড](nba/guides)-এ নিয়ম, প্রতিযোগিতার কাঠামো আর লাইন কীভাবে পড়তে হয় তার ব্যাখ্যা।',
        'আমরা অডসকে সম্ভাবনা নিয়ে বাজারের অনুমান হিসেবে দেখি, উত্তর হিসেবে নয়। 1.25 অডস মানে বাজার মনে করছে দলটির জেতার সম্ভাবনা মোটামুটি ৮০%, জয় নিশ্চিত নয়। আমাদের ম্যাচপূর্ব বিশ্লেষণের বড় অংশই ব্যাখ্যা করে কেন আমাদের মত লাইনের থেকে আলাদা, বা কেন লাইন কোনো বিষয় আগেই হিসাবে ধরে নিয়েছে।',
        'আমাদের সব পূর্বাভাসের ফল [পূর্বাভাসের রেকর্ড](record) পাতায় তালিকাভুক্ত থাকে। কোনো কিছু বেছে নেওয়া বা মুছে ফেলা হয় না: ভুলগুলোও সঠিকগুলোর পাশেই থাকে।',
      ],
    },
  },

  // ─── NBA predictions ─────────────────────────────────────────────────────
  'nba/predictions': {
    'zh-tw': {
      lead: '開賽前的判斷：單場的賽前分析，一次看兩到四場的預測指導，以及季前的東西區排名預測。每場都寫出明確的選擇，不寫「可能」。',
      about: [
        '單場預測主要看四件事：誰缺陣，替補能不能補上；盤口讓幾分，這個數字合不合理；近期連勝或連敗的含金量，也就是對手強不強；以及背靠背、客場連戰這類賽程負擔。例如一支球隊主力缺陣、盤口卻只讓 2.5 分，文章會討論市場是不是低估了缺陣的影響，而不是只看戰績高低。',
        '季前排名預測看的是另一套東西：陣容深度能不能撐過 82 場，明星球員傷癒後的狀態有多少不確定，新組合有沒有真的在場上配合過，以及球隊這一季是想爭冠還是在為未來布局。',
        '每篇的結論都寫出主推的方向，例如「X 獨贏」或「X -2」。有備案時也會寫明，例如「獨贏沒中的話，看小分」。賽後的評分只依照這些寫明的內容，結果收在[NBA 預測驗證](nba/verification)與[預測戰績](record)。賠率是發文當下的 Pinnacle 盤口，開賽前可能還會變動。請理性投注。',
      ],
    },
    en: {
      lead: 'Calls made before tip-off: single-game previews, guides covering two to four games at once, and pre-season East and West standings predictions. Every game gets a clear pick, never a "maybe".',
      about: [
        'A single-game prediction mostly weighs four things: who is out and whether the backup can cover; how many points the line gives and whether that number makes sense; how much a recent winning or losing streak is worth, given who it came against; and schedule load such as back-to-backs and long road trips. When a team is missing a key starter but the line only gives 2.5 points, for example, the piece asks whether the market is underrating the absence instead of just comparing records.',
        'Pre-season standings predictions use a different set of questions: whether the depth chart can last 82 games, how uncertain a star\'s form is after an injury, whether a new pairing has actually played together, and whether the team is trying to win this season or building for a later one.',
        'Every piece ends with its main pick spelled out, such as "X moneyline" or "X -2", and names a fallback when there is one, such as "if the moneyline misses, the under". Grading after the game uses only what was written down, and the results are collected in [NBA verification](nba/verification) and on the [track record](record) page. Odds are Pinnacle lines at the time of writing and can move before tip-off. Please bet responsibly.',
      ],
    },
    th: {
      lead: 'การวิเคราะห์ก่อนเกม: บทวิเคราะห์รายคู่ ไกด์ที่รวมสองถึงสี่เกมในบทเดียว และการทำนายอันดับสายตะวันออกและตะวันตกก่อนเปิดฤดูกาล ทุกเกมมีตัวเลือกที่ชัดเจน ไม่มีคำว่า "อาจจะ"',
      about: [
        'การทำนายรายเกมดูสี่เรื่องหลัก: ใครไม่ได้ลงเล่น และตัวสำรองเติมได้หรือไม่ แต้มต่อเท่าไร และตัวเลขนั้นสมเหตุสมผลหรือเปล่า ชนะหรือแพ้ติดกันช่วงหลังมีน้ำหนักแค่ไหน เมื่อดูว่าเจอคู่แข่งระดับใด และภาระตารางแข่งอย่างเกมติดกันสองวันหรือการออกเยือนยาว ๆ เช่น ถ้าทีมหนึ่งขาดตัวหลักแต่ราคาต่อแค่ 2.5 แต้ม บทความจะตั้งคำถามว่าตลาดประเมินผลของการขาดตัวต่ำไปหรือไม่ แทนที่จะดูแค่สถิติแพ้ชนะ',
        'การทำนายอันดับก่อนฤดูกาลใช้ชุดคำถามอีกแบบ: ความลึกของทีมพอสำหรับ 82 เกมหรือไม่ ฟอร์มของซูเปอร์สตาร์หลังหายเจ็บไม่แน่นอนแค่ไหน คู่หูใหม่เคยเล่นด้วยกันจริงหรือยัง และทีมตั้งใจลุ้นแชมป์ฤดูกาลนี้ หรือกำลังวางรากฐานเพื่ออนาคต',
        'ทุกบทความสรุปคำทายหลักไว้ชัดเจน เช่น "X ชนะ" หรือ "X -2" และถ้ามีตัวเลือกสำรองก็จะระบุไว้ เช่น "ถ้าราคาชนะไม่เข้า ให้ดูต่ำ" การให้คะแนนหลังเกมยึดเฉพาะสิ่งที่เขียนไว้ ผลทั้งหมดรวมอยู่ใน[ตรวจสอบผลทำนาย NBA](nba/verification) และหน้า[สถิติผลทำนาย](record) ราคาต่อรองเป็นราคา Pinnacle ณ วันที่เขียน และอาจขยับก่อนเกมเริ่ม โปรดเดิมพันอย่างมีสติ',
      ],
    },
    tl: {
      lead: 'Mga hula bago ang laro: preview ng iisang laro at mga gabay na sumasaklaw sa dalawa hanggang apat na laro nang sabay. Bawat laro ay may malinaw na pick, walang "baka".',
      about: [
        'Apat na bagay ang pangunahing tinitimbang sa hula para sa isang laro: sino ang wala at kung kaya itong punan ng kapalit; ilang puntos ang ibinibigay ng linya at kung may saysay ang numerong iyon; gaano kahalaga ang kamakailang sunod-sunod na panalo o talo, depende sa kung sino ang kalaban; at ang bigat ng iskedyul gaya ng back-to-back at mahabang road trip. Halimbawa, kapag wala ang isang pangunahing starter pero 2.5 puntos lang ang linya, tinatanong ng artikulo kung minamaliit ng merkado ang pagliban, sa halip na ikumpara lang ang mga rekord.',
        'Bawat artikulo ay nagtatapos sa malinaw na main pick, gaya ng "X moneyline" o "X -2", at may nakasulat na fallback kung mayroon, gaya ng "kung hindi tumama ang moneyline, ang under". Ang grading pagkatapos ng laro ay batay lang sa nakasulat, at nakatipon ang mga resulta sa [beripikasyon ng NBA](nba/verification) at sa pahinang [track record](record). Ang odds ay mga linya ng Pinnacle sa oras ng pagsulat at maaaring gumalaw bago ang laro. Pumusta nang responsable.',
      ],
    },
    bn: {
      lead: 'মৌসুম শুরুর আগে পূর্ব ও পশ্চিম কনফারেন্সের র‍্যাংকিং নিয়ে আমাদের পূর্বাভাস, প্রতিটি দলের অবস্থান নিয়ে স্পষ্ট মতামত সহ।',
      about: [
        'মৌসুমের র‍্যাংকিং পূর্বাভাসে আমরা কয়েকটি প্রশ্ন দেখি: দলের গভীরতা ৮২ ম্যাচ টিকিয়ে রাখতে পারবে কি না, চোট থেকে ফেরার পর তারকা খেলোয়াড়ের ফর্ম কতটা অনিশ্চিত, নতুন জুটি সত্যিই একসঙ্গে খেলেছে কি না, আর দলটি এই মৌসুমে শিরোপার জন্য লড়ছে নাকি ভবিষ্যতের জন্য দল গড়ছে।',
        'শুধু তারকা খেলোয়াড়ের নাম দেখে র‍্যাংকিং ঠিক করা যায় না। দুজন বড় তারকা একই দলে এলেই দল ভালো হয় না, যদি তাদের খেলার ধরন একে অপরের সঙ্গে না মেলে। তাই প্রতিটি দলের জন্য আমরা লিখি কোন বিষয়টি তাদের অবস্থান সবচেয়ে বেশি ঠিক করবে।',
        'অডস হলো লেখার সময়ের Pinnacle লাইন, পরে বদলাতে পারে। নিয়ম ও লাইন বোঝার জন্য আমাদের [NBA গাইড](nba/guides) দেখুন। দায়িত্বশীলভাবে বাজি ধরুন।',
      ],
    },
  },

  // ─── NBA verification ────────────────────────────────────────────────────
  'nba/verification': {
    'zh-tw': {
      lead: '比賽結束後，回頭核對賽前預測：哪些理由說中了，哪些說中結果卻說錯原因，哪些完全沒發生。',
      about: [
        '評分只看賽前主推的方向。主推命中算 ✅。主推沒中、但文章事先寫明的備案命中，算 ⚠️。其餘算 ❌。傷病等原因導致比賽前提不成立的場次不計入。文章裡順帶提到、但沒有列為備案的讓分或大小分，不會拿來把落空改成部分命中。',
        '數據以 NBA 官方 box score 為準；缺陣原因、各節比分、禁區和快攻得分則參考 ESPN。我們不只看比分，也看比分是怎麼來的：贏 12 分的比賽，可能是靠對手三分 8 投 1 中送的。一場比賽「結果對、理由錯」也會照實寫出來，因為下一次這個理由還會被拿來用。',
        '所有評分都會同步到[預測戰績](record)頁，可以看到 NBA 至今的命中率、每月成績，以及我們自己最想檢討的幾場失準。',
      ],
    },
    en: {
      lead: 'After the final buzzer, we go back over the pre-game picks: which reasons held up, which got the result right for the wrong reason, and which never happened at all.',
      about: [
        'Grading looks only at the main pick. If the main pick lands, it is a ✅. If it misses but a fallback the article named in advance lands, it is a ⚠️. Anything else is a ❌. Games where an injury or similar removed the premise of the pick are left out. A spread or total the article only mentioned in passing, without naming it as a fallback, is never used to turn a miss into a partial hit.',
        'The numbers come from the official NBA box score; reasons for absences, quarter scores, paint points and fast-break points come from ESPN. We look at how a score came about, not only at the score: a 12-point win can be handed over by an opponent shooting 1 for 8 from three. A game where the result was right but the reasoning was wrong gets written up as exactly that, because the same reasoning will be used again next time.',
        'Every grade is carried over to the [track record](record) page, which shows the NBA hit rate so far, the month-by-month results and the misses we most want to learn from.',
      ],
    },
    th: {
      lead: 'หลังจบเกม เราย้อนกลับไปตรวจคำทายก่อนเกม: เหตุผลไหนถูก เหตุผลไหนได้ผลถูกแต่ด้วยเหตุผลที่ผิด และเหตุผลไหนไม่เกิดขึ้นเลย',
      about: [
        'การให้คะแนนดูเฉพาะคำทายหลัก ถ้าคำทายหลักถูก ได้ ✅ ถ้าคำทายหลักพลาด แต่ตัวเลือกสำรองที่บทความระบุไว้ล่วงหน้าเข้า ได้ ⚠️ นอกนั้นเป็น ❌ เกมที่สมมติฐานของคำทายหายไปเพราะอาการบาดเจ็บหรือเหตุคล้ายกันจะไม่นับ แต้มต่อหรือสกอร์รวมที่บทความแค่พูดถึงผ่าน ๆ โดยไม่ได้ระบุเป็นตัวเลือกสำรอง จะไม่ถูกนำมาเปลี่ยนผลพลาดให้เป็นถูกบางส่วน',
        'ตัวเลขยึดตาม box score ทางการของ NBA ส่วนสาเหตุที่ผู้เล่นไม่ได้ลง คะแนนรายควอเตอร์ แต้มในเขตสี และแต้มจากเกมบุกเร็ว อ้างอิงจาก ESPN เราไม่ได้ดูแค่สกอร์ แต่ดูว่าสกอร์นั้นเกิดขึ้นได้อย่างไร ชัยชนะ 12 แต้มอาจมาจากคู่แข่งยิงสามแต้มลงแค่ 1 จาก 8 ก็ได้ เกมที่ผลถูกแต่เหตุผลผิดจะถูกเขียนไว้ตามจริง เพราะเหตุผลเดียวกันจะถูกนำมาใช้อีกในครั้งหน้า',
        'ผลการให้คะแนนทั้งหมดถูกรวมไว้ในหน้า[สถิติผลทำนาย](record) ซึ่งแสดงอัตราทายถูกของ NBA จนถึงตอนนี้ ผลรายเดือน และเกมที่ทายพลาดซึ่งเราอยากทบทวนมากที่สุด',
      ],
    },
    tl: {
      lead: 'Pagkatapos ng laro, binabalikan namin ang mga hula: aling dahilan ang tumama, alin ang tama ang resulta pero mali ang dahilan, at alin ang hindi nangyari.',
      about: [
        'Ang main pick lang ang tinitingnan sa grading. Kapag tumama ang main pick, ✅ ito. Kapag mali ito pero tumama ang fallback na pinangalanan na ng artikulo bago ang laro, ⚠️ ito. Ang iba ay ❌. Hindi isinasama ang mga laro kung saan nawala ang batayan ng hula dahil sa injury o katulad nito. Ang spread o total na nabanggit lang nang pahapyaw, at hindi pinangalanang fallback, ay hindi kailanman ginagamit para gawing bahagyang tama ang isang mali.',
        'Galing sa opisyal na box score ng NBA ang mga numero; galing naman sa ESPN ang mga dahilan ng pagliban, iskor bawat quarter, puntos sa paint at fast-break points. Hindi lang ang iskor ang tinitingnan namin kundi kung paano ito nangyari: ang panalong may 12 puntos na lamang ay maaaring dahil 1 sa 8 lang ang tira sa tres ng kalaban. Ang larong tama ang resulta pero mali ang dahilan ay isinusulat nang ganoon mismo, dahil gagamitin ulit ang parehong dahilan sa susunod.',
        'Lahat ng grado ay nakatala rin sa pahinang [track record](record), kung saan makikita ang hit rate sa NBA hanggang ngayon, ang resulta bawat buwan, at ang mga maling hula na pinakagusto naming pag-aralan.',
      ],
    },
  },

  // ─── NBA trends ──────────────────────────────────────────────────────────
  'nba/trends': {
    'zh-tw': {
      lead: '不談單場比賽，談球隊整季的走向：分區前瞻、開季健檢、交易流言整理。',
      about: [
        '這裡的文章回答的是比單場勝負更大的問題：一支球隊補進明星後，真的離冠軍更近了嗎？戰績不錯的球隊，是靠實力還是賽程比較輕鬆？季前我們為六個分區各寫了一篇前瞻，把每個分區的排名判斷和理由寫清楚；開季後再針對變化最大的球隊寫健檢，對照季前的判斷，看哪裡正確、哪裡需要修正。',
        '趨勢文章也是單場預測的背景資料。寫某支球隊的賽前預測時，我們會回頭參考它的趨勢文章，讓整季的判斷和單場的判斷互相一致。如果兩者對不上，通常代表有東西變了，這本身就值得寫成一篇。',
        '想看單場的具體判斷，請到[NBA 預測](nba/predictions)；想看判斷事後準不準，請到[NBA 預測驗證](nba/verification)。',
      ],
    },
    en: {
      lead: 'Not single games but where a team\'s season is heading: division previews, early-season check-ups and trade-rumor round-ups.',
      about: [
        'These pieces take on questions bigger than one result. Does adding a star really bring a team closer to a title? Is a good record down to quality or to a soft schedule? Before the season we wrote a preview for each of the six divisions, setting out how we expected each one to finish and why. Once the season is under way, we write check-ups on the teams that changed most and hold them up against the pre-season calls to see what held and what needs correcting.',
        'Trend pieces are also the background for single-game predictions. When we preview a team\'s game, we go back to its trend pieces so that the season-long view and the single-game call agree. When the two don\'t line up, it usually means something has changed, and that is worth a piece of its own.',
        'For specific single-game calls, see [NBA predictions](nba/predictions); to see how those calls held up afterwards, see [NBA verification](nba/verification).',
      ],
    },
    th: {
      lead: 'ไม่ใช่เกมเดียว แต่เป็นทิศทางของทีมตลอดฤดูกาล: พรีวิวรายดิวิชั่น การตรวจสุขภาพทีมช่วงต้นฤดูกาล และการสรุปข่าวลือเทรด',
      about: [
        'บทความในหมวดนี้ตอบคำถามที่ใหญ่กว่าผลเกมเดียว ทีมที่ได้ซูเปอร์สตาร์มาเพิ่มเข้าใกล้แชมป์จริงหรือไม่ สถิติที่ดีมาจากฝีมือหรือตารางแข่งที่เบา ก่อนเปิดฤดูกาลเราเขียนพรีวิวให้ครบทั้งหกดิวิชั่น พร้อมอันดับที่คาดและเหตุผล เมื่อฤดูกาลเริ่มแล้ว เราเขียนตรวจสุขภาพทีมที่เปลี่ยนไปมากที่สุด แล้วเทียบกับมุมมองก่อนฤดูกาลว่าอะไรถูก อะไรต้องปรับ',
        'บทความเทรนด์ยังเป็นข้อมูลพื้นฐานของการทำนายรายเกม เวลาเขียนบทวิเคราะห์ก่อนเกมของทีมใด เราจะย้อนกลับไปดูบทความเทรนด์ของทีมนั้น เพื่อให้มุมมองทั้งฤดูกาลกับคำทายรายเกมสอดคล้องกัน ถ้าสองอย่างนี้ไม่ตรงกัน มักแปลว่ามีบางอย่างเปลี่ยนไปแล้ว และนั่นก็คุ้มที่จะเขียนเป็นอีกบทหนึ่ง',
        'อ่านคำทายรายเกมได้ที่[ทำนายผล NBA](nba/predictions) และดูว่าคำทายเหล่านั้นแม่นแค่ไหนได้ที่[ตรวจสอบผลทำนาย NBA](nba/verification)',
      ],
    },
    tl: {
      lead: 'Hindi tungkol sa isang laro kundi sa direksyon ng season ng isang koponan: mga season check at buod ng mga trade rumor.',
      about: [
        'Mas malalaking tanong ang sinasagot dito kaysa sa resulta ng isang laro. Talaga bang lumalapit sa titulo ang isang koponan kapag nagdagdag ito ng bituin? Galing ba sa galing ang magandang rekord, o sa magaan na iskedyul? Kapag umaandar na ang season, sumusulat kami ng season check para sa mga koponang pinakamalaki ang ipinagbago, at ikinukumpara ito sa inaasahan bago ang season para makita kung ano ang tama at ano ang kailangang itama.',
        'Ang mga trend article din ang batayan ng mga hula para sa iisang laro. Kapag nag-preview kami ng laro ng isang koponan, binabalikan namin ang mga trend article nito para magkatugma ang pananaw sa buong season at ang pick sa larong iyon. Kapag hindi sila magkatugma, kadalasan ay may nagbago, at sapat na iyon para maging hiwalay na artikulo.',
        'Para sa mga pick sa bawat laro, tingnan ang [mga hula sa NBA](nba/predictions); para makita kung tumama ang mga iyon, tingnan ang [beripikasyon ng NBA](nba/verification).',
      ],
    },
  },

  // ─── NBA guides ──────────────────────────────────────────────────────────
  'nba/guides': {
    'zh-tw': {
      lead: 'NBA 的規則、賽制和盤口入門：附加賽、季後賽怎麼排、薪資帽與交易截止日，以及讓分盤和大小分怎麼看。',
      about: [
        '這些文章不追蹤比賽，而是說明看比賽、讀盤口時會用到的基本知識。像附加賽為什麼是第 7 到第 10 名、球隊為什麼要在交易截止日前湊薪資、讓分盤為什麼會在開賽前移動，這些問題的答案不太會隨著賽季改變，所以寫成可以長期參考的說明。',
        '盤口相關的文章，重點放在常見的誤解。例如「熱門隊贏球就好」：讓分盤要的是贏夠分數，大比分領先後進入垃圾時間、被對手追近，是讓分最典型的輸法。盤口在開賽前移動一兩分，通常來自傷兵消息、大眾資金和專業玩家這三股力量，不一定代表有人知道內幕。理解這些，比記住某一場的數字更有用。',
        '預測文和驗證文裡提到的術語，大多可以在這裡找到解釋。看完規則後，可以到[NBA 預測](nba/predictions)看這些知識在實際比賽判斷裡怎麼使用。',
      ],
    },
    en: {
      lead: 'The NBA\'s rules, formats and betting basics: the play-in, how the playoffs are seeded, the salary cap and trade deadline, and how to read spreads and totals.',
      about: [
        'These pieces don\'t follow games; they explain the background you need to watch a game or read a line. Why the play-in covers seeds 7 to 10, why teams scramble to match salaries before the trade deadline, why a spread moves before tip-off: the answers to these questions barely change from season to season, so they are written as references you can come back to.',
        'The betting pieces focus on common misunderstandings. Take "the favourite only has to win": a spread has to be won by enough points, and a big lead that drifts away in garbage time is the classic way to lose one. When a line moves a point or two before tip-off, it is usually down to three forces, injury news, public money and professional bettors, not a sign that someone has inside information. Understanding that is worth more than remembering any one game\'s number.',
        'Most of the terms used in our predictions and verification pieces are explained here. Once the rules are clear, [NBA predictions](nba/predictions) show how they feed into real game calls.',
      ],
    },
    th: {
      lead: 'กติกา รูปแบบการแข่งขัน และพื้นฐานราคาต่อรองของ NBA: เพลย์อิน การจัดอันดับเพลย์ออฟ เพดานเงินเดือนและเส้นตายการเทรด รวมถึงวิธีอ่านแต้มต่อและสกอร์รวม',
      about: [
        'บทความเหล่านี้ไม่ได้ติดตามเกม แต่อธิบายพื้นฐานที่ต้องรู้เวลาดูเกมหรืออ่านราคา เช่น ทำไมเพลย์อินเป็นอันดับ 7 ถึง 10 ทำไมทีมต้องจัดเงินเดือนให้ลงตัวก่อนเส้นตายการเทรด หรือทำไมแต้มต่อขยับก่อนเกมเริ่ม คำตอบของคำถามเหล่านี้แทบไม่เปลี่ยนในแต่ละฤดูกาล จึงเขียนเป็นคู่มือที่กลับมาอ่านได้เรื่อย ๆ',
        'บทความเรื่องราคาต่อรองเน้นความเข้าใจผิดที่พบบ่อย เช่น "ทีมต่อแค่ชนะก็พอ" แต้มต่อต้องชนะให้ได้ระยะ และการนำห่างแล้วถูกไล่มาในช่วงท้ายเกมที่ผลขาดไปแล้ว คือรูปแบบการแพ้แต้มต่อที่พบบ่อยที่สุด ส่วนราคาที่ขยับหนึ่งถึงสองแต้มก่อนเกม มักมาจากสามแรง คือข่าวอาการบาดเจ็บ เงินของคนทั่วไป และนักเดิมพันมืออาชีพ ไม่ได้แปลว่ามีคนรู้ข้อมูลวงใน การเข้าใจเรื่องนี้มีประโยชน์กว่าการจำตัวเลขของเกมใดเกมหนึ่ง',
        'ศัพท์ส่วนใหญ่ที่ใช้ในบทวิเคราะห์และบทตรวจสอบผลของเรามีคำอธิบายอยู่ที่นี่ เมื่อเข้าใจกติกาแล้ว ลองดู[ทำนายผล NBA](nba/predictions) ว่าความรู้เหล่านี้ถูกนำไปใช้ในการวิเคราะห์เกมจริงอย่างไร',
      ],
    },
    bn: {
      lead: 'NBA-র নিয়ম, প্রতিযোগিতার কাঠামো ও বাজির মৌলিক বিষয়: প্লে-ইন, প্লে-অফের সিডিং, স্যালারি ক্যাপ ও ট্রেড ডেডলাইন, আর স্প্রেড ও টোটাল কীভাবে পড়তে হয়।',
      about: [
        'এই লেখাগুলো কোনো ম্যাচ অনুসরণ করে না; খেলা দেখা বা লাইন পড়ার জন্য যে মৌলিক জ্ঞান লাগে তা ব্যাখ্যা করে। প্লে-ইন কেন ৭ থেকে ১০ নম্বর দল নিয়ে, ট্রেড ডেডলাইনের আগে দলগুলো কেন বেতন মেলাতে ব্যস্ত হয়, খেলা শুরুর আগে স্প্রেড কেন নড়ে: এসব প্রশ্নের উত্তর মৌসুম থেকে মৌসুমে প্রায় বদলায় না, তাই এগুলো বারবার ফিরে দেখার মতো গাইড হিসেবে লেখা।',
        'বাজি-সংক্রান্ত লেখাগুলো সাধারণ ভুল ধারণার ওপর জোর দেয়। যেমন "ফেভারিট দল জিতলেই যথেষ্ট": স্প্রেডে যথেষ্ট ব্যবধানে জিততে হয়, আর বড় লিড নিয়ে শেষ দিকে গারবেজ টাইমে ব্যবধান কমে যাওয়াই স্প্রেড হারার সবচেয়ে চেনা উপায়। খেলার আগে লাইন এক-দুই পয়েন্ট নড়লে সাধারণত তার পেছনে থাকে তিনটি শক্তি: চোটের খবর, সাধারণ বাজিকরদের টাকা আর পেশাদার বাজিকর, এর মানে এই নয় যে কেউ ভেতরের খবর জানে। এটা বোঝা কোনো একটি ম্যাচের সংখ্যা মনে রাখার চেয়ে বেশি কাজের।',
        'নিয়মগুলো বোঝার পর [NBA পূর্বাভাস](nba/predictions)-এ দেখুন এই জ্ঞান বাস্তব বিশ্লেষণে কীভাবে কাজে লাগে।',
      ],
    },
  },
  // ─── Football hub ────────────────────────────────────────────────────────
  football: {
    'zh-tw': {
      lead: '足球分成三個區：五大聯賽、歐冠，以及已經結束的 2026 世界盃。每個區都有賽前預測、賽後驗證和賽事知識。',
      about: [
        '我們的足球內容以十支球隊為中心：英超六強（Arsenal、Manchester City、Manchester United、Tottenham、Chelsea、Liverpool），加上 Barcelona、Real Madrid、Bayern Munich、PSG。英超的預測一輪寫六強的比賽；這十隊在歐冠出賽時，[歐冠](football/champions-league)也會寫。',
        '西甲、德甲、法甲的國內聯賽，我們通常不寫單場預測，因為這幾個聯賽的強弱差距大，豪門對中下游球隊的比賽，分析價值不高。例外是兩強直接對決，例如西班牙國家德比。',
        '每一篇預測都有可以核對的結論，比賽結束後會在[五大聯賽預測驗證](football/leagues/verification)和[歐冠預測驗證](football/champions-league/verification)逐場檢討，所有成績彙整在[預測戰績](record)頁。世界盃的分析與規則說明保留在[2026 世界盃](football/world-cup)區，作為存檔。',
      ],
    },
    en: {
      lead: 'Football is split into three areas: the Top 5 Leagues, the Champions League and the finished 2026 World Cup. Each has pre-match predictions, post-match verification and guides.',
      about: [
        'Our football coverage centres on ten clubs: the Premier League big six (Arsenal, Manchester City, Manchester United, Tottenham, Chelsea, Liverpool) plus Barcelona, Real Madrid, Bayern Munich and PSG. Each Premier League round gets a prediction guide covering the big six\'s games, and when these ten play in Europe, the [Champions League](football/champions-league) section covers them too.',
        'We usually don\'t write single-match predictions for domestic La Liga, Bundesliga or Ligue 1 games. The gap between the top clubs and the rest is wide enough in those leagues that a giant against a mid-table side has little to analyse. The exception is a direct meeting of the top two, such as El Clásico.',
        'Every prediction ends in a conclusion that can be checked. After the games, each pick is reviewed in [Top 5 Leagues verification](football/leagues/verification) and [Champions League verification](football/champions-league/verification), and all results are collected on the [track record](record) page. The World Cup analysis and rules explainers stay in the [2026 World Cup](football/world-cup) area as an archive.',
      ],
    },
    th: {
      lead: 'ฟุตบอลแบ่งเป็นสามส่วน: 5 ลีกใหญ่ แชมเปียนส์ลีก และฟุตบอลโลก 2026 ที่จบไปแล้ว ทุกส่วนมีบทวิเคราะห์ก่อนเกม บทตรวจสอบผลหลังเกม และบทความความรู้',
      about: [
        'เนื้อหาฟุตบอลของเราเน้นสิบสโมสร: บิ๊กซิกซ์พรีเมียร์ลีก (Arsenal, Manchester City, Manchester United, Tottenham, Chelsea, Liverpool) บวก Barcelona, Real Madrid, Bayern Munich และ PSG พรีเมียร์ลีกแต่ละนัดมีไกด์ทำนายผลเกมของบิ๊กซิกซ์ และเมื่อสิบทีมนี้ลงเล่นในยุโรป ส่วน[แชมเปียนส์ลีก](football/champions-league)ก็จะเขียนถึงด้วย',
        'เรามักไม่เขียนบททำนายรายเกมสำหรับลีกในประเทศของลาลีกา บุนเดสลีกา และลีกเอิง เพราะช่องว่างระหว่างทีมหัวตารางกับทีมอื่นในลีกเหล่านี้กว้างมาก เกมระหว่างทีมยักษ์กับทีมกลางตารางจึงมีเรื่องให้วิเคราะห์ไม่มาก ข้อยกเว้นคือเกมที่สองทีมหัวตารางเจอกันเอง เช่น เอล กลาซิโก',
        'ทุกบทวิเคราะห์มีข้อสรุปที่ตรวจสอบได้ หลังจบเกม เราทบทวนทีละเกมใน[ตรวจสอบผลทำนาย 5 ลีกใหญ่](football/leagues/verification) และ[ตรวจสอบผลทำนายแชมเปียนส์ลีก](football/champions-league/verification) และรวมผลทั้งหมดไว้ในหน้า[สถิติผลทำนาย](record) ส่วนบทวิเคราะห์และคู่มือกติกาฟุตบอลโลกยังเก็บไว้ในส่วน[ฟุตบอลโลก 2026](football/world-cup)เป็นคลังข้อมูล',
      ],
    },
    bn: {
      lead: 'ফুটবল তিন ভাগে ভাগ করা: শীর্ষ ৫ লিগ, চ্যাম্পিয়নস লিগ এবং শেষ হয়ে যাওয়া ২০২৬ বিশ্বকাপ। প্রতিটি ভাগে আছে ম্যাচপূর্ব পূর্বাভাস, ম্যাচ-পরবর্তী যাচাই ও গাইড।',
      about: [
        'আমাদের ফুটবল কভারেজ দশটি ক্লাবকে ঘিরে: প্রিমিয়ার লিগের বিগ সিক্স (Arsenal, Manchester City, Manchester United, Tottenham, Chelsea, Liverpool), সঙ্গে Barcelona, Real Madrid, Bayern Munich ও PSG। প্রিমিয়ার লিগের প্রতি রাউন্ডে বিগ সিক্সের ম্যাচ নিয়ে একটি পূর্বাভাস গাইড থাকে, আর এই দশ দল ইউরোপে খেললে [চ্যাম্পিয়নস লিগ](football/champions-league) বিভাগেও লেখা হয়।',
        'লা লিগা, বুন্দেসলিগা ও লিগ ১-এর ঘরোয়া ম্যাচ নিয়ে আমরা সাধারণত আলাদা পূর্বাভাস লিখি না। এই লিগগুলোতে শীর্ষ দলগুলোর সঙ্গে বাকিদের ব্যবধান এত বড় যে মাঝারি দলের বিপক্ষে বড় দলের ম্যাচে বিশ্লেষণের তেমন কিছু থাকে না। ব্যতিক্রম হলো শীর্ষ দুই দলের সরাসরি লড়াই, যেমন এল ক্লাসিকো।',
        'প্রতিটি পূর্বাভাসের শেষে এমন সিদ্ধান্ত থাকে যা যাচাই করা যায়। ম্যাচের পর [শীর্ষ ৫ লিগ যাচাই](football/leagues/verification) ও [চ্যাম্পিয়নস লিগ যাচাই](football/champions-league/verification)-এ প্রতিটি পূর্বাভাস পর্যালোচনা করা হয়, আর সব ফল [পূর্বাভাসের রেকর্ড](record) পাতায় জমা থাকে। বিশ্বকাপের নিয়ম-ব্যাখ্যা [২০২৬ বিশ্বকাপ](football/world-cup) অংশে সংরক্ষিত আছে।',
      ],
    },
    tl: {
      lead: 'Hinati ang football sa tatlong bahagi: ang Top 5 Leagues, ang Champions League at ang tapos nang 2026 World Cup.',
      about: [
        'Nakasentro ang aming football coverage sa sampung club: ang big six ng Premier League (Arsenal, Manchester City, Manchester United, Tottenham, Chelsea, Liverpool), kasama ang Barcelona, Real Madrid, Bayern Munich at PSG.',
        'Kadalasan ay hindi kami sumusulat ng hula para sa iisang laro sa domestic na La Liga, Bundesliga o Ligue 1. Napakalaki ng agwat ng mga nangungunang club sa iba sa mga ligang iyon, kaya kakaunti ang masusuri sa laban ng isang higante kontra sa isang mid-table na koponan. Ang eksepsiyon ay ang direktang tapatan ng dalawang nangunguna, gaya ng El Clásico.',
        'Lahat ng aming hula ay may konklusyong masusuri, at nakatala ang mga resulta sa pahinang [track record](record).',
      ],
    },
  },

  // ─── Top 5 Leagues hub ───────────────────────────────────────────────────
  'football/leagues': {
    'zh-tw': {
      lead: '上方是五大聯賽近期賽程與賠率，每天更新賽程；寫過預測的比賽會附上「完整預測指導」連結。下方是最新的預測與分析文章。',
      about: [
        '五大聯賽區的重心是英超。每一輪我們會挑出六強的比賽寫一篇預測指導，賽後再寫一篇驗證；另外還有季前總覽、轉會窗盤點和單隊戰術分析。',
        '這裡的賠率是我們第一次抓到這場比賽時的盤口，之後不會覆蓋，比較接近開盤時市場的看法。開賽前的賠率可能已經移動，文章裡的賠率則是發文前重新抓取的數字，兩者不一定相同。',
        '想從頭了解各聯賽的差異，可以先看[五大聯賽賽事知識](football/leagues/guides)裡的風格解析；想看整季的走向，請到[五大聯賽趨勢分析](football/leagues/trends)。',
      ],
    },
    en: {
      lead: 'Above: upcoming Top 5 Leagues fixtures and odds, with new fixtures added daily; games we have written up link to the full prediction guide. Below: the latest predictions and analysis.',
      about: [
        'The Premier League is the centre of this section. Every round we write a prediction guide on the big six\'s games and a verification piece afterwards, alongside pre-season overviews, transfer-window round-ups and single-team tactical analysis.',
        'The odds shown here are the line we first recorded for each fixture and are not overwritten later, so they are closer to the market\'s opening view. The odds may have moved by kick-off, and the odds in our articles are re-fetched just before publishing, so the two don\'t always match.',
        'To start with how the leagues differ, see the style breakdown in [Top 5 Leagues guides](football/leagues/guides); for how the season is shaping up, see [Top 5 Leagues trends](football/leagues/trends).',
      ],
    },
    th: {
      lead: 'ด้านบนคือโปรแกรมและราคาต่อรอง 5 ลีกใหญ่ เพิ่มโปรแกรมใหม่ทุกวัน เกมที่เรามีบทวิเคราะห์จะมีลิงก์ไปยังไกด์ทำนายผลฉบับเต็ม ด้านล่างคือบททำนายและบทวิเคราะห์ล่าสุด',
      about: [
        'ศูนย์กลางของส่วนนี้คือพรีเมียร์ลีก ทุกนัดเราเขียนไกด์ทำนายผลเกมของบิ๊กซิกซ์ และเขียนบทตรวจสอบผลหลังเกม นอกจากนี้ยังมีภาพรวมก่อนฤดูกาล สรุปตลาดซื้อขาย และบทวิเคราะห์แทคติกรายทีม',
        'ราคาต่อรองในหน้านี้เป็นราคาที่เราบันทึกครั้งแรกของแต่ละเกม และจะไม่ถูกเขียนทับภายหลัง จึงใกล้เคียงกับมุมมองของตลาดตอนเปิดราคา ราคาอาจขยับไปแล้วก่อนเตะ ส่วนราคาในบทความดึงใหม่ก่อนเผยแพร่ ตัวเลขทั้งสองจึงไม่จำเป็นต้องตรงกัน',
        'ถ้าอยากเริ่มจากความแตกต่างของแต่ละลีก ลองอ่านบทวิเคราะห์สไตล์ลีกใน[ความรู้ 5 ลีกใหญ่](football/leagues/guides) และดูทิศทางของฤดูกาลได้ที่[เทรนด์ 5 ลีกใหญ่](football/leagues/trends)',
      ],
    },
    bn: {
      lead: 'ওপরে শীর্ষ ৫ লিগের আসন্ন ম্যাচ ও অডস, প্রতিদিন নতুন ম্যাচ যোগ হয়; যেসব ম্যাচ নিয়ে আমরা লিখেছি সেগুলোতে পূর্ণ পূর্বাভাস গাইডের লিংক আছে। নিচে সর্বশেষ পূর্বাভাস ও বিশ্লেষণ।',
      about: [
        'এই বিভাগের কেন্দ্রে প্রিমিয়ার লিগ। প্রতি রাউন্ডে আমরা বিগ সিক্সের ম্যাচ নিয়ে একটি পূর্বাভাস গাইড আর পরে একটি যাচাই লেখা প্রকাশ করি; সঙ্গে থাকে মৌসুমপূর্ব পর্যালোচনা, ট্রান্সফার উইন্ডোর সারাংশ ও একক দলের কৌশলগত বিশ্লেষণ।',
        'এখানে দেখানো অডস হলো প্রতিটি ম্যাচের জন্য আমাদের প্রথম রেকর্ড করা লাইন, পরে আর বদলানো হয় না, তাই এটি বাজারের শুরুর দৃষ্টিভঙ্গির কাছাকাছি। কিক-অফের আগে অডস নড়ে যেতে পারে, আর আমাদের লেখার অডস প্রকাশের ঠিক আগে নতুন করে নেওয়া, তাই দুটো সবসময় মেলে না।',
        'মৌসুম কোন দিকে যাচ্ছে তা দেখতে [শীর্ষ ৫ লিগ ট্রেন্ড](football/leagues/trends) দেখুন; বাজির মৌলিক বিষয়গুলো আছে [শীর্ষ ৫ লিগ গাইড](football/leagues/guides)-এ।',
      ],
    },
    tl: {
      lead: 'Nasa itaas ang mga paparating na laro at odds sa Top 5 Leagues, na may bagong laro araw-araw. Nasa ibaba ang pinakabagong pagsusuri.',
      about: [
        'Ang Premier League ang sentro ng seksyong ito, lalo na ang mga laro ng big six.',
        'Ang odds na makikita rito ay ang unang linyang naitala namin para sa bawat laro at hindi na pinapalitan pagkatapos, kaya mas malapit ito sa unang pananaw ng merkado. Maaaring gumalaw ang odds bago ang kick-off, at ang odds sa aming mga artikulo ay kinukuha ulit bago i-publish, kaya hindi laging magkatugma ang dalawa.',
      ],
    },
  },

  // ─── Top 5 Leagues predictions ───────────────────────────────────────────
  'football/leagues/predictions': {
    'zh-tw': {
      lead: '英超每輪六強對戰的預測指導、兩強直接對決的單場預測，以及賽後的戰報和單隊戰術分析。',
      about: [
        '預測指導一開頭會先說明這一篇用哪幾個角度判斷，再逐場寫出結論。常用的角度包括：近況是「贏得難看」還是「輸得漂亮」，不能只看比分；誰受傷缺陣，替補能不能無縫補上；新援和隊友磨合得如何；有沒有一個說得出名字、可以被利用的戰術缺陷，例如定位球防守或某個邊後衛的防守漏洞；以及主場優勢夠不夠大，能不能抵銷兩隊的實力差距。',
        '每場結論都寫出明確的方向，例如「X 勝」、「和局」或「X 勝或和」。有備案時也會寫明，例如「雙方進球」或「大於 2.5 球」。比賽結束後，系統會自動抓取賽果，在文章裡產生「預測與結果」對照表。',
        '戰術分析文章不綁定單場比賽，而是找出一個能解釋球隊這季表現的主要原因，例如某位球員離隊後整個陣型怎麼改變，再一路推導到球隊的強項和弱點。請理性投注。',
      ],
    },
    en: {
      lead: 'Prediction guides for the big six\'s games in every Premier League round, single-match predictions when two title rivals meet, plus match reports and single-team tactical analysis.',
      about: [
        'Each prediction guide opens by naming the angles it will use, then gives a conclusion for every match. The usual angles: whether recent form means "won but played badly" or "lost but played well", which the score alone can\'t tell you; who is injured and whether the deputy can step in seamlessly; how new signings are gelling with their teammates; whether there is a nameable weakness the opponent can exploit, such as set-piece marking or one full-back\'s defending; and whether home advantage is big enough to offset the gap in quality.',
        'Every conclusion names a clear direction, such as "X to win", "draw" or "X or draw", and names a fallback when there is one, such as "both teams to score" or "over 2.5 goals". After the final whistle, results are pulled in automatically and a "prediction vs result" table appears in the article.',
        'Tactical analysis pieces aren\'t tied to one match. Each looks for the single reason that explains a team\'s season, such as how the whole formation changed after one player left, and follows it through to the team\'s strengths and weaknesses. Please bet responsibly.',
      ],
    },
    th: {
      lead: 'ไกด์ทำนายผลเกมของบิ๊กซิกซ์ทุกนัดในพรีเมียร์ลีก บททำนายรายเกมเมื่อสองทีมลุ้นแชมป์เจอกัน รวมถึงรายงานหลังเกมและบทวิเคราะห์แทคติกรายทีม',
      about: [
        'ไกด์ทำนายผลแต่ละบทจะเริ่มด้วยการบอกว่าจะใช้มุมมองใดบ้าง แล้วจึงสรุปทีละเกม มุมมองที่ใช้บ่อย ได้แก่ ฟอร์มช่วงหลังเป็นแบบ "ชนะแต่เล่นไม่ดี" หรือ "แพ้แต่เล่นดี" ซึ่งดูจากสกอร์อย่างเดียวไม่ได้ ใครบาดเจ็บ และตัวสำรองเติมได้ไร้รอยต่อหรือไม่ ผู้เล่นใหม่เข้ากับเพื่อนร่วมทีมได้แค่ไหน มีจุดอ่อนที่ระบุชื่อได้และคู่แข่งใช้ประโยชน์ได้หรือไม่ เช่น การประกบลูกตั้งเตะ หรือการป้องกันของแบ็กคนใดคนหนึ่ง และความได้เปรียบในบ้านมากพอจะชดเชยช่องว่างฝีมือหรือเปล่า',
        'ทุกข้อสรุประบุทิศทางชัดเจน เช่น "X ชนะ" "เสมอ" หรือ "X ชนะหรือเสมอ" และถ้ามีตัวเลือกสำรองก็จะระบุไว้ เช่น "ทั้งสองทีมทำประตู" หรือ "สูงกว่า 2.5 ประตู" หลังจบเกม ระบบจะดึงผลการแข่งขันอัตโนมัติ และแสดงตาราง "คำทายเทียบผลจริง" ในบทความ',
        'บทวิเคราะห์แทคติกไม่ผูกกับเกมใดเกมหนึ่ง แต่ละบทหาเหตุผลหลักข้อเดียวที่อธิบายฤดูกาลของทีม เช่น ระบบการเล่นทั้งหมดเปลี่ยนไปอย่างไรหลังผู้เล่นคนหนึ่งย้ายออก แล้วไล่ไปจนถึงจุดแข็งและจุดอ่อนของทีม โปรดเดิมพันอย่างมีสติ',
      ],
    },
    bn: {
      lead: 'প্রতি প্রিমিয়ার লিগ রাউন্ডে বিগ সিক্সের ম্যাচ নিয়ে পূর্বাভাস গাইড, দুই শিরোপাপ্রত্যাশী দলের মুখোমুখি লড়াইয়ের একক পূর্বাভাস, সঙ্গে ম্যাচ রিপোর্ট ও একক দলের কৌশলগত বিশ্লেষণ।',
      about: [
        'প্রতিটি পূর্বাভাস গাইড শুরুতেই জানিয়ে দেয় কোন কোন দিক থেকে বিচার করা হবে, তারপর প্রতিটি ম্যাচের সিদ্ধান্ত দেয়। সাধারণ দিকগুলো হলো: সাম্প্রতিক ফর্ম কি "জিতেছে কিন্তু খারাপ খেলেছে" নাকি "হেরেছে কিন্তু ভালো খেলেছে", যা শুধু স্কোর দেখে বোঝা যায় না; কে চোটে আছে আর বদলি খেলোয়াড় নির্বিঘ্নে জায়গা নিতে পারবে কি না; নতুন খেলোয়াড়রা সতীর্থদের সঙ্গে কতটা মানিয়ে নিয়েছে; প্রতিপক্ষ কাজে লাগাতে পারে এমন কোনো নির্দিষ্ট দুর্বলতা আছে কি না, যেমন সেট-পিসে মার্কিং বা কোনো ফুলব্যাকের রক্ষণ; আর ঘরের মাঠের সুবিধা মানের ব্যবধান পুষিয়ে দেওয়ার মতো বড় কি না।',
        'প্রতিটি সিদ্ধান্তে স্পষ্ট দিক থাকে, যেমন "X জিতবে", "ড্র" বা "X জিতবে বা ড্র", আর বিকল্প থাকলে তাও লেখা থাকে, যেমন "দুই দলই গোল করবে" বা "২.৫ গোলের বেশি"। ম্যাচ শেষে ফল স্বয়ংক্রিয়ভাবে আনা হয় এবং লেখায় "পূর্বাভাস বনাম ফল" টেবিল দেখা যায়।',
        'কৌশলগত বিশ্লেষণগুলো কোনো একটি ম্যাচের সঙ্গে বাঁধা নয়। প্রতিটি লেখা এমন একটি মূল কারণ খোঁজে যা দলের মৌসুম ব্যাখ্যা করে, যেমন একজন খেলোয়াড় চলে যাওয়ার পর পুরো ফর্মেশন কীভাবে বদলে গেল, তারপর সেখান থেকে দলের শক্তি ও দুর্বলতা পর্যন্ত যায়। দায়িত্বশীলভাবে বাজি ধরুন।',
      ],
    },
    tl: {
      lead: 'Pagsusuri ng porma at taktika ng mga club na sinusubaybayan namin sa Premier League.',
      about: [
        'Hindi nakatali sa iisang laro ang mga pagsusuring ito. Hinahanap ng bawat isa ang pangunahing dahilan sa likod ng takbo ng isang koponan, at pinaghihiwalay ang "nanalo pero pangit ang laro" sa "natalo pero maganda ang laro", dahil hindi iyon masasabi ng iskor lang.',
      ],
    },
  },

  // ─── Top 5 Leagues verification ──────────────────────────────────────────
  'football/leagues/verification': {
    'zh-tw': {
      lead: '每輪比賽結束後，逐場核對預測指導：哪些判斷說中了，哪些只是比分運氣好，哪些真的看錯。',
      about: [
        '評分規則：主推方向命中算 ✅；主推沒中，但事先寫明的備案（雙方進球、大小球）命中，算 ⚠️；其餘算 ❌。這個評分由賽果自動產生，和文章內的人工判讀規則一致。',
        '足球的比分常常騙人，所以驗證不只看比分，也看射門數、預期進球（xG）和比賽過程。射門 21 比 7 卻輸球的比賽，和被壓著打卻偷到一球的比賽，在表格上都只是一個 ❌ 或 ✅，但對下一次判斷的意義完全不同。紅牌、早早受傷換人這類改變比賽走向的事件，也會寫出來，說明這個結果有多少是判斷、有多少是運氣。',
        '所有足球的評分都會彙整到[預測戰績](record)頁，包含命中率、每月成績和我們想檢討的失準場次。',
      ],
    },
    en: {
      lead: 'After every round, each prediction guide is checked match by match: which reads were right, which only got lucky with the score, and which were simply wrong.',
      about: [
        'Grading: if the main pick lands, it is a ✅; if it misses but a fallback named in advance (both teams to score, over/under) lands, it is a ⚠️; anything else is a ❌. The grades are generated automatically from the results and follow the same rules as the written review.',
        'Football scores often mislead, so verification looks beyond the score at shots, expected goals (xG) and how the game actually went. A loss with 21 shots to 7 and a smash-and-grab win while being outplayed are both just a ❌ or a ✅ in the table, but they mean very different things for the next prediction. Game-changing events such as red cards and early injuries are written up too, to show how much of a result was judgement and how much was luck.',
        'All football grades are collected on the [track record](record) page, with the hit rate, month-by-month results and the misses we want to learn from.',
      ],
    },
    th: {
      lead: 'หลังจบแต่ละนัด เราตรวจไกด์ทำนายผลทีละเกม: มุมมองไหนถูก มุมมองไหนแค่โชคดีเรื่องสกอร์ และมุมมองไหนผิดจริง ๆ',
      about: [
        'เกณฑ์ให้คะแนน: คำทายหลักถูก ได้ ✅ คำทายหลักพลาด แต่ตัวเลือกสำรองที่ระบุไว้ล่วงหน้า (ทั้งสองทีมทำประตู สูง/ต่ำ) เข้า ได้ ⚠️ นอกนั้นเป็น ❌ คะแนนสร้างอัตโนมัติจากผลการแข่งขัน และใช้เกณฑ์เดียวกับบทตรวจสอบที่เราเขียน',
        'สกอร์ฟุตบอลหลอกตาได้บ่อย การตรวจสอบจึงไม่ได้ดูแค่สกอร์ แต่ดูจำนวนการยิง ประตูคาดหวัง (xG) และรูปเกมจริง เกมที่ยิง 21 ต่อ 7 แต่แพ้ กับเกมที่โดนกดดันทั้งเกมแต่ขโมยได้หนึ่งประตู ในตารางเป็นแค่ ❌ หรือ ✅ แต่มีความหมายต่อการทำนายครั้งต่อไปต่างกันมาก เหตุการณ์ที่เปลี่ยนเกม เช่น ใบแดงหรือการบาดเจ็บตั้งแต่ต้นเกม ก็จะเขียนไว้ด้วย เพื่อให้เห็นว่าผลนั้นมาจากการวิเคราะห์มากแค่ไหน และมาจากโชคมากแค่ไหน',
        'คะแนนฟุตบอลทั้งหมดรวมอยู่ในหน้า[สถิติผลทำนาย](record) พร้อมอัตราทายถูก ผลรายเดือน และเกมที่ทายพลาดซึ่งเราอยากทบทวน',
      ],
    },
    bn: {
      lead: 'প্রতি রাউন্ড শেষে প্রতিটি পূর্বাভাস গাইড ম্যাচ ধরে ধরে যাচাই করা হয়: কোন বিশ্লেষণ ঠিক ছিল, কোনটি শুধু স্কোরে ভাগ্যের জোরে মিলেছে, আর কোনটি সত্যিই ভুল ছিল।',
      about: [
        'মূল্যায়নের নিয়ম: মূল পূর্বাভাস মিললে ✅; না মিললেও আগে থেকে লেখা বিকল্প (দুই দলই গোল করবে, বেশি/কম গোল) মিললে ⚠️; বাকি সব ❌। ফল থেকে এই মূল্যায়ন স্বয়ংক্রিয়ভাবে তৈরি হয় এবং লেখার পর্যালোচনার নিয়মের সঙ্গেই মেলে।',
        'ফুটবলের স্কোর প্রায়ই বিভ্রান্ত করে, তাই যাচাইয়ে শুধু স্কোর নয়, শট, প্রত্যাশিত গোল (xG) আর খেলা আসলে কেমন হয়েছিল তাও দেখা হয়। ২১-৭ শট নিয়েও হার, আর পুরো ম্যাচে চাপে থেকেও এক গোলে চুরি করা জয়, টেবিলে দুটোই শুধু ❌ বা ✅, কিন্তু পরের পূর্বাভাসের জন্য এদের অর্থ একেবারে আলাদা। লাল কার্ড বা শুরুর দিকের চোটের মতো খেলা-বদলানো ঘটনাও লেখা হয়, যাতে বোঝা যায় ফলের কতটা বিশ্লেষণ আর কতটা ভাগ্য।',
        'সব ফুটবল মূল্যায়ন [পূর্বাভাসের রেকর্ড](record) পাতায় জমা থাকে, সঙ্গে সাফল্যের হার, মাসভিত্তিক ফল আর যেসব ভুল থেকে আমরা শিখতে চাই।',
      ],
    },
  },

  // ─── Top 5 Leagues trends ────────────────────────────────────────────────
  'football/leagues/trends': {
    'zh-tw': {
      lead: '不談單場比賽，談球隊和聯賽整季的走向：季前總覽、休賽期分析、轉會窗盤點。',
      about: [
        '趨勢文章回答的是一季的問題：一支球隊這個夏天的補強，補到了真正的缺口嗎？一個聯賽今年的爭冠格局，和去年比有什麼變化？例如英超季前總覽的結論是，這個時代真正的軍備競賽在中場；皇馬的休賽期分析則指出，鋒線和後防都補強了，真正缺的中場出球卻沒人補。我們看補強時，會把離隊的球員一起算進去，因為球隊改變的原因常常藏在誰走了，而不只是誰來了。',
        '這些文章也是單場預測的背景。寫某支球隊的預測指導時，我們會回頭對照它的趨勢文章；如果賽季中的表現和季前判斷差很多，通常代表有東西變了，值得重新寫一篇。',
        '單場的具體判斷在[五大聯賽預測](football/leagues/predictions)，賽後的核對在[五大聯賽預測驗證](football/leagues/verification)。',
      ],
    },
    en: {
      lead: 'Not single matches but where teams and leagues are heading over a season: pre-season overviews, off-season analysis and transfer-window round-ups.',
      about: [
        'Trend pieces answer season-sized questions. Did a team\'s summer signings fill the gap that actually mattered? How has a league\'s title race changed from last year? The Premier League pre-season overview concluded that this era\'s real arms race is in midfield, for example, while the Real Madrid off-season piece found that the attack and defence were both strengthened but the missing piece, a midfielder who can move the ball forward, was never signed. When we assess signings we count departures too, because the reason a team changed often lies in who left, not just who arrived.',
        'These pieces are also the background for single-match predictions. When we write a prediction guide involving a team, we check it against that team\'s trend pieces; when the season plays out very differently from the pre-season read, something has usually changed, and that is worth a new piece.',
        'Specific match calls are in [Top 5 Leagues predictions](football/leagues/predictions), and the post-match checks are in [Top 5 Leagues verification](football/leagues/verification).',
      ],
    },
    th: {
      lead: 'ไม่ใช่เกมเดียว แต่เป็นทิศทางของทีมและลีกตลอดฤดูกาล: ภาพรวมก่อนฤดูกาล บทวิเคราะห์ช่วงปิดฤดูกาล และสรุปตลาดซื้อขาย',
      about: [
        'บทความเทรนด์ตอบคำถามระดับฤดูกาล ผู้เล่นใหม่ที่ทีมซื้อมาช่วงซัมเมอร์เติมช่องโหว่ที่สำคัญจริงหรือไม่ การลุ้นแชมป์ของลีกปีนี้ต่างจากปีที่แล้วอย่างไร เช่น ภาพรวมพรีเมียร์ลีกก่อนฤดูกาลสรุปว่าการแข่งขันเสริมทัพที่แท้จริงของยุคนี้อยู่ที่กองกลาง ส่วนบทวิเคราะห์ Real Madrid ช่วงปิดฤดูกาลชี้ว่าทีมเสริมทั้งแนวรุกและแนวรับ แต่สิ่งที่ขาดจริง ๆ คือกองกลางที่พาบอลขึ้นหน้า กลับไม่ได้ซื้อมา เวลาประเมินการเสริมทัพ เรานับผู้เล่นที่ย้ายออกด้วย เพราะเหตุผลที่ทีมเปลี่ยนไปมักอยู่ที่ใครออกไป ไม่ใช่แค่ใครเข้ามา',
        'บทความเหล่านี้ยังเป็นพื้นฐานของการทำนายรายเกม เวลาเขียนไกด์ทำนายผลที่มีทีมใดอยู่ เราจะย้อนไปเทียบกับบทความเทรนด์ของทีมนั้น ถ้าผลงานระหว่างฤดูกาลต่างจากมุมมองก่อนฤดูกาลมาก มักแปลว่ามีบางอย่างเปลี่ยนไป และคุ้มที่จะเขียนบทใหม่',
        'คำทายรายเกมอยู่ที่[ทำนายผล 5 ลีกใหญ่](football/leagues/predictions) และการตรวจสอบหลังเกมอยู่ที่[ตรวจสอบผลทำนาย 5 ลีกใหญ่](football/leagues/verification)',
      ],
    },
    bn: {
      lead: 'একটি ম্যাচ নয়, পুরো মৌসুমে দল ও লিগ কোন দিকে যাচ্ছে: মৌসুমপূর্ব পর্যালোচনা, অফ-সিজন বিশ্লেষণ ও ট্রান্সফার উইন্ডোর সারাংশ।',
      about: [
        'ট্রেন্ড লেখাগুলো মৌসুম-মাপের প্রশ্নের উত্তর দেয়। গ্রীষ্মে দলের নতুন খেলোয়াড়েরা কি আসল ফাঁকটা পূরণ করেছে? লিগের শিরোপা লড়াই গত বছরের তুলনায় কীভাবে বদলেছে? যেমন প্রিমিয়ার লিগের মৌসুমপূর্ব পর্যালোচনার সিদ্ধান্ত ছিল, এই যুগের আসল অস্ত্র প্রতিযোগিতা মাঝমাঠে; আর Real Madrid-এর অফ-সিজন বিশ্লেষণ দেখিয়েছে, আক্রমণ ও রক্ষণ দুটোই শক্তিশালী হয়েছে, কিন্তু আসল অভাব, বল সামনে নিয়ে যেতে পারা একজন মিডফিল্ডার, কখনো কেনা হয়নি। দলবদল মূল্যায়নের সময় আমরা চলে যাওয়া খেলোয়াড়দেরও হিসাবে ধরি, কারণ দল বদলানোর কারণ প্রায়ই লুকিয়ে থাকে কে চলে গেল তাতে, শুধু কে এল তাতে নয়।',
        'এই লেখাগুলো একক ম্যাচের পূর্বাভাসেরও ভিত্তি। কোনো দলকে নিয়ে পূর্বাভাস গাইড লেখার সময় আমরা সেই দলের ট্রেন্ড লেখার সঙ্গে মিলিয়ে দেখি; মৌসুমের পারফরম্যান্স মৌসুমপূর্ব ধারণা থেকে অনেক আলাদা হলে সাধারণত কিছু একটা বদলেছে, আর সেটা নতুন লেখার যোগ্য।',
        'নির্দিষ্ট ম্যাচের সিদ্ধান্ত আছে [শীর্ষ ৫ লিগ পূর্বাভাস](football/leagues/predictions)-এ, আর ম্যাচ-পরবর্তী যাচাই আছে [শীর্ষ ৫ লিগ যাচাই](football/leagues/verification)-এ।',
      ],
    },
  },

  // ─── Top 5 Leagues guides ────────────────────────────────────────────────
  'football/leagues/guides': {
    'zh-tw': {
      lead: '五大聯賽各自的風格，以及足球投注的基本玩法：1X2、亞洲讓球盤、大小球、雙方進球。',
      about: [
        '不同聯賽的比賽節奏差很多：英超身體對抗最多、也最有懸念，義甲則像一本戰術教科書；法甲和德甲近年接近一家獨大。同一個賠率數字放在不同聯賽，代表的意思也不一樣，所以先了解聯賽風格，再看盤口，判斷會比較準。',
        '投注入門文章把常見的玩法拆開說明：1X2 押的是 90 分鐘的勝平負；亞洲讓球盤讓球數有整數、半球和四分之一球，各自的輸贏算法不同；大小球和雙方進球則和勝負無關，只看進球數。我們的預測指導在主推沒中時，常用的備案就是雙方進球和大小 2.5 球，這些術語都可以在這裡找到解釋。',
        '看完基礎知識，可以到[五大聯賽預測](football/leagues/predictions)看這些玩法在實際比賽判斷裡怎麼使用。',
      ],
    },
    en: {
      lead: 'How each of the Top 5 Leagues plays, and the basic football betting markets: 1X2, Asian handicap, over/under and both teams to score.',
      about: [
        'The leagues play at very different rhythms: the Premier League is the most physical and the least predictable, Serie A reads like a tactics textbook, and Ligue 1 and the Bundesliga have lately been close to one-club leagues. The same odds mean different things in different leagues, so knowing a league\'s style before reading its lines makes for better calls.',
        'The betting basics piece breaks the common markets down: 1X2 is a bet on the 90-minute result; an Asian handicap can be a whole goal, a half goal or a quarter goal, and each settles differently; over/under and both teams to score don\'t care who wins, only about goals. Both teams to score and over/under 2.5 are the fallbacks our prediction guides use most when the main pick misses, and all of these terms are explained here.',
        'Once the basics are clear, [Top 5 Leagues predictions](football/leagues/predictions) show these markets used in real match calls.',
      ],
    },
    th: {
      lead: 'สไตล์ของแต่ละลีกใน 5 ลีกใหญ่ และตลาดเดิมพันฟุตบอลพื้นฐาน: 1X2 แฮนดิแคปเอเชีย สูง/ต่ำ และทั้งสองทีมทำประตู',
      about: [
        'จังหวะเกมของแต่ละลีกต่างกันมาก พรีเมียร์ลีกปะทะหนักที่สุดและคาดเดายากที่สุด เซเรียอาเหมือนตำราแทคติก ส่วนลีกเอิงและบุนเดสลีกาช่วงหลังใกล้เคียงกับลีกที่มีทีมเดียวครองความยิ่งใหญ่ ราคาต่อรองตัวเลขเดียวกันในต่างลีกจึงมีความหมายต่างกัน การรู้สไตล์ของลีกก่อนอ่านราคาจึงช่วยให้วิเคราะห์ได้แม่นขึ้น',
        'บทความพื้นฐานการเดิมพันแยกอธิบายตลาดที่พบบ่อย 1X2 คือการเดิมพันผลใน 90 นาที แฮนดิแคปเอเชียมีทั้งต่อเต็มลูก ครึ่งลูก และควบครึ่ง ซึ่งคิดได้เสียต่างกัน ส่วนสูง/ต่ำและทั้งสองทีมทำประตูไม่สนว่าใครชนะ ดูแค่จำนวนประตู ทั้งสองทีมทำประตูและสูง/ต่ำ 2.5 คือตัวเลือกสำรองที่ไกด์ทำนายผลของเราใช้บ่อยที่สุดเมื่อคำทายหลักพลาด และศัพท์เหล่านี้มีคำอธิบายอยู่ที่นี่',
        'เมื่อเข้าใจพื้นฐานแล้ว ลองดู[ทำนายผล 5 ลีกใหญ่](football/leagues/predictions) ว่าตลาดเหล่านี้ถูกใช้ในการวิเคราะห์เกมจริงอย่างไร',
      ],
    },
    bn: {
      lead: 'ফুটবল বাজির মৌলিক বাজারগুলো: 1X2, এশিয়ান হ্যান্ডিক্যাপ, বেশি/কম গোল ও দুই দলই গোল করবে।',
      about: [
        'বাজির মৌলিক লেখাটি সাধারণ বাজারগুলো আলাদা করে ব্যাখ্যা করে: 1X2 হলো ৯০ মিনিটের ফলের ওপর বাজি; এশিয়ান হ্যান্ডিক্যাপ পুরো গোল, আধা গোল বা সিকি গোল হতে পারে, আর প্রতিটির হিসাব আলাদা; বেশি/কম গোল আর দুই দলই গোল করবে, এগুলোতে কে জিতল তা গুরুত্বপূর্ণ নয়, শুধু গোলের সংখ্যা।',
        'মূল পূর্বাভাস না মিললে আমাদের পূর্বাভাস গাইড সবচেয়ে বেশি যে বিকল্প ব্যবহার করে তা হলো দুই দলই গোল করবে আর ২.৫ গোলের বেশি/কম, আর এই শব্দগুলোর ব্যাখ্যা এখানেই আছে।',
        'মৌলিক বিষয় বোঝার পর [শীর্ষ ৫ লিগ পূর্বাভাস](football/leagues/predictions)-এ দেখুন বাস্তব ম্যাচ বিশ্লেষণে এগুলো কীভাবে ব্যবহার হয়।',
      ],
    },
  },

  // ─── Champions League hub ────────────────────────────────────────────────
  'football/champions-league': {
    'zh-tw': {
      lead: '上方是歐冠近期賽程與賠率；寫過預測的比賽會附上連結。下方是最新的歐冠預測與驗證。',
      about: [
        '歐冠我們只追蹤十支焦點球隊有出賽的比賽：英超六強，加上 Barcelona、Real Madrid、Bayern Munich、PSG。歐冠聯賽階段每隊只踢八場，一場失誤的代價比國內聯賽高很多，所以預測會特別注意輪換：球隊夾在國內聯賽和歐冠之間，週中這場會不會派出主力？',
        '歐冠的另一個特點是對手來自不同聯賽，戰績很難直接比較。在國內聯賽全勝的球隊，可能只是聯賽對手比較弱；所以我們更常比較兩隊面對同等級對手時的表現，而不是單看積分。',
        '預測在[歐冠預測](football/champions-league/predictions)，賽後的逐場核對在[歐冠預測驗證](football/champions-league/verification)，成績同樣彙整在[預測戰績](record)頁。',
      ],
    },
    en: {
      lead: 'Above: upcoming Champions League fixtures and odds; games we have written up link to the prediction. Below: the latest Champions League predictions and verification.',
      about: [
        'In the Champions League we only follow games involving our ten focus clubs: the Premier League big six plus Barcelona, Real Madrid, Bayern Munich and PSG. Each team plays only eight games in the league phase, so a slip costs far more than in a domestic league, and our predictions pay close attention to rotation: with a team caught between its league and Europe, will it field its starters in the midweek game?',
        'The other thing that sets the Champions League apart is that opponents come from different leagues, so their records can\'t be compared directly. A team that has won every league game may simply have faced weaker opposition, so we more often compare how two teams have done against opponents of a similar level than look at points alone.',
        'Predictions are in [Champions League predictions](football/champions-league/predictions), the match-by-match checks are in [Champions League verification](football/champions-league/verification), and the results are collected on the [track record](record) page as well.',
      ],
    },
    th: {
      lead: 'ด้านบนคือโปรแกรมและราคาต่อรองแชมเปียนส์ลีก เกมที่เรามีบทวิเคราะห์จะมีลิงก์ไปยังบททำนาย ด้านล่างคือบททำนายและบทตรวจสอบผลแชมเปียนส์ลีกล่าสุด',
      about: [
        'ในแชมเปียนส์ลีก เราติดตามเฉพาะเกมที่สิบสโมสรหลักของเราลงเล่น: บิ๊กซิกซ์พรีเมียร์ลีก บวก Barcelona, Real Madrid, Bayern Munich และ PSG แต่ละทีมเตะรอบลีกเพียงแปดนัด การพลาดหนึ่งนัดจึงมีราคาแพงกว่าลีกในประเทศมาก บททำนายของเราจึงให้ความสำคัญกับการหมุนเวียนผู้เล่น เมื่อทีมต้องแบ่งแรงระหว่างลีกในประเทศกับยุโรป เกมกลางสัปดาห์จะส่งตัวจริงลงหรือไม่',
        'อีกจุดเด่นของแชมเปียนส์ลีกคือคู่แข่งมาจากต่างลีก สถิติจึงเทียบกันตรง ๆ ไม่ได้ ทีมที่ชนะทุกนัดในลีกอาจแค่เจอคู่แข่งที่อ่อนกว่า เราจึงมักเทียบผลงานของสองทีมเมื่อเจอคู่แข่งระดับใกล้เคียงกัน มากกว่าดูแค่คะแนน',
        'บททำนายอยู่ที่[ทำนายผลแชมเปียนส์ลีก](football/champions-league/predictions) การตรวจสอบรายเกมอยู่ที่[ตรวจสอบผลทำนายแชมเปียนส์ลีก](football/champions-league/verification) และผลทั้งหมดรวมไว้ในหน้า[สถิติผลทำนาย](record)ด้วย',
      ],
    },
    bn: {
      lead: 'ওপরে চ্যাম্পিয়নস লিগের আসন্ন ম্যাচ ও অডস; যেসব ম্যাচ নিয়ে আমরা লিখেছি সেগুলোতে পূর্বাভাসের লিংক আছে। নিচে সর্বশেষ চ্যাম্পিয়নস লিগ পূর্বাভাস ও যাচাই।',
      about: [
        'চ্যাম্পিয়নস লিগে আমরা শুধু আমাদের দশটি মূল ক্লাবের ম্যাচ অনুসরণ করি: প্রিমিয়ার লিগের বিগ সিক্স, সঙ্গে Barcelona, Real Madrid, Bayern Munich ও PSG। লিগ পর্বে প্রতিটি দল মাত্র আটটি ম্যাচ খেলে, তাই একটি ভুলের দাম ঘরোয়া লিগের চেয়ে অনেক বেশি, আর আমাদের পূর্বাভাস রোটেশনের দিকে বিশেষ নজর দেয়: ঘরোয়া লিগ আর ইউরোপের মাঝে আটকে থাকা দল কি সপ্তাহের মাঝের ম্যাচে মূল একাদশ নামাবে?',
        'চ্যাম্পিয়নস লিগের আরেকটি বৈশিষ্ট্য হলো প্রতিপক্ষরা আলাদা লিগ থেকে আসে, তাই তাদের রেকর্ড সরাসরি তুলনা করা যায় না। লিগে সব ম্যাচ জেতা দল হয়তো শুধু দুর্বল প্রতিপক্ষের মুখোমুখি হয়েছে, তাই আমরা শুধু পয়েন্ট না দেখে একই মানের প্রতিপক্ষের বিপক্ষে দুই দলের পারফরম্যান্স বেশি তুলনা করি।',
        'পূর্বাভাস আছে [চ্যাম্পিয়নস লিগ পূর্বাভাস](football/champions-league/predictions)-এ, ম্যাচ ধরে যাচাই আছে [চ্যাম্পিয়নস লিগ যাচাই](football/champions-league/verification)-এ, আর ফলগুলো [পূর্বাভাসের রেকর্ড](record) পাতাতেও জমা থাকে।',
      ],
    },
  },

  // ─── Champions League predictions ────────────────────────────────────────
  'football/champions-league/predictions': {
    'zh-tw': {
      lead: '每個歐冠比賽日，十支焦點球隊的預測指導：一篇看完這一輪所有相關對戰，每場寫出明確的選擇。',
      about: [
        '歐冠的預測和英超用的是同一套角度：近況、傷病、戰術缺陷、主客場、賠率透露的市場態度。但有兩點特別重要。第一是輪換：週末有重要聯賽比賽的球隊，週中可能保留主力，這點在國內聯賽預測裡比較少碰到。第二是跨聯賽比較：兩隊可能從來沒交手過，國內戰績也不能直接比較，所以要看兩隊面對強隊時的表現。',
        '結論的寫法和評分方式跟五大聯賽一致：主推方向寫明，備案寫明，比賽結束後自動產生對照表。請理性投注。',
      ],
    },
    en: {
      lead: 'A prediction guide for our ten focus clubs on every Champions League matchday: one piece covers all of the round\'s relevant games, with a clear pick for each.',
      about: [
        'Champions League predictions use the same angles as the Premier League ones: form, injuries, tactical weaknesses, home and away, and what the odds say about the market\'s view. Two points matter especially here. The first is rotation: a team with a big league game at the weekend may rest starters in midweek, something that rarely comes up in domestic predictions. The second is comparing across leagues: the two teams may never have met and their domestic records can\'t be compared directly, so we look at how each has done against strong opponents.',
        'Conclusions are written and graded exactly as in the Top 5 Leagues: the main pick is stated, any fallback is stated, and a comparison table appears automatically after the game. Please bet responsibly.',
      ],
    },
    th: {
      lead: 'ไกด์ทำนายผลของสิบสโมสรหลักในทุกแมตช์เดย์ของแชมเปียนส์ลีก หนึ่งบทครอบคลุมทุกเกมที่เกี่ยวข้องในนัดนั้น และมีตัวเลือกชัดเจนทุกเกม',
      about: [
        'บททำนายแชมเปียนส์ลีกใช้มุมมองชุดเดียวกับพรีเมียร์ลีก: ฟอร์ม อาการบาดเจ็บ จุดอ่อนทางแทคติก เหย้าเยือน และสิ่งที่ราคาต่อรองบอกเกี่ยวกับมุมมองของตลาด แต่มีสองจุดที่สำคัญเป็นพิเศษ จุดแรกคือการหมุนเวียนผู้เล่น ทีมที่มีเกมลีกสำคัญช่วงสุดสัปดาห์อาจพักตัวจริงในเกมกลางสัปดาห์ ซึ่งไม่ค่อยเจอในการทำนายลีกในประเทศ จุดที่สองคือการเทียบข้ามลีก สองทีมอาจไม่เคยเจอกันเลย และสถิติในลีกก็เทียบกันตรง ๆ ไม่ได้ เราจึงดูผลงานของแต่ละทีมเมื่อเจอคู่แข่งที่แข็งแกร่ง',
        'วิธีเขียนข้อสรุปและเกณฑ์ให้คะแนนเหมือนกับ 5 ลีกใหญ่ทุกประการ: ระบุคำทายหลัก ระบุตัวเลือกสำรอง และตารางเทียบผลจะแสดงอัตโนมัติหลังจบเกม โปรดเดิมพันอย่างมีสติ',
      ],
    },
    bn: {
      lead: 'চ্যাম্পিয়নস লিগের প্রতিটি ম্যাচডেতে আমাদের দশটি মূল ক্লাব নিয়ে পূর্বাভাস গাইড: একটি লেখায় সেই রাউন্ডের সব প্রাসঙ্গিক ম্যাচ, প্রতিটির জন্য স্পষ্ট সিদ্ধান্ত।',
      about: [
        'চ্যাম্পিয়নস লিগের পূর্বাভাসে প্রিমিয়ার লিগের মতোই দিকগুলো দেখা হয়: ফর্ম, চোট, কৌশলগত দুর্বলতা, ঘরের মাঠ ও প্রতিপক্ষের মাঠ, আর অডস বাজারের দৃষ্টিভঙ্গি সম্পর্কে কী বলে। তবে এখানে দুটি বিষয় বিশেষ গুরুত্বপূর্ণ। প্রথমটি রোটেশন: সপ্তাহান্তে বড় লিগ ম্যাচ থাকলে দল সপ্তাহের মাঝে মূল খেলোয়াড়দের বিশ্রাম দিতে পারে, যা ঘরোয়া পূর্বাভাসে কমই দেখা যায়। দ্বিতীয়টি লিগের বাইরে তুলনা: দুই দল হয়তো কখনো মুখোমুখি হয়নি, আর তাদের ঘরোয়া রেকর্ড সরাসরি তুলনা করা যায় না, তাই আমরা দেখি শক্তিশালী প্রতিপক্ষের বিপক্ষে প্রত্যেকে কেমন করেছে।',
        'সিদ্ধান্ত লেখা ও মূল্যায়নের নিয়ম শীর্ষ ৫ লিগের মতোই: মূল পূর্বাভাস লেখা থাকে, বিকল্প লেখা থাকে, আর ম্যাচের পর তুলনার টেবিল স্বয়ংক্রিয়ভাবে দেখা যায়। দায়িত্বশীলভাবে বাজি ধরুন।',
      ],
    },
  },

  // ─── Champions League verification ───────────────────────────────────────
  'football/champions-league/verification': {
    'zh-tw': {
      lead: '每個歐冠比賽日結束後，逐場核對預測指導，包括說中的、說錯的，以及「結果對、理由錯」的。',
      about: [
        '評分規則和五大聯賽相同：主推命中算 ✅，事先寫明的備案命中算 ⚠️，其餘算 ❌。我們同樣會看射門數、xG 和比賽過程，不只看比分。',
        '歐冠驗證特別值得看的是輪換和跨聯賽判斷的成效：賽前說某隊會輪換，實際上有沒有？說某隊在國內聯賽的好表現只是因為對手弱，到了歐冠是不是真的露出問題？這些判斷對了或錯了，都會影響下一輪怎麼寫。',
        '所有評分都會同步到[預測戰績](record)頁。',
      ],
    },
    en: {
      lead: 'After every Champions League matchday, the prediction guide is checked match by match: the calls that were right, the ones that were wrong, and the ones that got the result right for the wrong reason.',
      about: [
        'Grading follows the same rules as the Top 5 Leagues: a landed main pick is a ✅, a landed fallback named in advance is a ⚠️, anything else is a ❌. Here too we look at shots, xG and how the game went, not just the score.',
        'What is most worth reading in Champions League verification is how the rotation and cross-league calls held up. If we said a team would rotate, did it? If we said a team\'s strong domestic form was down to weak opposition, did the problems show in Europe? Whether those calls were right or wrong shapes how the next round is written.',
        'Every grade is carried over to the [track record](record) page.',
      ],
    },
    th: {
      lead: 'หลังจบทุกแมตช์เดย์ของแชมเปียนส์ลีก เราตรวจไกด์ทำนายผลทีละเกม ทั้งคำทายที่ถูก คำทายที่ผิด และคำทายที่ได้ผลถูกแต่ด้วยเหตุผลที่ผิด',
      about: [
        'เกณฑ์ให้คะแนนเหมือนกับ 5 ลีกใหญ่: คำทายหลักถูก ได้ ✅ ตัวเลือกสำรองที่ระบุไว้ล่วงหน้าเข้า ได้ ⚠️ นอกนั้นเป็น ❌ และเราดูจำนวนการยิง xG และรูปเกมด้วย ไม่ใช่แค่สกอร์',
        'สิ่งที่น่าอ่านที่สุดในการตรวจสอบแชมเปียนส์ลีกคือการดูว่ามุมมองเรื่องการหมุนเวียนผู้เล่นและการเทียบข้ามลีกแม่นแค่ไหน ถ้าเราบอกว่าทีมหนึ่งจะหมุนเวียน ทีมนั้นหมุนจริงหรือไม่ ถ้าเราบอกว่าฟอร์มดีในลีกของทีมหนึ่งมาจากคู่แข่งที่อ่อน ปัญหาโผล่ออกมาในยุโรปจริงหรือเปล่า มุมมองเหล่านี้ถูกหรือผิดล้วนส่งผลต่อการเขียนนัดถัดไป',
        'ผลการให้คะแนนทั้งหมดรวมอยู่ในหน้า[สถิติผลทำนาย](record)',
      ],
    },
    bn: {
      lead: 'চ্যাম্পিয়নস লিগের প্রতিটি ম্যাচডে শেষে পূর্বাভাস গাইড ম্যাচ ধরে যাচাই করা হয়: কোনটি ঠিক, কোনটি ভুল, আর কোনটি ভুল কারণে সঠিক ফল পেয়েছে।',
      about: [
        'মূল্যায়নের নিয়ম শীর্ষ ৫ লিগের মতোই: মূল পূর্বাভাস মিললে ✅, আগে থেকে লেখা বিকল্প মিললে ⚠️, বাকি সব ❌। এখানেও আমরা শুধু স্কোর নয়, শট, xG আর খেলা কেমন হয়েছিল তা দেখি।',
        'চ্যাম্পিয়নস লিগ যাচাইয়ে সবচেয়ে পড়ার মতো বিষয় হলো রোটেশন আর লিগের বাইরের তুলনা কতটা টিকেছে। আমরা যদি বলি কোনো দল রোটেশন করবে, তারা কি করেছে? যদি বলি কোনো দলের ঘরোয়া ভালো ফর্ম দুর্বল প্রতিপক্ষের কারণে, ইউরোপে কি সেই সমস্যা সত্যিই দেখা গেছে? এসব সিদ্ধান্ত ঠিক হোক বা ভুল, পরের রাউন্ডের লেখাকে প্রভাবিত করে।',
        'সব মূল্যায়ন [পূর্বাভাসের রেকর্ড](record) পাতায় যুক্ত হয়।',
      ],
    },
  },
  // ─── World Cup hub ───────────────────────────────────────────────────────
  'football/world-cup': {
    'zh-tw': {
      lead: '2026 世界盃已經結束，這裡保留完整的存檔：每場焦點戰的賽前分析與賽後結果、淘汰賽樹狀圖、小組賽紀錄，以及賽制規則說明。',
      about: [
        '2026 世界盃第一次擴大到 48 隊，賽制也跟著改變：12 個小組，加上 8 個最佳小組第三名一起晉級 32 強。很多讀者第一次碰到「第三名怎麼比」、「同分怎麼排」這類問題，所以[賽事知識](football/world-cup/guides)把這些規則整理成可以查的說明。',
        '[賽事分析](football/world-cup/analysis)的每一篇都在賽前寫出明確的選擇，比賽結束後，文章頂端會自動顯示預測與實際結果的對照。淘汰賽的評分特別區分 90 分鐘和最終晉級：多數文章押的是 90 分鐘勝負，如果球隊要靠延長賽或 PK 才贏，只算部分命中。整屆的命中率收在[預測戰績](record)頁。',
        '賽事結束後，我們的足球內容轉向[五大聯賽](football/leagues)和[歐冠](football/champions-league)，但世界盃這些文章會繼續保留，作為下一屆的參考。',
      ],
    },
    en: {
      lead: 'The 2026 World Cup is over, and this is its full archive: pre-match analysis and results for the key games, the knockout bracket, the group-stage record and explainers on the format and rules.',
      about: [
        '2026 was the first World Cup with 48 teams, and the format changed with it: 12 groups, with the 8 best third-placed teams joining the round of 32. Many readers ran into questions like "how are third-placed teams compared?" and "how are ties broken?" for the first time, so the [guides](football/world-cup/guides) set these rules out as references you can look up.',
        'Every piece in [match analysis](football/world-cup/analysis) made a clear pick before kick-off, and after the final whistle the top of the article shows the prediction against the actual result automatically. Knockout games are graded with a distinction between 90 minutes and who goes through: most pieces picked the 90-minute result, so a team that only won in extra time or on penalties counts as a partial hit. The hit rate for the whole tournament is on the [track record](record) page.',
        'Since the tournament ended our football coverage has moved to the [Top 5 Leagues](football/leagues) and the [Champions League](football/champions-league), but these World Cup pieces stay up as a reference for the next edition.',
      ],
    },
    th: {
      lead: 'ฟุตบอลโลก 2026 จบลงแล้ว ที่นี่คือคลังข้อมูลฉบับเต็ม: บทวิเคราะห์ก่อนเกมและผลการแข่งขันของคู่สำคัญ สายการแข่งขันรอบน็อกเอาต์ ผลรอบแบ่งกลุ่ม และคำอธิบายรูปแบบการแข่งขันกับกติกา',
      about: [
        'ฟุตบอลโลก 2026 เป็นครั้งแรกที่ขยายเป็น 48 ทีม รูปแบบการแข่งขันจึงเปลี่ยนตาม: 12 กลุ่ม และทีมอันดับสามที่ดีที่สุด 8 ทีมผ่านเข้ารอบ 32 ทีมด้วย ผู้อ่านหลายคนเพิ่งเจอคำถามอย่าง "อันดับสามเทียบกันอย่างไร" หรือ "คะแนนเท่ากันจัดอันดับอย่างไร" เป็นครั้งแรก ส่วน[ความรู้ฟุตบอล](football/world-cup/guides)จึงรวบรวมกติกาเหล่านี้ไว้ให้ค้นดูได้',
        'ทุกบทใน[บทวิเคราะห์](football/world-cup/analysis)ระบุคำทายชัดเจนก่อนเกม และหลังจบเกม ส่วนบนของบทความจะแสดงคำทายเทียบกับผลจริงโดยอัตโนมัติ เกมรอบน็อกเอาต์ให้คะแนนโดยแยกผล 90 นาทีกับทีมที่ผ่านเข้ารอบ บทส่วนใหญ่ทายผล 90 นาที ถ้าทีมชนะได้ในช่วงต่อเวลาหรือดวลจุดโทษเท่านั้น จะนับเป็นถูกบางส่วน อัตราทายถูกตลอดทัวร์นาเมนต์อยู่ในหน้า[สถิติผลทำนาย](record)',
        'หลังจบทัวร์นาเมนต์ เนื้อหาฟุตบอลของเราย้ายไปที่[5 ลีกใหญ่](football/leagues)และ[แชมเปียนส์ลีก](football/champions-league) แต่บทความฟุตบอลโลกเหล่านี้ยังคงอยู่ เพื่อใช้อ้างอิงในครั้งหน้า',
      ],
    },
    bn: {
      lead: '২০২৬ বিশ্বকাপ শেষ হয়েছে; এখানে আছে নকআউট ব্র্যাকেট, গ্রুপ পর্বের ফলাফল আর নিয়মের ব্যাখ্যা।',
      about: [
        '২০২৬ ছিল প্রথম ৪৮ দলের বিশ্বকাপ, আর তার সঙ্গে বদলেছে প্রতিযোগিতার কাঠামো: ১২টি গ্রুপ, আর সেরা ৮টি তৃতীয় স্থানের দলও ৩২ দলের রাউন্ডে ওঠে। দুই দলের পয়েন্ট সমান হলে কীভাবে র‍্যাংকিং ঠিক হয়, তা আমাদের [গাইড](football/world-cup/guides)-এ ধাপে ধাপে ব্যাখ্যা করা আছে।',
        'টুর্নামেন্ট শেষ হওয়ার পর আমাদের ফুটবল কভারেজ [শীর্ষ ৫ লিগ](football/leagues) ও [চ্যাম্পিয়নস লিগ](football/champions-league)-এ সরে গেছে, তবে বিশ্বকাপের এই পাতাগুলো পরের আসরের রেফারেন্স হিসেবে থাকবে।',
      ],
    },
    tl: {
      lead: 'Tapos na ang 2026 World Cup; narito ang knockout bracket at ang resulta ng group stage.',
      about: [
        'Ang 2026 ang unang World Cup na may 48 koponan, at nagbago ang format kasabay nito: 12 grupo, at sumasali rin sa round of 32 ang 8 pinakamahusay na koponang pumangatlo.',
        'Mula nang matapos ang torneo, lumipat na ang aming football coverage sa [Top 5 Leagues](football/leagues), pero mananatili ang mga pahinang ito bilang sanggunian para sa susunod na edisyon.',
      ],
    },
  },

  // ─── World Cup analysis ──────────────────────────────────────────────────
  'football/world-cup/analysis': {
    'zh-tw': {
      lead: '世界盃焦點戰的賽前分析：賠率、歷史交手紀錄、兩隊近五場戰績和戰力比較，最後給出明確的選擇與信心指數。',
      about: [
        '每篇分析的結構都一樣：先看賠率說明的市場態度，再分別寫兩隊的狀況，接著提出一個這場比賽的觀賽重點，最後給出投注建議。我們會先確認球員確實在這屆的大名單裡，才把他列為威脅，不只依名氣判斷。',
        '文章頂端的「預測與結果」會在比賽結束後自動更新。評分依照文章寫明的基準：多數文章押的是 90 分鐘勝負，也有少數押的是誰晉級。押 90 分鐘勝負的場次，如果球隊靠延長賽或 PK 才贏，算 ⚠️ 部分命中。',
        '這些文章的成績已經全部收進[預測戰績](record)頁的世界盃卡片，包括命中、部分命中和落空的場次。請理性投注。',
      ],
    },
    en: {
      lead: 'Pre-match analysis of the World Cup\'s key games: odds, head-to-head record, each side\'s last five results and a strength comparison, ending in a clear pick and a confidence rating.',
      about: [
        'Every piece follows the same structure: first what the odds say about the market\'s view, then each team in turn, then one key thing to watch in the game, and finally the betting call. A player is only named as a threat once we have checked he is actually in this tournament\'s squad, not on reputation alone.',
        'The "prediction vs result" box at the top of each article updates automatically after the game. Grading follows the basis the article states: most pieces picked the 90-minute result, a few picked who goes through. For a 90-minute pick, a team that only won in extra time or on penalties counts as a ⚠️ partial hit.',
        'All of these results are included in the World Cup card on the [track record](record) page, hits, partial hits and misses alike. Please bet responsibly.',
      ],
    },
    th: {
      lead: 'บทวิเคราะห์ก่อนเกมของคู่สำคัญในฟุตบอลโลก: ราคาต่อรอง สถิติการพบกัน ผลห้านัดล่าสุดของสองทีม และการเปรียบเทียบความแข็งแกร่ง ปิดท้ายด้วยคำทายที่ชัดเจนและระดับความมั่นใจ',
      about: [
        'ทุกบทใช้โครงสร้างเดียวกัน: เริ่มจากราคาต่อรองบอกอะไรเกี่ยวกับมุมมองของตลาด จากนั้นเขียนถึงแต่ละทีม แล้วชี้จุดที่ต้องจับตาหนึ่งเรื่องในเกมนั้น ก่อนปิดด้วยคำแนะนำการเดิมพัน เราจะระบุผู้เล่นคนใดเป็นภัยคุกคามก็ต่อเมื่อตรวจแล้วว่าเขาอยู่ในทีมชุดทัวร์นาเมนต์นี้จริง ไม่ได้ดูแค่ชื่อเสียง',
        'กล่อง "คำทายเทียบผลจริง" ส่วนบนของบทความจะอัปเดตอัตโนมัติหลังจบเกม การให้คะแนนยึดตามเกณฑ์ที่บทความระบุ บทส่วนใหญ่ทายผล 90 นาที มีบางบททายว่าทีมใดผ่านเข้ารอบ สำหรับคำทายผล 90 นาที ถ้าทีมชนะได้ในช่วงต่อเวลาหรือดวลจุดโทษเท่านั้น จะนับเป็น ⚠️ ถูกบางส่วน',
        'ผลของบทความเหล่านี้ทั้งหมดรวมอยู่ในการ์ดฟุตบอลโลกในหน้า[สถิติผลทำนาย](record) ทั้งที่ทายถูก ถูกบางส่วน และพลาด โปรดเดิมพันอย่างมีสติ',
      ],
    },
  },

  // ─── World Cup guides ────────────────────────────────────────────────────
  'football/world-cup/guides': {
    'zh-tw': {
      lead: '48 隊新賽制的晉級規則、小組同分的比較順序、這屆和卡達世界盃相比改了哪些規則與科技，以及延長賽制度、VAR 判罰這類觀賽知識。',
      about: [
        '48 隊賽制最容易讓人搞混的是小組第三名：12 個小組的第三名裡有 8 隊能晉級，比較方式和組內排名不同，晉級後會碰到誰也要看是哪幾組的第三名出線。晉級規則那篇把這套規則從頭說明一次，同分的完整比較順序則另外寫成一篇。',
        '規則變更那篇整理了這屆和上屆卡達世界盃的差異，包括賽制擴大和比賽中使用的科技。另外幾篇回答觀賽時常被問到的問題：黃金進球和白銀進球是什麼、VAR 在什麼情況下會介入，以及那些統計上的「世界盃魔咒」。這些規則下一屆大概還會沿用，所以這些說明在世界盃結束後仍然有參考價值。',
        '想看規則在實際比賽裡造成什麼影響，可以對照[小組賽事紀錄](football/world-cup/group-stage)和[淘汰賽樹狀圖](football/world-cup/bracket)。',
      ],
    },
    en: {
      lead: 'How qualification works in the new 48-team format, the order of group tiebreakers, what changed in the rules and technology since Qatar, and match-day knowledge such as extra-time formats and VAR decisions.',
      about: [
        'The most confusing part of the 48-team format is the third-placed teams: 8 of the 12 group thirds go through, they are compared differently from teams within a group, and who they meet next depends on which groups\' thirds qualify. The qualification piece walks through these rules from the start, and the full tiebreaker order has a piece of its own.',
        'The rule-changes piece sets out how this World Cup differs from Qatar, including the larger format and the technology used during games. Other pieces answer questions that come up while watching: what golden and silver goals were, when VAR can step in, and the statistical "World Cup curses". These rules will most likely carry over to the next edition, so the explainers stay useful after the tournament.',
        'To see how the rules played out in real games, compare them with the [group results](football/world-cup/group-stage) and the [knockout bracket](football/world-cup/bracket).',
      ],
    },
    th: {
      lead: 'กติกาการผ่านเข้ารอบในรูปแบบใหม่ 48 ทีม ลำดับการตัดสินเมื่อคะแนนเท่ากันในกลุ่ม กติกาและเทคโนโลยีที่เปลี่ยนไปจากกาตาร์ และความรู้ระหว่างดูเกม เช่น ระบบช่วงต่อเวลาและการตัดสินของ VAR',
      about: [
        'ส่วนที่สับสนที่สุดของรูปแบบ 48 ทีมคือทีมอันดับสาม: จาก 12 กลุ่ม อันดับสาม 8 ทีมได้ผ่านเข้ารอบ วิธีเทียบต่างจากการจัดอันดับในกลุ่ม และคู่แข่งรอบถัดไปขึ้นอยู่กับว่าอันดับสามของกลุ่มใดผ่านเข้ารอบ บทกติกาการผ่านเข้ารอบอธิบายเรื่องนี้ตั้งแต่ต้น ส่วนลำดับการตัดสินเมื่อคะแนนเท่ากันแยกเป็นอีกบทหนึ่ง',
        'บทกติกาที่เปลี่ยนไปสรุปความแตกต่างระหว่างฟุตบอลโลกครั้งนี้กับกาตาร์ ทั้งการขยายรูปแบบการแข่งขันและเทคโนโลยีที่ใช้ในเกม อีกหลายบทตอบคำถามที่มักเกิดระหว่างดูเกม เช่น โกลเดนโกลและซิลเวอร์โกลคืออะไร VAR เข้ามาตัดสินได้เมื่อไร และ "คำสาปฟุตบอลโลก" ทางสถิติ กติกาเหล่านี้น่าจะใช้ต่อในครั้งหน้า คำอธิบายจึงยังมีประโยชน์หลังจบทัวร์นาเมนต์',
        'ดูว่ากติกาส่งผลอย่างไรในเกมจริงได้จาก[ผลรอบแบ่งกลุ่ม](football/world-cup/group-stage)และ[สายการแข่งขัน](football/world-cup/bracket)',
      ],
    },
    bn: {
      lead: 'বিশ্বকাপের গ্রুপ পর্বে দুই বা তার বেশি দলের পয়েন্ট সমান হলে র‍্যাংকিং কীভাবে ঠিক হয়।',
      about: [
        '৪৮ দলের নতুন কাঠামোয় পয়েন্ট সমান হওয়ার ঘটনা আগের চেয়ে বেশি গুরুত্বপূর্ণ, কারণ ১২টি গ্রুপের তৃতীয় স্থানের দলগুলোর মধ্যে ৮টি পরের রাউন্ডে যায়। আমাদের গাইড পয়েন্ট সমান হলে তুলনার পুরো ক্রম ধাপে ধাপে ব্যাখ্যা করে।',
        'নিয়মগুলো বাস্তব ম্যাচে কী প্রভাব ফেলেছে তা দেখতে [গ্রুপ পর্বের ফলাফল](football/world-cup/group-stage) ও [নকআউট ব্র্যাকেট](football/world-cup/bracket) দেখুন।',
      ],
    },
  },

  // ─── Cricket hub (en / th / bn) ──────────────────────────────────────────
  cricket: {
    en: {
      lead: 'Cricket predictions, post-match verification, series reviews and beginner guides. We cover international cricket: Tests, ODIs and T20 internationals.',
      about: [
        'Cricket\'s three formats call for completely different reads. A Test lasts five days and a draw is a common result, so the market has three outcomes, and the key questions are often the weather, whether the pitch changes as the match goes on, and whether either side can actually take all 20 of the opponent\'s wickets. A T20 is only twenty overs a side, short and volatile, and the toss, conditions for the new ball and death-over hitting often decide it.',
        'Every prediction states a main pick, and after the match it is checked against the ESPNcricinfo scorecard in [cricket verification](cricket/verification). As with the NBA, grading looks only at the main pick.',
        'If terms like over, wicket and innings are new to you, start with the [cricket guides](cricket/guides); all results are collected on the [track record](record) page.',
      ],
    },
    th: {
      lead: 'คำทายคริกเก็ตก่อนเกม การตรวจสอบผลหลังเกม สรุปซีรีส์ และคู่มือสำหรับมือใหม่ เราเขียนถึงคริกเก็ตนานาชาติ: เทสต์ วันเดย์ (ODI) และ T20 นานาชาติ',
      about: [
        'คริกเก็ตสามรูปแบบต้องอ่านเกมต่างกันโดยสิ้นเชิง เทสต์แมตช์เล่นห้าวัน และผลเสมอเกิดขึ้นบ่อย ตลาดจึงมีสามตัวเลือก คำถามสำคัญมักเป็นเรื่องสภาพอากาศ พิตช์จะเปลี่ยนไปตามเกมหรือไม่ และแต่ละฝ่ายมีความสามารถเก็บวิกเก็ตของคู่แข่งครบ 20 วิกเก็ตจริงหรือเปล่า ส่วน T20 เล่นฝ่ายละแค่ยี่สิบโอเวอร์ สั้นและผันผวน การเสี่ยงเหรียญ สภาพที่เอื้อต่อลูกใหม่ และการตีช่วงโอเวอร์ท้าย ๆ มักเป็นตัวตัดสินเกม',
        'ทุกคำทายระบุคำทายหลัก และหลังจบเกมจะถูกตรวจกับสกอร์การ์ดของ ESPNcricinfo ใน[ตรวจสอบผลทำนายคริกเก็ต](cricket/verification) เช่นเดียวกับ NBA การให้คะแนนดูเฉพาะคำทายหลัก',
        'ถ้าเพิ่งรู้จักคำอย่างโอเวอร์ วิกเก็ต และอินนิงส์ เริ่มจาก[ความรู้คริกเก็ต](cricket/guides)ได้ ผลทั้งหมดรวมอยู่ในหน้า[สถิติผลทำนาย](record)',
      ],
    },
    bn: {
      lead: 'ক্রিকেটের ম্যাচপূর্ব পূর্বাভাস, ম্যাচ-পরবর্তী যাচাই, সিরিজ পর্যালোচনা ও নতুনদের জন্য গাইড। আমরা আন্তর্জাতিক ক্রিকেট নিয়ে লিখি: টেস্ট, ওয়ানডে ও টি-টোয়েন্টি আন্তর্জাতিক।',
      about: [
        'ক্রিকেটের তিন ফরম্যাটে বিশ্লেষণের ধরন একেবারে আলাদা। টেস্ট পাঁচ দিনের, আর ড্র খুবই সাধারণ ফল, তাই বাজারে তিনটি বিকল্প থাকে, আর মূল প্রশ্নগুলো প্রায়ই হয় আবহাওয়া, ম্যাচ চলার সঙ্গে পিচ বদলাবে কি না, আর কোনো দল আসলেই প্রতিপক্ষের ২০টি উইকেট নিতে পারবে কি না। টি-টোয়েন্টিতে প্রতি দল মাত্র বিশ ওভার খেলে, ম্যাচ ছোট ও অনিশ্চিত, আর টস, নতুন বলের কন্ডিশন ও ডেথ ওভারের ব্যাটিং প্রায়ই ফল ঠিক করে দেয়।',
        'প্রতিটি পূর্বাভাসে একটি মূল পূর্বাভাস থাকে, আর ম্যাচের পর [ক্রিকেট যাচাই](cricket/verification)-এ ESPNcricinfo-র স্কোরকার্ডের সঙ্গে মিলিয়ে দেখা হয়। মূল্যায়নে শুধু মূল পূর্বাভাসই গোনা হয়।',
        'ওভার, উইকেট, ইনিংসের মতো শব্দ নতুন হলে [ক্রিকেট গাইড](cricket/guides) দিয়ে শুরু করুন; সব ফল [পূর্বাভাসের রেকর্ড](record) পাতায় জমা থাকে।',
      ],
    },
  },

  // ─── Cricket predictions (en / th / bn) ──────────────────────────────────
  'cricket/predictions': {
    en: {
      lead: 'Pre-match predictions for international cricket: Tests, series and T20 internationals, each with a clear pick.',
      about: [
        'A cricket prediction starts with the format, because the format decides what matters. In a Test it is the pitch: whether day one favours the bowlers or the batters, and whether it starts to turn on days four and five; and the weather, because when time runs short the chance of a draw rises sharply. In a T20 it is who bats first after the toss, how much the new ball does at that ground, and each side\'s scoring in the last few overs.',
        'The main pick is always stated, such as "draw" or "England to win". Some pieces add a view on individual performances, but grading looks only at the main pick. Odds are the line at the time of writing. Please bet responsibly.',
      ],
    },
    th: {
      lead: 'คำทายก่อนเกมของคริกเก็ตนานาชาติ: เทสต์ ซีรีส์ และ T20 นานาชาติ ทุกเกมมีคำทายที่ชัดเจน',
      about: [
        'การทำนายคริกเก็ตเริ่มจากรูปแบบการแข่งขัน เพราะรูปแบบเป็นตัวกำหนดว่าอะไรสำคัญ ในเทสต์แมตช์คือพิตช์: วันแรกเอื้อโบว์เลอร์หรือคนตี และเริ่มหมุนในวันที่สี่และห้าหรือไม่ รวมถึงสภาพอากาศ เพราะเมื่อเวลาเหลือน้อย โอกาสเสมอจะเพิ่มขึ้นมาก ส่วนใน T20 คือใครได้ตีก่อนหลังเสี่ยงเหรียญ ลูกใหม่มีผลแค่ไหนในสนามนั้น และความสามารถทำแต้มของแต่ละทีมในโอเวอร์ท้าย ๆ',
        'คำทายหลักระบุไว้เสมอ เช่น "เสมอ" หรือ "อังกฤษชนะ" บางบทมีมุมมองต่อผลงานผู้เล่นรายบุคคลด้วย แต่การให้คะแนนดูเฉพาะคำทายหลัก ราคาต่อรองเป็นราคา ณ วันที่เขียน โปรดเดิมพันอย่างมีสติ',
      ],
    },
    bn: {
      lead: 'আন্তর্জাতিক ক্রিকেটের ম্যাচপূর্ব পূর্বাভাস: টেস্ট, সিরিজ ও টি-টোয়েন্টি আন্তর্জাতিক, প্রতিটিতে স্পষ্ট সিদ্ধান্ত।',
      about: [
        'ক্রিকেট পূর্বাভাস শুরু হয় ফরম্যাট দিয়ে, কারণ ফরম্যাটই ঠিক করে কী গুরুত্বপূর্ণ। টেস্টে গুরুত্বপূর্ণ পিচ: প্রথম দিন বোলারদের নাকি ব্যাটারদের পক্ষে, আর চতুর্থ ও পঞ্চম দিনে বল ঘুরতে শুরু করবে কি না; আর আবহাওয়া, কারণ সময় কমে এলে ড্রয়ের সম্ভাবনা অনেক বেড়ে যায়। টি-টোয়েন্টিতে গুরুত্বপূর্ণ টসের পর কে আগে ব্যাট করে, ওই মাঠে নতুন বল কতটা কাজ করে, আর শেষ কয়েক ওভারে প্রতিটি দলের রান তোলার ক্ষমতা।',
        'মূল পূর্বাভাস সবসময় লেখা থাকে, যেমন "ড্র" বা "ইংল্যান্ড জিতবে"। কিছু লেখায় খেলোয়াড়দের পারফরম্যান্স নিয়েও মত থাকে, তবে মূল্যায়নে শুধু মূল পূর্বাভাস গোনা হয়। অডস হলো লেখার সময়ের লাইন। দায়িত্বশীলভাবে বাজি ধরুন।',
      ],
    },
  },

  // ─── Cricket verification (en / th / bn) ─────────────────────────────────
  'cricket/verification': {
    en: {
      lead: 'After the match, the pre-match prediction is checked against the scorecard: the reasons that held, the premises that were wrong, and results that came right for the wrong reason.',
      about: [
        'Cricket verification looks hard at whether the premise held. If the pre-match read was "neither side can take 20 wickets, so a draw is likely", afterwards we count how many wickets actually fell; if it was "the pitch has flattened out and favours the batters", we go back to the score on the first morning to check whether it really played that way from the start. When the premise was wrong, we say so, even if the result happened to land.',
        'The figures come from the ESPNcricinfo scorecard and match report. Grading looks only at the main pick, and the results are carried over to the [track record](record) page.',
      ],
    },
    th: {
      lead: 'หลังจบเกม เราตรวจคำทายก่อนเกมกับสกอร์การ์ด: เหตุผลที่ถูก สมมติฐานที่ผิด และผลที่ถูกแต่ด้วยเหตุผลที่ผิด',
      about: [
        'การตรวจสอบคริกเก็ตให้ความสำคัญกับว่าสมมติฐานเป็นจริงหรือไม่ ถ้ามุมมองก่อนเกมคือ "ไม่มีฝ่ายไหนเก็บได้ครบ 20 วิกเก็ต ผลเสมอจึงมีโอกาสสูง" หลังเกมเราจะนับว่ามีวิกเก็ตล้มจริงกี่วิกเก็ต ถ้ามุมมองคือ "พิตช์เรียบขึ้นและเอื้อคนตี" เราจะย้อนไปดูสกอร์เช้าวันแรก เพื่อตรวจว่าพิตช์เป็นแบบนั้นตั้งแต่ต้นจริงหรือไม่ ถ้าสมมติฐานผิด เราจะเขียนไว้ แม้ผลจะบังเอิญถูกก็ตาม',
        'ตัวเลขยึดตามสกอร์การ์ดและรายงานการแข่งขันของ ESPNcricinfo การให้คะแนนดูเฉพาะคำทายหลัก และผลทั้งหมดรวมไว้ในหน้า[สถิติผลทำนาย](record)',
      ],
    },
    bn: {
      lead: 'ম্যাচের পর স্কোরকার্ডের সঙ্গে ম্যাচপূর্ব পূর্বাভাস মিলিয়ে দেখা হয়: কোন যুক্তি টিকেছে, কোন ধারণা ভুল ছিল, আর কোন ফল ভুল কারণে মিলেছে।',
      about: [
        'ক্রিকেট যাচাইয়ে বিশেষভাবে দেখা হয় মূল ধারণাটি সত্যি হয়েছিল কি না। ম্যাচের আগে যদি বলা হয় "কোনো দলই ২০টি উইকেট নিতে পারবে না, তাই ড্রয়ের সম্ভাবনা বেশি", তাহলে ম্যাচের পর আমরা গুনে দেখি আসলে কতগুলো উইকেট পড়েছে; যদি বলা হয় "পিচ সমতল হয়ে ব্যাটারদের পক্ষে গেছে", তাহলে প্রথম দিনের সকালের স্কোরে ফিরে গিয়ে দেখি পিচ শুরু থেকেই সত্যিই এমন ছিল কি না। ধারণা ভুল হলে আমরা তা লিখি, ফল কাকতালীয়ভাবে মিলে গেলেও।',
        'পরিসংখ্যান ESPNcricinfo-র স্কোরকার্ড ও ম্যাচ রিপোর্ট থেকে নেওয়া। মূল্যায়নে শুধু মূল পূর্বাভাস গোনা হয়, আর ফলগুলো [পূর্বাভাসের রেকর্ড](record) পাতায় যুক্ত হয়।',
      ],
    },
  },

  // ─── Cricket trends ──────────────────────────────────────────────────────
  'cricket/trends': {
    'zh-tw': {
      lead: '不看單場，看整個系列賽：系列賽戰報、關鍵球員表現，以及兩隊在系列賽中的走向。',
      about: [
        '國際板球通常以系列賽進行，兩隊連打兩到五場測試賽，或接連幾場一日賽、T20。單場結果容易受天氣和擲硬幣影響，系列賽才看得出兩隊真正的差距：誰的投手群能在不同場地持續拿下三柱門，誰的打線只在主場有效。',
        '系列賽戰報會整理每一場的轉折點，以及哪位球員主導了系列賽。這些內容也會成為之後同一對手再次交手時的預測背景。',
      ],
    },
    en: {
      lead: 'Not single matches but whole series: series reviews, the standout players and how each side\'s series unfolded.',
      about: [
        'International cricket is usually played in series, with two sides meeting for two to five Tests in a row or a run of ODIs and T20s. A single match is easily swayed by the weather and the toss; only a series shows the real gap between two teams: whose bowling attack keeps taking wickets on different pitches, and whose batting only works at home.',
        'Series reviews pick out the turning point of each match and the player who shaped the series. They also become the background for predictions the next time the same two sides meet.',
      ],
    },
    th: {
      lead: 'ไม่ใช่เกมเดียว แต่ดูทั้งซีรีส์: สรุปซีรีส์ ผู้เล่นที่โดดเด่น และทิศทางของสองทีมตลอดซีรีส์',
      about: [
        'คริกเก็ตนานาชาติมักแข่งเป็นซีรีส์ สองทีมเจอกันในเทสต์สองถึงห้านัดติดต่อกัน หรือวันเดย์และ T20 หลายนัด ผลเกมเดียวถูกสภาพอากาศและการเสี่ยงเหรียญเปลี่ยนได้ง่าย ซีรีส์เท่านั้นที่ทำให้เห็นช่องว่างจริงระหว่างสองทีม ว่าชุดโบว์เลอร์ของใครเก็บวิกเก็ตได้ต่อเนื่องในพิตช์ต่างกัน และแนวตีของใครได้ผลเฉพาะในบ้าน',
        'สรุปซีรีส์จะชี้จุดเปลี่ยนของแต่ละเกม และผู้เล่นที่กำหนดทิศทางของซีรีส์ เนื้อหาเหล่านี้ยังเป็นพื้นฐานของการทำนายเมื่อสองทีมเดิมเจอกันอีกครั้ง',
      ],
    },
    bn: {
      lead: 'একটি ম্যাচ নয়, পুরো সিরিজ: সিরিজ পর্যালোচনা, সেরা খেলোয়াড় আর পুরো সিরিজে দুই দলের গতিপথ।',
      about: [
        'আন্তর্জাতিক ক্রিকেট সাধারণত সিরিজে খেলা হয়; দুই দল পরপর দুই থেকে পাঁচটি টেস্ট খেলে, বা কয়েকটি ওয়ানডে ও টি-টোয়েন্টি। একটি ম্যাচের ফল আবহাওয়া আর টসে সহজেই বদলে যায়; শুধু একটি সিরিজই দুই দলের আসল ব্যবধান দেখায়: কার বোলিং আক্রমণ বিভিন্ন পিচে নিয়মিত উইকেট নেয়, আর কার ব্যাটিং শুধু ঘরের মাঠে কাজ করে।',
        'সিরিজ পর্যালোচনায় প্রতিটি ম্যাচের মোড় ঘোরানো মুহূর্ত আর সিরিজের নিয়ন্ত্রক খেলোয়াড়কে তুলে ধরা হয়। পরের বার একই দুই দল মুখোমুখি হলে এগুলোই পূর্বাভাসের ভিত্তি হয়।',
      ],
    },
  },

  // ─── Cricket guides ──────────────────────────────────────────────────────
  'cricket/guides': {
    'zh-tw': {
      lead: '板球入門：over、wicket、innings 是什麼，測試賽、一日賽、T20 有什麼不同，以及板球的盤口怎麼看。',
      about: [
        '板球對多數人最陌生的地方，是比賽的計算單位。一個 over 是六顆球，一局 innings 在打者出局十人或用完規定的 over 數時結束，測試賽則沒有 over 上限，兩隊各打兩局。規則入門那篇從這些基本單位講起，讓第一次看板球的人也能看懂記分表。',
        '投注入門那篇說明不同賽制的盤口差異：測試賽有和局選項，限制 over 數的賽制則幾乎不會出現和局；並且整理去哪裡查場地、天氣和球員資料。',
        '看懂規則後，可以到[板球預測](cricket/predictions)看實際比賽怎麼判斷。',
      ],
    },
    en: {
      lead: 'Cricket for beginners: what overs, wickets and innings are, how Tests, ODIs and T20s differ, and how to read cricket betting lines.',
      about: [
        'What most newcomers find strangest about cricket is how the game is counted. An over is six balls; an innings ends when ten batters are out or the set number of overs is used up; and a Test has no overs limit, with each side batting twice. The rules piece starts from these basic units so that a first-time viewer can read a scorecard.',
        'The betting basics piece explains how the markets differ by format: Tests have a draw option, while limited-overs formats almost never end in a draw. It also lists where to check pitch, weather and player information.',
        'Once the rules make sense, [cricket predictions](cricket/predictions) show how real matches are read.',
      ],
    },
    th: {
      lead: 'คริกเก็ตสำหรับมือใหม่: โอเวอร์ วิกเก็ต และอินนิงส์คืออะไร เทสต์ วันเดย์ และ T20 ต่างกันอย่างไร และวิธีอ่านราคาต่อรองคริกเก็ต',
      about: [
        'สิ่งที่มือใหม่ส่วนใหญ่รู้สึกแปลกที่สุดในคริกเก็ตคือหน่วยนับของเกม หนึ่งโอเวอร์คือหกลูก หนึ่งอินนิงส์จบเมื่อคนตีออกครบสิบคน หรือใช้โอเวอร์ครบตามที่กำหนด ส่วนเทสต์แมตช์ไม่มีจำกัดโอเวอร์ และแต่ละทีมได้ตีสองอินนิงส์ บทกติกาเริ่มจากหน่วยพื้นฐานเหล่านี้ เพื่อให้คนที่ดูครั้งแรกอ่านสกอร์การ์ดได้',
        'บทพื้นฐานการเดิมพันอธิบายว่าตลาดต่างกันอย่างไรในแต่ละรูปแบบ เทสต์มีตัวเลือกเสมอ ส่วนรูปแบบจำกัดโอเวอร์แทบไม่จบด้วยผลเสมอ และรวบรวมแหล่งข้อมูลพิตช์ สภาพอากาศ และผู้เล่นไว้ด้วย',
        'เมื่อเข้าใจกติกาแล้ว ลองดู[ทำนายผลคริกเก็ต](cricket/predictions) ว่าเกมจริงถูกวิเคราะห์อย่างไร',
      ],
    },
    bn: {
      lead: 'ক্রিকেট বাজির মৌলিক বিষয়: টেস্ট, ওয়ানডে ও টি-টোয়েন্টির পার্থক্য, আসল অডস দেখতে কেমন, আর তথ্য কোথায় দেখবেন।',
      about: [
        'ফরম্যাট অনুযায়ী বাজার আলাদা: টেস্টে ড্রয়ের বিকল্প থাকে, কিন্তু সীমিত ওভারের ফরম্যাটে ড্র প্রায় হয়ই না। তাই একই দলের ম্যাচেও ফরম্যাট বদলালে বিশ্লেষণের প্রশ্নগুলো বদলে যায়।',
        'গাইডটি পিচ, আবহাওয়া ও খেলোয়াড়দের তথ্য কোথায় দেখতে হয় তাও তালিকা করে। মৌলিক বিষয় বোঝার পর [ক্রিকেট পূর্বাভাস](cricket/predictions)-এ দেখুন বাস্তব ম্যাচ কীভাবে বিশ্লেষণ করা হয়।',
      ],
    },
  },

  // ─── Strategy (zh-tw / en / th) ──────────────────────────────────────────
  strategy: {
    'zh-tw': {
      lead: '和運動項目無關的基本功：賠率代表的機率、莊家抽水、期望值，以及為什麼資金控管比選對一場比賽更重要。',
      about: [
        '我們每一篇預測都會提到賠率透露的市場態度，這背後的數學就在這裡。賠率可以換算成隱含機率，所有結果的機率加起來超過 100% 的部分就是莊家抽水；判斷一個投注值不值得，看的是期望值，而不是贏的機率高不高。',
        '這一區也說明為什麼我們不建議照用凱利公式，以及最常見的幾個誤區。文章用站上真實的盤口示範計算，讀完可以自己算一次看看。',
        '請理性投注。如果你覺得投注已經影響到生活，請參考[負責任博彩](responsible-gambling)頁。',
      ],
    },
    en: {
      lead: 'The fundamentals that apply to every sport: what odds say about probability, the bookmaker\'s margin, expected value, and why bankroll management matters more than picking any one game right.',
      about: [
        'Every one of our predictions mentions what the odds say about the market\'s view, and the maths behind that lives here. Odds convert into an implied probability, and the amount by which all the outcomes add up to more than 100% is the bookmaker\'s margin. Whether a bet is worth making depends on its expected value, not on how likely it is to win.',
        'This section also explains why we don\'t recommend using the Kelly criterion as is, and covers the most common mistakes. The piece works through the calculations with real lines from the site, so you can try them yourself afterwards.',
        'Please bet responsibly. If you feel betting is affecting your life, see our [responsible gambling](responsible-gambling) page.',
      ],
    },
    th: {
      lead: 'พื้นฐานที่ใช้ได้กับทุกกีฬา: ราคาต่อรองบอกความน่าจะเป็นอย่างไร ค่าน้ำของเจ้ามือ ค่าคาดหวัง และทำไมการบริหารเงินสำคัญกว่าการทายถูกเกมใดเกมหนึ่ง',
      about: [
        'ทุกบทวิเคราะห์ของเราพูดถึงสิ่งที่ราคาต่อรองบอกเกี่ยวกับมุมมองของตลาด และคณิตศาสตร์เบื้องหลังอยู่ที่นี่ ราคาต่อรองแปลงเป็นความน่าจะเป็นแฝงได้ ส่วนที่ความน่าจะเป็นของทุกผลรวมกันเกิน 100% คือค่าน้ำของเจ้ามือ การเดิมพันหนึ่งครั้งคุ้มหรือไม่ขึ้นอยู่กับค่าคาดหวัง ไม่ใช่โอกาสชนะสูงหรือต่ำ',
        'หมวดนี้ยังอธิบายว่าทำไมเราไม่แนะนำให้ใช้สูตรเคลลี่ตรง ๆ และรวมความเข้าใจผิดที่พบบ่อยที่สุดไว้ด้วย บทความคำนวณให้ดูด้วยราคาจริงจากเว็บไซต์ อ่านจบแล้วลองคำนวณเองได้',
        'โปรดเดิมพันอย่างมีสติ ถ้ารู้สึกว่าการเดิมพันเริ่มกระทบชีวิต ดูหน้า[การพนันอย่างรับผิดชอบ](responsible-gambling)ของเรา',
      ],
    },
  },
};

export function sectionIntro(section: string, lang: string): SectionIntro | undefined {
  return SECTION_INTROS[section]?.[lang as Lang];
}
