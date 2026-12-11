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
};

export function sectionIntro(section: string, lang: string): SectionIntro | undefined {
  return SECTION_INTROS[section]?.[lang as Lang];
}
