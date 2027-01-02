/* نطاق / Nitaq — كتالوج لغات الواجهة.
   المفتاح هو النص العربي زي ما هو ظاهر في الصفحة، والقيمة ترجمة اللغة.
   أسماء الأقمار والقنوات والباقات ما تتترجمش هنا؛ الأقمار بتتحوّل لاتيني في طبقة الأرقام. */
window.CF_LANGS = ["ar", "en", "fr", "es", "de", "pt", "ru", "zh", "hi", "id", "tr", "ur"];
window.CF_CAT = {
  ar: {},
  en: {
    "متابَع ✓": "Following ✓",

    "صفحات قريبة": "Nearby pages",
    "حاسبة توجيه الطبق": "Dish alignment calculator",
    "نطاق": "Nitaq",

    "الرئيسية": "Home",
    "آخر التغييرات": "Changes",
    "الدليل": "Guide",
    "قنواتي": "My channels",
    "قنواتي وآخر التغييرات": "My channels and latest changes",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Save channels to your list and see the latest frequency changes recorded at the source. The list is for review here, and no automatic notifications are sent.",
    "قنواتك": "Your channels",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "No saved channels. Add a channel from its page and it appears here.",
    "افحص التغييرات الآن": "Check for changes now",
    "مزامنة قنواتي": "Sync my channels",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "The latest recorded in the source data, with the old value, the new one and the date.",
    "إضافة إرسال": "Feed added",
    "قديم:": "Old:",
    "جديد:": "New:",
    "تغيير إرسال": "Feed change",
    "يعرض هنا أحدث 20 تغييرات.": "The latest 20 changes are shown here.",
    "سجل التغييرات الكامل (1045)": "The full change log (1045)",
    "المصدر:": "Source:",
    "كيف تضيف قناة؟": "How do you add a channel?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Open the channel page and press «Add to my channels». The channel is saved in your list so you can check its frequency here, and no automatic notifications are sent from it.",
    "البيانات من كتالوج": "Data from the catalogue",
    "آخر تحديث للبيانات:": "Site data updated:",
    "كل الأقمار": "All satellites",
    "دليل الرسيفر": "Receiver guide",
    "حسابك في كل المواقع": "Your account across all the sites",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — All rights reserved. Copying this site, its design or its data, or republishing it, is not allowed without written permission.",
    "آخر التغييرات على الترددات": "Latest frequency changes",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "The 200 most recent frequencies that carry channels, ordered by the last modification recorded at the source, newest first.",
    "آخر تحديث": "Last updated",
    "القمر": "Satellite",
    "التردد": "Frequency",
    "معدل الترميز": "Symbol rate",
    "النظام": "System",
    "قنوات": "Channels",
    "مفتوحة": "FTA",
    "التفاصيل": "Details",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "The date is the last modification recorded at the source, not the date of a personal test, and not proof that the frequency works right now.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Site data updated: 26 December 2026 ·",
    "تنبيهات الترددات": "Frequency alerts",
    "هذه الصفحة غير موجودة": "This page does not exist",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "The link may have changed, or there is a typo in it.",
    "الرجوع لـنطاق": "Back to Nitaq",
    "الترددات": "Frequencies",
    "حاسبة توجيه الطبق": "Dish pointing calculator",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Enter your place (or pick a city) and choose the satellite, and see which way to turn the dish, at what angle, and how to turn the LNB. The calculation runs in your browser and works offline after the first visit.",
    "مدينة جاهزة (اختياري)": "A ready city (optional)",
    "خط العرض (شمال +)": "Latitude (north +)",
    "خط الطول (شرق +)": "Longitude (east +)",
    "استخدم موقعي الحالي": "Use my current location",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "The calculation is mathematical on a spherical Earth: it can differ from reality by a degree or two because of terrain and elevation. The angle is from true north, and a magnetic compass reads magnetic north.",
    "الاتجاه (من الشمال)": "Direction (from north)",
    "زاوية الارتفاع": "Elevation angle",
    "دوران الـLNB": "LNB skew",
    "المسافة للقمر": "Distance to the satellite",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "Direction is measured from north clockwise: 90° = east, 180° = south, 270° = west.",
    "كيف تستخدم الأرقام": "How to use the numbers",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Set the dish to the direction shown (from north, clockwise), and start with this elevation angle.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Move the dish slowly around both angles until you find a signal on the meter or on the receiver screen.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Turn the LNB by the angle shown: positive is clockwise as you stand behind the dish, negative is the other way.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Pick a frequency from the satellite page and fine-tune the signal on it, then run a blind scan on the satellite.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "The calculator is part of Nitaq — satellite channel frequencies. The numbers are computed from your coordinates in the browser, and no data is uploaded.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Illustrated guide: how to add a frequency on your receiver",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Five steps, with no technician needed, and a picture explaining each step.",
    "سلك الكابل": "The cable",
    "الرسيفر": "Receiver",
    "الطبق": "Dish",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "The dish points at the satellite, the LNB sits at the focus of the dish, and the cable runs to the receiver.",
    "الخطوات": "Steps",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Choose the satellite from the satellite list in the receiver. If it is not in the list, add it first with its orbital position (for example: Nilesat 7°W).",
    "ادخل على": "Open",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Enter the frequency and symbol rate exactly as they are on the card on the site, and choose polarisation H or V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "The transmission type differs from one frequency to another and is set by the frequency itself: if it says",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "choose DVB-S2 and 8PSK; if it says",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "choose DVB-S and QPSK. The wrong choice makes the scan find no channels.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Press scan, and when it finishes you will find the channels of that frequency in the channel list.",
    "القائمة الرئيسية": "Main menu",
    "التركيب": "Installation",
    "الإعدادات": "Settings",
    "اختيار القمر": "Choose satellite",
    "إضافة تردد": "Add frequency",
    "بحث": "Scan",
    "التردد الجديد": "The new frequency",
    "الاستقطاب H/V": "Polarisation H/V",
    "حفظ ثم بحث": "Save then scan",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "The same path on most receivers: Installation ← Choose satellite ← Add frequency ← Scan. The names can differ a little from one device to another.",
    "إذا لم توجد إشارة إطلاقًا": "If there is no signal at all",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Make sure the satellite selected in the receiver is the same one the dish points at.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "If every frequency on one satellite is down, the problem is the dish, the cable or the LNB, not the frequency.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "If only one frequency is down, try another frequency on the same satellite, then report that frequency from its page.",
    "أسئلة شائعة": "Frequently asked questions",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Why does the channel say «no signal» when the frequency is written correctly?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Usually the frequency changed, the channel moved to another frequency, or your dish needs finer alignment. Try another frequency on the same satellite, and if every frequency is down there is a problem with the dish, the cable or the LNB.",
    "ما الفرق بين DVB-S وDVB-S2؟": "What is the difference between DVB-S and DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Both are digital broadcast standards, but DVB-S2 is newer and carries HD and higher quality channels. If the frequency says DVB-S2 choose 8PSK, and if it says DVB-S choose QPSK.",
    "ما معنى H وV؟": "What do H and V mean?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H means horizontal polarisation and V vertical. With the wrong polarisation the channels will not appear, even if the frequency and symbol rate are right.",
    "ما معدل الترميز (Symbol Rate)؟": "What is the symbol rate?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "A number describing the data rate on the frequency, and most Arab satellite frequencies are 27500. It has to be entered exactly as it is.",
    "ما معنى علامة القفل على القناة؟": "What does the lock mark on a channel mean?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "It means the channel is encrypted and opens with a subscription from the package (such as beIN or OSN). The frequency itself is correct, but the broadcast needs a card or a subscription.",
    "كم مرة تتغيّر الترددات؟": "How often do frequencies change?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "There is no fixed schedule. Channels change frequencies when contracts are renewed or broadcasts move. This page is updated from the KingOfSat database, and the last update date is written above.",
    "دليل حسب نوع الرسيفر": "Guide by receiver brand",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Menu names differ from one device to another, so the most accurate thing is to go back to the manufacturer's page for your device. These are official pages for the brands that have a manual or download available.",
    "مركز التحميل والأدلة": "Download and manuals centre",
    "الدعم والأدلة": "Support and manuals",
    "الأسئلة الشائعة والأدلة": "FAQ and manuals",
    "السوفتوير والأدلة": "Software and manuals",
    "الدعم والتحميل": "Support and downloads",
    "الأدلة الرسمية": "Official manuals",
    "تحميلات الرسيفرات": "Receiver downloads",
    "السوفتوير": "Software",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "These links open the manufacturer's pages outside this site. There are no pages for other devices because no official manual is available from them, and if your receiver is not in the list use the general steps above.",
    "مخطط الطبق والـ LNB والرسيفر": "Diagram of the dish, LNB and receiver",
    "مسار القوائم في الرسيفر": "The menu path on the receiver",
    "حاسبة الطبق": "Dish calculator",
    "ترددات القنوات الفضائية": "Satellite channel frequencies",
    "الكل": "All",
    "مشفّرة": "Encrypted",
    "انسخ التردد": "Copy frequency",
    "قناة مشفّرة": "Encrypted channel",
    "الجودة": "Quality",
    "HD وأعلى": "HD and above",
    "عادية": "Standard",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Works without internet — the page is stored on your device after the first visit, and your data stays with you.",
    "أقمار": "Satellites",
    "قناة": "Channel",
    "قناة مفتوحة": "Free-to-air channel",
    "قناة HD حسب KingOfSat": "HD channel according to KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "These numbers are counts in the database, not proof that every channel is working. Each frequency carries the last modification date from the source, and if it does not work for you, you can report it.",
    "انظر آخر تغييرات الترددات": "See the latest frequency changes",
    "ما الذي يميّز نطاق": "What makes Nitaq different",
    "قناة و": "channels and",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "frequencies across 5 satellites, with Arabic search that understands the name however it is written or misspelled",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "A full English version on the same data for anyone working with satellites abroad:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Dish pointing calculator: the direction, elevation angle and LNB skew from your place:",
    "افتح الحاسبة": "Open the calculator",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Works offline after the first visit, with alerts when a channel's frequency changes",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "These numbers are computed from the data itself when the page opens (last update:",
    ")، وليست مكتوبة يدويًا": "), not written by hand",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "This page was built from data older than the latest update, and we are refreshing it for you automatically.",
    "ثبّت الصفحة على الشاشة": "Install the page on your screen",
    "جاهزة تشتغل أوفلاين": "Ready to work offline",
    "نتيجة البحث": "Search results",
    "القناة": "Channel",
    "الاستقطاب": "Polarisation",
    "التشفير": "Encryption",
    "الأقمار": "Satellites",
    "لم تجد قناتك؟": "Can't find your channel?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Type the channel name above and you will find the satellite and frequency. If it is not there at all, it is not recorded in the catalogue we update from, which happens with new or local channels.",
    "فهرس القنوات بالاسم العربي": "Channel index by Arabic name",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Illustrated guide to adding a frequency on your receiver",
    "تنبيهات تغيّر التردد على جهازك": "Frequency change alerts on your device",
    "بريدك الإلكتروني": "Your email",
    "أضفني للقائمة": "Add me to the list",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "One email only, and we send when there is something worth it. You can ask to remove your email at any time.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "From the Masar group — one account across all its sites",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Type the channel name… for example: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Search for a channel",
    "القنوات": "Channels",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Frequencies change when channels change their broadcast, and the date written on each change is the date recorded at the source.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), taken on 3 December 2026. Frequencies change when channels change their broadcast, and the date written on each frequency is the last modification recorded at the source, not the date of a personal test.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Frequencies change when channels change their broadcast, and the date written on each frequency is the last modification recorded at the source, not the date of a personal test.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Site data updated» shows when this site's data was refreshed. The date beside each frequency is the last modification recorded by the source, not a reception test. The counts reflect the contents of the catalogue and do not confirm that every channel is broadcasting now.",
    "تابع تغيّر التردد": "Follow frequency changes",
    "كل الترددات المسجّلة للقناة": "All recorded frequencies for this channel",
    "الحالة": "Status",
    "محدّث حديثًا": "Recently updated",
    "قنوات على نفس التردد": "Channels on the same frequency",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "The update date is the last change recorded at the source, not proof that the channel is broadcasting right now.",
    "التنبيهات": "Alerts",
    "ترددات": "Frequencies",
    "🔒 مشفّرة": "🔒 Encrypted",
    "نسخ": "Copy",
    "أبلغ أن التردد لا يعمل": "Report this frequency as not working",
    "رأسي V": "Vertical V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "Needs review",
    "تاريخ غير مسجّل": "Date not recorded",
    "آخر تحديث: غير مسجّل": "Updated: not recorded",
    "فلترة": "Filters",
    "التصنيف": "Category",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "No channel matches this filter. Try removing a filter or changing the search word.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "How to add the frequency on your receiver",
    "أضف لقنواتي": "Add to my channels",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Frequency data from KingOfSat updates daily (last update:",
    ")، واللي اتغيّر بتلاقيه في": "), and what changed is in",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". The channel list itself and its count are still from the original page snapshot.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), last source update",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Frequencies change when broadcasters adjust their transmission, and the date shown for each frequency is the last change recorded at the source, not the date of a personal test.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Open the Installation menu on your receiver and choose the satellite you want (for example Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Press Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Enter the frequency in full: the number (e.g. 11727), the polarization (H horizontal or V vertical), and the symbol rate (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "The transmission standard comes from the frequency itself, not the receiver: if the frequency says DVB-S2 8PSK choose DVB-S2 and 8PSK, and if it says DVB-S QPSK choose DVB-S and QPSK. A wrong choice means the scan finds no channels on that frequency.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Press Scan, and when it finishes you will find the channels of this frequency in the channel list.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Your saved channels appear here for review, without automatic alerts.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", and the channel list and its count come from the original page snapshot.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), last source update",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", and the channel list and its count come from the original page snapshot. Changes since then are in"
  },
  fr: {
    "الرئيسية": "Accueil",
    "آخر التغييرات": "Changements",
    "الدليل": "Guide",
    "قنواتي": "Mes chaînes",
    "قنواتي وآخر التغييرات": "Mes chaînes et les derniers changements",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Enregistrez des chaînes dans votre liste et voyez les derniers changements de fréquence relevés à la source. La liste sert à consulter ici, et aucune notification automatique n'est envoyée.",
    "قنواتك": "Vos chaînes",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Aucune chaîne enregistrée. Ajoutez une chaîne depuis sa page pour qu'elle apparaisse ici.",
    "افحص التغييرات الآن": "Vérifier les changements maintenant",
    "مزامنة قنواتي": "Synchroniser mes chaînes",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Les dernières valeurs relevées dans les données de la source, avec l'ancienne valeur, la nouvelle et la date.",
    "إضافة إرسال": "Ajout de flux",
    "قديم:": "Avant :",
    "جديد:": "Après :",
    "تغيير إرسال": "Changement de flux",
    "يعرض هنا أحدث 20 تغييرات.": "Les 20 derniers changements sont affichés ici.",
    "سجل التغييرات الكامل (1045)": "Le journal complet des changements (1045)",
    "المصدر:": "Source :",
    "كيف تضيف قناة؟": "Comment ajouter une chaîne ?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Ouvrez la page de la chaîne et appuyez sur « Ajouter à mes chaînes ». La chaîne est enregistrée dans votre liste pour vérifier sa fréquence ici, et aucune notification automatique n'en est envoyée.",
    "البيانات من كتالوج": "Données du catalogue",
    "آخر تحديث للبيانات:": "Données du site mises à jour :",
    "كل الأقمار": "Tous les satellites",
    "دليل الرسيفر": "Guide du récepteur",
    "حسابك في كل المواقع": "Votre compte sur tous les sites",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Tous droits réservés. Copier ce site, son design ou ses données, ou le republier, est interdit sans autorisation écrite.",
    "آخر التغييرات على الترددات": "Derniers changements de fréquences",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "Les 200 fréquences les plus récentes qui portent des chaînes, triées par date de dernière modification relevée à la source, de la plus récente à la plus ancienne.",
    "آخر تحديث": "Dernière mise à jour",
    "القمر": "Satellite",
    "التردد": "Fréquence",
    "معدل الترميز": "Débit de symbole",
    "النظام": "Norme",
    "قنوات": "Chaînes",
    "مفتوحة": "En clair",
    "التفاصيل": "Détails",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "La date est celle de la dernière modification relevée à la source, pas la date d'un test personnel, et pas la preuve que la fréquence fonctionne maintenant.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Données du site mises à jour : 26 décembre 2026 ·",
    "تنبيهات الترددات": "Alertes de fréquence",
    "هذه الصفحة غير موجودة": "Cette page n'existe pas",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Le lien a peut-être changé, ou il contient une faute de frappe.",
    "الرجوع لـنطاق": "Retour à Nitaq",
    "الترددات": "Fréquences",
    "حاسبة توجيه الطبق": "Calculateur de pointage de la parabole",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Entrez votre lieu (ou choisissez une ville) et le satellite, et voyez dans quelle direction tourner la parabole, à quel angle, et comment orienter le LNB. Le calcul se fait dans le navigateur et fonctionne hors ligne après la première visite.",
    "مدينة جاهزة (اختياري)": "Ville prête (facultatif)",
    "خط العرض (شمال +)": "Latitude (nord +)",
    "خط الطول (شرق +)": "Longitude (est +)",
    "استخدم موقعي الحالي": "Utiliser ma position actuelle",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "Le calcul est mathématique sur une Terre sphérique : il peut différer de la réalité d'un degré ou deux à cause du relief et de l'altitude. L'angle part du nord vrai, et une boussole lit le nord magnétique.",
    "الاتجاه (من الشمال)": "Azimut (depuis le nord)",
    "زاوية الارتفاع": "Angle d'élévation",
    "دوران الـLNB": "Inclinaison du LNB",
    "المسافة للقمر": "Distance au satellite",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "L'azimut se mesure depuis le nord dans le sens horaire : 90° = est, 180° = sud, 270° = ouest.",
    "كيف تستخدم الأرقام": "Comment utiliser les chiffres",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Réglez la parabole sur l'azimut indiqué (depuis le nord, sens horaire), et commencez par cet angle d'élévation.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Bougez la parabole lentement sur les deux angles jusqu'à trouver un signal sur le mesureur ou sur l'écran du récepteur.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Tournez le LNB de l'angle indiqué : le positif dans le sens horaire quand vous êtes derrière la parabole, le négatif dans l'autre sens.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Choisissez une fréquence sur la page du satellite et affinez le signal dessus, puis lancez une recherche aveugle sur le satellite.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "Le calculateur fait partie de Nitaq — fréquences des chaînes satellite. Les chiffres sont calculés à partir de vos coordonnées dans le navigateur, et aucune donnée n'est envoyée.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Guide illustré : comment ajouter une fréquence sur votre récepteur",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Cinq étapes, sans avoir besoin d'un technicien, avec une image qui explique chaque étape.",
    "سلك الكابل": "Le câble",
    "الرسيفر": "Récepteur",
    "الطبق": "Parabole",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "La parabole pointe vers le satellite, le LNB est au foyer de la parabole, et le câble va au récepteur.",
    "الخطوات": "Étapes",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Choisissez le satellite dans la liste des satellites du récepteur. S'il n'y est pas, ajoutez-le d'abord avec sa position orbitale (par exemple : Nilesat 7°O).",
    "ادخل على": "Ouvrez",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Entrez la fréquence et le débit de symbole exactement comme sur la fiche du site, et choisissez la polarisation H ou V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "Le type de diffusion varie d'une fréquence à l'autre et dépend de la fréquence elle-même : s'il est écrit",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "choisissez DVB-S2 et 8PSK ; s'il est écrit",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "choisissez DVB-S et QPSK. Un mauvais choix fait que la recherche ne trouve aucune chaîne.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Appuyez sur recherche, et à la fin vous trouverez les chaînes de cette fréquence dans la liste des chaînes.",
    "القائمة الرئيسية": "Menu principal",
    "التركيب": "Installation",
    "الإعدادات": "Réglages",
    "اختيار القمر": "Choisir le satellite",
    "إضافة تردد": "Ajouter une fréquence",
    "بحث": "Recherche",
    "التردد الجديد": "La nouvelle fréquence",
    "الاستقطاب H/V": "Polarisation H/V",
    "حفظ ثم بحث": "Enregistrer puis rechercher",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "Le même chemin sur la plupart des récepteurs : Installation ← Choisir le satellite ← Ajouter une fréquence ← Recherche. Les noms peuvent varier un peu d'un appareil à l'autre.",
    "إذا لم توجد إشارة إطلاقًا": "S'il n'y a aucun signal",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Vérifiez que le satellite choisi dans le récepteur est bien celui vers lequel la parabole pointe.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Si toutes les fréquences d'un même satellite sont muettes, le problème vient de la parabole, du câble ou du LNB, pas de la fréquence.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Si une seule fréquence est muette, essayez une autre fréquence du même satellite, puis signalez cette fréquence depuis sa page.",
    "أسئلة شائعة": "Questions fréquentes",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Pourquoi la chaîne affiche « pas de signal » alors que la fréquence est correcte ?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Le plus souvent la fréquence a changé, la chaîne a migré vers une autre fréquence, ou votre parabole demande un réglage plus fin. Essayez une autre fréquence du même satellite, et si toutes sont muettes il y a un problème de parabole, de câble ou de LNB.",
    "ما الفرق بين DVB-S وDVB-S2؟": "Quelle différence entre DVB-S et DVB-S2 ?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Les deux sont des normes de diffusion numérique, mais DVB-S2 est plus récent et transporte les chaînes HD et de meilleure qualité. Si la fréquence indique DVB-S2, choisissez 8PSK ; si elle indique DVB-S, choisissez QPSK.",
    "ما معنى H وV؟": "Que veulent dire H et V ?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H signifie polarisation horizontale et V verticale. Avec une mauvaise polarisation, les chaînes n'apparaissent pas, même si la fréquence et le débit de symbole sont corrects.",
    "ما معدل الترميز (Symbol Rate)؟": "Qu'est-ce que le débit de symbole ?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Un nombre qui décrit le débit de données sur la fréquence, et la plupart des fréquences des satellites arabes sont à 27500. Il faut le saisir exactement tel quel.",
    "ما معنى علامة القفل على القناة؟": "Que signifie le cadenas sur une chaîne ?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Cela veut dire que la chaîne est cryptée et s'ouvre avec un abonnement du bouquet (comme beIN ou OSN). La fréquence elle-même est correcte, mais la diffusion demande une carte ou un abonnement.",
    "كم مرة تتغيّر الترددات؟": "À quelle fréquence les fréquences changent-elles ?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Il n'y a pas de calendrier fixe. Les chaînes changent de fréquence au renouvellement des contrats ou lors d'un déplacement de diffusion. Cette page est mise à jour depuis la base KingOfSat, et la date de dernière mise à jour est indiquée plus haut.",
    "دليل حسب نوع الرسيفر": "Guide par marque de récepteur",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Les noms de menus varient d'un appareil à l'autre : le plus sûr est de revenir à la page du fabricant de votre appareil. Voici des pages officielles des marques qui proposent un manuel ou un téléchargement.",
    "مركز التحميل والأدلة": "Centre de téléchargement et manuels",
    "الدعم والأدلة": "Support et manuels",
    "الأسئلة الشائعة والأدلة": "FAQ et manuels",
    "السوفتوير والأدلة": "Logiciels et manuels",
    "الدعم والتحميل": "Support et téléchargements",
    "الأدلة الرسمية": "Manuels officiels",
    "تحميلات الرسيفرات": "Téléchargements de récepteurs",
    "السوفتوير": "Logiciels",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Ces liens ouvrent les pages du fabricant en dehors du site. Il n'y a pas de pages pour d'autres appareils car aucun manuel officiel n'est disponible, et si votre récepteur n'est pas dans la liste, utilisez les étapes générales ci-dessus.",
    "مخطط الطبق والـ LNB والرسيفر": "Schéma de la parabole, du LNB et du récepteur",
    "مسار القوائم في الرسيفر": "Le chemin des menus sur le récepteur",
    "حاسبة الطبق": "Calculateur de parabole",
    "ترددات القنوات الفضائية": "Fréquences des chaînes satellite",
    "الكل": "Tout",
    "مشفّرة": "Cryptée",
    "انسخ التردد": "Copier la fréquence",
    "قناة مشفّرة": "Chaîne cryptée",
    "الجودة": "Qualité",
    "HD وأعلى": "HD et plus",
    "عادية": "Standard",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Fonctionne sans internet — la page est enregistrée sur votre appareil après la première visite, et vos données restent chez vous.",
    "أقمار": "Satellites",
    "قناة": "Chaîne",
    "قناة مفتوحة": "Chaîne en clair",
    "قناة HD حسب KingOfSat": "Chaîne HD selon KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Ces chiffres sont des décomptes de la base, pas la preuve que chaque chaîne fonctionne. Chaque fréquence porte la date de dernière modification de la source, et si elle ne fonctionne pas chez vous, vous pouvez la signaler.",
    "انظر آخر تغييرات الترددات": "Voir les derniers changements de fréquences",
    "ما الذي يميّز نطاق": "Ce qui distingue Nitaq",
    "قناة و": "chaînes et",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "fréquences sur 5 satellites, avec une recherche arabe qui comprend le nom quelle que soit son écriture ou ses fautes",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Une version anglaise complète sur les mêmes données pour ceux qui travaillent avec les satellites à l'étranger :",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Calculateur de pointage : l'azimut, l'angle d'élévation et l'inclinaison du LNB depuis chez vous :",
    "افتح الحاسبة": "Ouvrir le calculateur",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Fonctionne hors ligne après la première visite, avec des alertes quand la fréquence d'une chaîne change",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Ces chiffres sont calculés à partir des données à l'ouverture de la page (dernière mise à jour :",
    ")، وليست مكتوبة يدويًا": "), pas écrits à la main",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Cette page a été construite sur des données plus anciennes que la dernière mise à jour, et nous la rafraîchissons automatiquement.",
    "ثبّت الصفحة على الشاشة": "Installez la page sur votre écran",
    "جاهزة تشتغل أوفلاين": "Prête à fonctionner hors ligne",
    "نتيجة البحث": "Résultats de recherche",
    "القناة": "Chaîne",
    "الاستقطاب": "Polarisation",
    "التشفير": "Cryptage",
    "الأقمار": "Satellites",
    "لم تجد قناتك؟": "Vous ne trouvez pas votre chaîne ?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Tapez le nom de la chaîne ci-dessus et vous trouverez le satellite et la fréquence. Si elle n'y est pas du tout, elle n'est pas enregistrée dans le catalogue que nous mettons à jour, ce qui arrive avec les chaînes nouvelles ou locales.",
    "فهرس القنوات بالاسم العربي": "Index des chaînes par nom arabe",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Guide illustré pour ajouter une fréquence sur le récepteur",
    "تنبيهات تغيّر التردد على جهازك": "Alertes de changement de fréquence sur votre appareil",
    "بريدك الإلكتروني": "Votre e-mail",
    "أضفني للقائمة": "Ajoutez-moi à la liste",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Un seul e-mail, et nous écrivons seulement quand il y a quelque chose qui en vaut la peine. Vous pouvez demander à retirer votre e-mail à tout moment.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Du groupe Masar — un compte sur tous ses sites",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Tapez le nom de la chaîne… par exemple : MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Rechercher une chaîne",
    "القنوات": "Chaînes",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Les fréquences changent quand les chaînes modifient leur diffusion, et la date inscrite sur chaque changement est celle relevée à la source.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), relevées le 3 décembre 2026. Les fréquences changent quand les chaînes modifient leur diffusion, et la date inscrite sur chaque fréquence est la dernière modification relevée à la source, pas la date d'un test personnel.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Les fréquences changent quand les chaînes modifient leur diffusion, et la date inscrite sur chaque fréquence est la dernière modification relevée à la source, pas la date d'un test personnel.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". « Données du site mises à jour » indique quand les données de ce site ont été rafraîchies. La date à côté de chaque fréquence est la dernière modification relevée par la source, pas un test de réception. Les chiffres reflètent le contenu du catalogue et ne confirment pas que chaque chaîne diffuse actuellement.",
    "تابع تغيّر التردد": "Suivre les changements de fréquence",
    "كل الترددات المسجّلة للقناة": "Toutes les fréquences enregistrées pour cette chaîne",
    "الحالة": "État",
    "محدّث حديثًا": "Mis à jour récemment",
    "قنوات على نفس التردد": "Chaînes sur la même fréquence",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "La date de mise à jour est la dernière modification enregistrée à la source, pas une preuve que la chaîne émet en ce moment.",
    "التنبيهات": "Alertes",
    "ترددات": "Fréquences",
    "🔒 مشفّرة": "🔒 Cryptée",
    "نسخ": "Copier",
    "أبلغ أن التردد لا يعمل": "Signaler cette fréquence comme hors service",
    "رأسي V": "Vertical V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "À vérifier",
    "تاريخ غير مسجّل": "Date non enregistrée",
    "آخر تحديث: غير مسجّل": "Mise à jour : non enregistrée",
    "فلترة": "Filtres",
    "التصنيف": "Catégorie",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Aucune chaîne ne correspond à ce filtre. Essayez de retirer un filtre ou de changer le mot recherché.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Comment ajouter la fréquence sur votre décodeur",
    "أضف لقنواتي": "Ajouter à mes chaînes",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Les données de KingOfSat sont mises à jour chaque jour (dernière mise à jour :",
    ")، واللي اتغيّر بتلاقيه في": "), et les changements sont dans",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". La liste des chaînes et son total proviennent encore de l'instantané d'origine.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), dernière mise à jour de la source",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Les fréquences changent quand les chaînes modifient leur diffusion, et la date indiquée pour chaque fréquence est la dernière modification enregistrée à la source, pas la date d'un test personnel.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Ouvrez le menu Installation du décodeur et choisissez le satellite voulu (par exemple Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Appuyez sur Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Saisissez la fréquence en entier : le nombre (par ex. 11727), la polarisation (H horizontale ou V verticale) et le débit symbole (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "Le standard de diffusion dépend de la fréquence, pas du décodeur : si la fréquence indique DVB-S2 8PSK, choisissez DVB-S2 et 8PSK ; si elle indique DVB-S QPSK, choisissez DVB-S et QPSK. Un mauvais choix fait que la recherche ne trouve aucune chaîne sur cette fréquence.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Appuyez sur Scan ; à la fin, les chaînes de cette fréquence apparaîtront dans la liste des chaînes.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Vos chaînes enregistrées apparaissent ici pour vérification, sans alerte automatique.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", et la liste des chaînes et son total viennent de l'instantané d'origine.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), dernière mise à jour de la source",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", et la liste des chaînes et son total viennent de l'instantané d'origine. Les changements depuis sont dans"
  },
  es: {
    "الرئيسية": "Inicio",
    "آخر التغييرات": "Cambios",
    "الدليل": "Guía",
    "قنواتي": "Mis canales",
    "قنواتي وآخر التغييرات": "Mis canales y los últimos cambios",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Guarda canales en tu lista y consulta los últimos cambios de frecuencia registrados en la fuente. La lista es para revisar aquí, y no se envían avisos automáticos.",
    "قنواتك": "Tus canales",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "No hay canales guardados. Añade un canal desde su página y aparecerá aquí.",
    "افحص التغييرات الآن": "Comprobar cambios ahora",
    "مزامنة قنواتي": "Sincronizar mis canales",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Lo último registrado en los datos de la fuente, con el valor anterior, el nuevo y la fecha.",
    "إضافة إرسال": "Alta de emisión",
    "قديم:": "Antes:",
    "جديد:": "Ahora:",
    "تغيير إرسال": "Cambio de emisión",
    "يعرض هنا أحدث 20 تغييرات.": "Aquí se muestran los últimos 20 cambios.",
    "سجل التغييرات الكامل (1045)": "El registro completo de cambios (1045)",
    "المصدر:": "Fuente:",
    "كيف تضيف قناة؟": "¿Cómo añadir un canal?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Abre la página del canal y pulsa «Añadir a mis canales». El canal se guarda en tu lista para consultar su frecuencia aquí, y no se envían avisos automáticos desde ella.",
    "البيانات من كتالوج": "Datos del catálogo",
    "آخر تحديث للبيانات:": "Datos del sitio actualizados:",
    "كل الأقمار": "Todos los satélites",
    "دليل الرسيفر": "Guía del receptor",
    "حسابك في كل المواقع": "Tu cuenta en todos los sitios",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Todos los derechos reservados. Copiar este sitio, su diseño o sus datos, o republicarlo, no está permitido sin permiso escrito.",
    "آخر التغييرات على الترددات": "Últimos cambios de frecuencias",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "Las 200 frecuencias más recientes con canales, ordenadas por la última modificación registrada en la fuente, de la más nueva a la más antigua.",
    "آخر تحديث": "Última actualización",
    "القمر": "Satélite",
    "التردد": "Frecuencia",
    "معدل الترميز": "Tasa de símbolo",
    "النظام": "Norma",
    "قنوات": "Canales",
    "مفتوحة": "En abierto",
    "التفاصيل": "Detalles",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "La fecha es la de la última modificación registrada en la fuente, no la de una prueba personal, y no demuestra que la frecuencia funcione ahora.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Datos del sitio actualizados: 26 de diciembre de 2026 ·",
    "تنبيهات الترددات": "Avisos de frecuencia",
    "هذه الصفحة غير موجودة": "Esta página no existe",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Puede que el enlace haya cambiado o tenga una errata.",
    "الرجوع لـنطاق": "Volver a Nitaq",
    "الترددات": "Frecuencias",
    "حاسبة توجيه الطبق": "Calculadora de orientación de antena",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Escribe tu lugar (o elige una ciudad) y el satélite, y verás hacia dónde girar la antena, con qué ángulo y cómo girar el LNB. El cálculo se hace en el navegador y funciona sin conexión tras la primera visita.",
    "مدينة جاهزة (اختياري)": "Ciudad lista (opcional)",
    "خط العرض (شمال +)": "Latitud (norte +)",
    "خط الطول (شرق +)": "Longitud (este +)",
    "استخدم موقعي الحالي": "Usar mi ubicación actual",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "El cálculo es matemático sobre una Tierra esférica: puede diferir de la realidad uno o dos grados por el relieve y la altitud. El ángulo es desde el norte verdadero, y una brújula lee el norte magnético.",
    "الاتجاه (من الشمال)": "Dirección (desde el norte)",
    "زاوية الارتفاع": "Ángulo de elevación",
    "دوران الـLNB": "Inclinación del LNB",
    "المسافة للقمر": "Distancia al satélite",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "La dirección se mide desde el norte en sentido horario: 90° = este, 180° = sur, 270° = oeste.",
    "كيف تستخدم الأرقام": "Cómo usar los números",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Pon la antena en la dirección indicada (desde el norte, en sentido horario) y empieza con este ángulo de elevación.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Mueve la antena despacio en los dos ángulos hasta encontrar señal en el medidor o en la pantalla del receptor.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Gira el LNB el ángulo indicado: el positivo en sentido horario de pie detrás de la antena, el negativo al revés.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Elige una frecuencia en la página del satélite y afina la señal en ella, luego haz una búsqueda ciega en el satélite.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "La calculadora forma parte de Nitaq — frecuencias de canales por satélite. Los números se calculan con tus coordenadas en el navegador y no se sube ningún dato.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Guía ilustrada: cómo añadir una frecuencia en tu receptor",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Cinco pasos, sin necesidad de técnico, con una imagen que explica cada paso.",
    "سلك الكابل": "El cable",
    "الرسيفر": "Receptor",
    "الطبق": "Antena",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "La antena apunta al satélite, el LNB está en el foco de la antena y el cable va al receptor.",
    "الخطوات": "Pasos",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Elige el satélite en la lista de satélites del receptor. Si no está, añádelo primero con su posición orbital (por ejemplo: Nilesat 7°O).",
    "ادخل على": "Entra en",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Escribe la frecuencia y la tasa de símbolo tal como están en la ficha del sitio, y elige la polarización H o V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "El tipo de emisión cambia de una frecuencia a otra y lo determina la propia frecuencia: si dice",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "elige DVB-S2 y 8PSK; si dice",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "elige DVB-S y QPSK. Una elección equivocada hace que la búsqueda no encuentre canales.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Pulsa buscar y, al terminar, encontrarás los canales de esa frecuencia en la lista de canales.",
    "القائمة الرئيسية": "Menú principal",
    "التركيب": "Instalación",
    "الإعدادات": "Ajustes",
    "اختيار القمر": "Elegir satélite",
    "إضافة تردد": "Añadir frecuencia",
    "بحث": "Buscar",
    "التردد الجديد": "La nueva frecuencia",
    "الاستقطاب H/V": "Polarización H/V",
    "حفظ ثم بحث": "Guardar y buscar",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "El mismo camino en la mayoría de receptores: Instalación ← Elegir satélite ← Añadir frecuencia ← Buscar. Los nombres pueden variar algo de un aparato a otro.",
    "إذا لم توجد إشارة إطلاقًا": "Si no hay señal alguna",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Comprueba que el satélite elegido en el receptor es el mismo al que apunta la antena.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Si todas las frecuencias de un satélite están caídas, el problema es la antena, el cable o el LNB, no la frecuencia.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Si solo falla una frecuencia, prueba otra del mismo satélite y luego informa de esa frecuencia desde su página.",
    "أسئلة شائعة": "Preguntas frecuentes",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "¿Por qué el canal dice «sin señal» si la frecuencia está bien escrita?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Normalmente la frecuencia cambió, el canal se mudó a otra frecuencia o tu antena necesita un ajuste más fino. Prueba otra frecuencia del mismo satélite, y si todas están caídas hay un problema de antena, cable o LNB.",
    "ما الفرق بين DVB-S وDVB-S2؟": "¿Cuál es la diferencia entre DVB-S y DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Ambas son normas de emisión digital, pero DVB-S2 es más nueva y lleva canales HD y de más calidad. Si la frecuencia dice DVB-S2 elige 8PSK, y si dice DVB-S elige QPSK.",
    "ما معنى H وV؟": "¿Qué significan H y V?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H significa polarización horizontal y V vertical. Con la polarización equivocada los canales no aparecen, aunque la frecuencia y la tasa de símbolo sean correctas.",
    "ما معدل الترميز (Symbol Rate)؟": "¿Qué es la tasa de símbolo?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Un número que describe el ritmo de datos en la frecuencia, y la mayoría de las frecuencias de satélites árabes son 27500. Hay que escribirlo exactamente tal cual.",
    "ما معنى علامة القفل على القناة؟": "¿Qué significa el candado en un canal?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Significa que el canal está cifrado y se abre con una suscripción del paquete (como beIN u OSN). La frecuencia es correcta, pero la emisión necesita tarjeta o suscripción.",
    "كم مرة تتغيّر الترددات؟": "¿Cada cuánto cambian las frecuencias?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "No hay un calendario fijo. Los canales cambian de frecuencia al renovar contratos o al mover la emisión. Esta página se actualiza desde la base de datos de KingOfSat, y la fecha de la última actualización está arriba.",
    "دليل حسب نوع الرسيفر": "Guía por marca de receptor",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Los nombres de los menús cambian de un aparato a otro, así que lo más fiable es volver a la página del fabricante de tu aparato. Estas son páginas oficiales de las marcas que tienen manual o descarga disponible.",
    "مركز التحميل والأدلة": "Centro de descargas y manuales",
    "الدعم والأدلة": "Soporte y manuales",
    "الأسئلة الشائعة والأدلة": "Preguntas frecuentes y manuales",
    "السوفتوير والأدلة": "Software y manuales",
    "الدعم والتحميل": "Soporte y descargas",
    "الأدلة الرسمية": "Manuales oficiales",
    "تحميلات الرسيفرات": "Descargas de receptores",
    "السوفتوير": "Software",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Estos enlaces abren las páginas del fabricante fuera del sitio. No hay páginas para otros aparatos porque no hay manual oficial disponible, y si tu receptor no está en la lista usa los pasos generales de arriba.",
    "مخطط الطبق والـ LNB والرسيفر": "Esquema de la antena, el LNB y el receptor",
    "مسار القوائم في الرسيفر": "El camino de los menús en el receptor",
    "حاسبة الطبق": "Calculadora de antena",
    "ترددات القنوات الفضائية": "Frecuencias de canales por satélite",
    "الكل": "Todos",
    "مشفّرة": "Cifrado",
    "انسخ التردد": "Copiar frecuencia",
    "قناة مشفّرة": "Canal cifrado",
    "الجودة": "Calidad",
    "HD وأعلى": "HD y superior",
    "عادية": "Estándar",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Funciona sin internet — la página se guarda en tu aparato tras la primera visita, y tus datos se quedan contigo.",
    "أقمار": "Satélites",
    "قناة": "Canal",
    "قناة مفتوحة": "Canal en abierto",
    "قناة HD حسب KingOfSat": "Canal HD según KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Estos números son recuentos de la base de datos, no prueba de que cada canal funcione. Cada frecuencia lleva la fecha de última modificación de la fuente, y si no te funciona puedes informar de ella.",
    "انظر آخر تغييرات الترددات": "Ver los últimos cambios de frecuencias",
    "ما الذي يميّز نطاق": "Qué distingue a Nitaq",
    "قناة و": "canales y",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "frecuencias en 5 satélites, con una búsqueda árabe que entiende el nombre se escriba como se escriba o con errores",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Una versión inglesa completa con los mismos datos para quien trabaja con satélites fuera:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Calculadora de orientación: la dirección, el ángulo de elevación y la inclinación del LNB desde tu lugar:",
    "افتح الحاسبة": "Abrir la calculadora",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Funciona sin conexión tras la primera visita, con avisos cuando cambia la frecuencia de un canal",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Estos números se calculan con los propios datos al abrir la página (última actualización:",
    ")، وليست مكتوبة يدويًا": "), no están escritos a mano",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Esta página se construyó con datos anteriores a la última actualización, y la estamos refrescando automáticamente.",
    "ثبّت الصفحة على الشاشة": "Instala la página en tu pantalla",
    "جاهزة تشتغل أوفلاين": "Lista para funcionar sin conexión",
    "نتيجة البحث": "Resultados de búsqueda",
    "القناة": "Canal",
    "الاستقطاب": "Polarización",
    "التشفير": "Cifrado",
    "الأقمار": "Satélites",
    "لم تجد قناتك؟": "¿No encuentras tu canal?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Escribe el nombre del canal arriba y encontrarás el satélite y la frecuencia. Si no aparece, no está registrado en el catálogo del que actualizamos, algo que pasa con canales nuevos o locales.",
    "فهرس القنوات بالاسم العربي": "Índice de canales por nombre árabe",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Guía ilustrada para añadir una frecuencia en el receptor",
    "تنبيهات تغيّر التردد على جهازك": "Avisos de cambio de frecuencia en tu aparato",
    "بريدك الإلكتروني": "Tu correo",
    "أضفني للقائمة": "Añádeme a la lista",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Un solo correo, y escribimos solo cuando hay algo que lo merece. Puedes pedir que quitemos tu correo en cualquier momento.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Del grupo Masar — una cuenta en todos sus sitios",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Escribe el nombre del canal… por ejemplo: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Buscar un canal",
    "القنوات": "Canales",
    "(en.kingofsat.tv). التردات بتتغيّر لما القنوات تعدّل بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Las frecuencias cambian cuando los canales modifican su emisión, y la fecha escrita en cada cambio es la registrada en la fuente.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), tomadas el 3 de diciembre de 2026. Las frecuencias cambian cuando los canales modifican su emisión, y la fecha escrita en cada frecuencia es la última modificación registrada en la fuente, no la fecha de una prueba personal.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Las frecuencias cambian cuando los canales modifican su emisión, y la fecha escrita en cada frecuencia es la última modificación registrada en la fuente, no la fecha de una prueba personal.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Datos del sitio actualizados» indica cuándo se refrescaron los datos de este sitio. La fecha junto a cada frecuencia es la última modificación registrada por la fuente, no una prueba de recepción. Las cifras reflejan el contenido del catálogo y no confirman que cada canal esté emitiendo ahora.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Las frecuencias cambian cuando los canales modifican su emisión, y la fecha escrita en cada cambio es la registrada en la fuente.",
    "تابع تغيّر التردد": "Seguir los cambios de frecuencia",
    "كل الترددات المسجّلة للقناة": "Todas las frecuencias registradas para este canal",
    "الحالة": "Estado",
    "محدّث حديثًا": "Actualizado recientemente",
    "قنوات على نفس التردد": "Canales en la misma frecuencia",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "La fecha de actualización es el último cambio registrado en la fuente, no una prueba de que el canal emita ahora.",
    "التنبيهات": "Alertas",
    "ترددات": "Frecuencias",
    "🔒 مشفّرة": "🔒 Codificada",
    "نسخ": "Copiar",
    "أبلغ أن التردد لا يعمل": "Informar de que esta frecuencia no funciona",
    "رأسي V": "Vertical V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "Necesita revisión",
    "تاريخ غير مسجّل": "Fecha no registrada",
    "آخر تحديث: غير مسجّل": "Actualizado: no registrado",
    "فلترة": "Filtros",
    "التصنيف": "Categoría",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Ningún canal coincide con este filtro. Prueba a quitar un filtro o cambiar la búsqueda.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Cómo añadir la frecuencia en tu receptor",
    "أضف لقنواتي": "Añadir a mis canales",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Los datos de KingOfSat se actualizan a diario (última actualización:",
    ")، واللي اتغيّر بتلاقيه في": "), y lo que cambió está en",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". La lista de canales y su total siguen siendo de la captura original.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), última actualización de la fuente",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Las frecuencias cambian cuando los canales ajustan su emisión, y la fecha de cada frecuencia es el último cambio registrado en la fuente, no la fecha de una prueba personal.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Abre el menú Installation del receptor y elige el satélite que quieras (por ejemplo Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Pulsa Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Escribe la frecuencia completa: el número (por ejemplo 11727), la polarización (H horizontal o V vertical) y la tasa de símbolos (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "El estándar de emisión lo marca la frecuencia, no el receptor: si la frecuencia dice DVB-S2 8PSK elige DVB-S2 y 8PSK, y si dice DVB-S QPSK elige DVB-S y QPSK. Una elección equivocada hace que la búsqueda no encuentre canales en esa frecuencia.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Pulsa Scan y, al terminar, encontrarás los canales de esta frecuencia en la lista de canales.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Tus canales guardados aparecen aquí para revisarlos, sin avisos automáticos.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", y la lista de canales y su total vienen de la captura original.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), última actualización de la fuente",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", y la lista de canales y su total vienen de la captura original. Los cambios posteriores están en"
  },
  de: {
    "الرئيسية": "Startseite",
    "آخر التغييرات": "Änderungen",
    "الدليل": "Anleitung",
    "قنواتي": "Meine Sender",
    "قنواتي وآخر التغييرات": "Meine Sender und die letzten Änderungen",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Speichere Sender in deiner Liste und sieh die letzten Frequenzänderungen, die an der Quelle erfasst wurden. Die Liste ist nur zum Nachsehen hier, und es werden keine automatischen Mitteilungen gesendet.",
    "قنواتك": "Deine Sender",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Keine gespeicherten Sender. Füge einen Sender auf seiner Seite hinzu, dann erscheint er hier.",
    "افحص التغييرات الآن": "Jetzt nach Änderungen suchen",
    "مزامنة قنواتي": "Meine Sender abgleichen",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Das zuletzt in den Quelldaten Erfasste, mit altem Wert, neuem Wert und Datum.",
    "إضافة إرسال": "Feed hinzugefügt",
    "قديم:": "Alt:",
    "جديد:": "Neu:",
    "تغيير إرسال": "Feed geändert",
    "يعرض هنا أحدث 20 تغييرات.": "Hier werden die letzten 20 Änderungen gezeigt.",
    "سجل التغييرات الكامل (1045)": "Das vollständige Änderungsprotokoll (1045)",
    "المصدر:": "Quelle:",
    "كيف تضيف قناة؟": "Wie fügt man einen Sender hinzu?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Öffne die Senderseite und tippe auf «Zu meinen Sendern hinzufügen». Der Sender wird in deiner Liste gespeichert, damit du hier seine Frequenz prüfen kannst, und es werden keine automatischen Mitteilungen gesendet.",
    "البيانات من كتالوج": "Daten aus dem Katalog",
    "آخر تحديث للبيانات:": "Seitendaten aktualisiert:",
    "كل الأقمار": "Alle Satelliten",
    "دليل الرسيفر": "Receiver-Anleitung",
    "حسابك في كل المواقع": "Dein Konto auf allen Seiten",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Alle Rechte vorbehalten. Das Kopieren dieser Seite, ihres Designs oder ihrer Daten oder das erneute Veröffentlichen ist ohne schriftliche Erlaubnis nicht gestattet.",
    "آخر التغييرات على الترددات": "Letzte Frequenzänderungen",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "Die 200 neuesten Frequenzen mit Sendern, sortiert nach der an der Quelle erfassten letzten Änderung, die neueste zuerst.",
    "آخر تحديث": "Zuletzt aktualisiert",
    "القمر": "Satellit",
    "التردد": "Frequenz",
    "معدل الترميز": "Symbolrate",
    "النظام": "System",
    "قنوات": "Sender",
    "مفتوحة": "Free-TV",
    "التفاصيل": "Details",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "Das Datum ist die an der Quelle erfasste letzte Änderung, nicht das Datum eines eigenen Tests, und kein Beweis, dass die Frequenz gerade funktioniert.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Seitendaten aktualisiert: 26. Dezember 2026 ·",
    "تنبيهات الترددات": "Frequenz-Meldungen",
    "هذه الصفحة غير موجودة": "Diese Seite gibt es nicht",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Der Link hat sich vielleicht geändert oder enthält einen Tippfehler.",
    "الرجوع لـنطاق": "Zurück zu Nitaq",
    "الترددات": "Frequenzen",
    "حاسبة توجيه الطبق": "Schüssel-Ausrichtungsrechner",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Gib deinen Ort ein (oder wähle eine Stadt) und den Satelliten, und sieh, in welche Richtung du die Schüssel drehst, in welchem Winkel und wie du den LNB drehst. Die Berechnung läuft im Browser und funktioniert nach dem ersten Besuch offline.",
    "مدينة جاهزة (اختياري)": "Fertige Stadt (optional)",
    "خط العرض (شمال +)": "Breitengrad (Nord +)",
    "خط الطول (شرق +)": "Längengrad (Ost +)",
    "استخدم موقعي الحالي": "Meinen aktuellen Standort verwenden",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "Die Berechnung ist mathematisch auf einer kugelförmigen Erde: Gelände und Höhe können ein bis zwei Grad Abweichung verursachen. Der Winkel geht vom geografischen Norden aus, ein Magnetkompass zeigt den magnetischen Norden.",
    "الاتجاه (من الشمال)": "Richtung (ab Nord)",
    "زاوية الارتفاع": "Höhenwinkel",
    "دوران الـLNB": "LNB-Drehung",
    "المسافة للقمر": "Entfernung zum Satelliten",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "Die Richtung wird ab Nord im Uhrzeigersinn gemessen: 90° = Ost, 180° = Süd, 270° = West.",
    "كيف تستخدم الأرقام": "So nutzt du die Zahlen",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Stelle die Schüssel auf die angezeigte Richtung (ab Nord, im Uhrzeigersinn) und beginne mit diesem Höhenwinkel.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Bewege die Schüssel langsam um beide Winkel, bis du ein Signal am Messgerät oder am Receiver siehst.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Drehe den LNB um den angezeigten Winkel: positiv im Uhrzeigersinn, wenn du hinter der Schüssel stehst, negativ andersherum.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Wähle eine Frequenz auf der Satellitenseite und justiere das Signal darauf, dann starte einen Blindscan auf dem Satelliten.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "Der Rechner gehört zu Nitaq — Satellitenfrequenzen für Sender. Die Zahlen werden aus deinen Koordinaten im Browser berechnet, und es werden keine Daten hochgeladen.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Bebilderte Anleitung: So fügst du eine Frequenz auf deinem Receiver hinzu",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Fünf Schritte, ohne Techniker, mit einem Bild zu jedem Schritt.",
    "سلك الكابل": "Das Kabel",
    "الرسيفر": "Receiver",
    "الطبق": "Schüssel",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "Die Schüssel zeigt zum Satelliten, der LNB sitzt im Brennpunkt der Schüssel, und das Kabel führt zum Receiver.",
    "الخطوات": "Schritte",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Wähle den Satelliten aus der Satellitenliste im Receiver. Fehlt er in der Liste, füge ihn zuerst mit seiner Orbitalposition hinzu (zum Beispiel: Nilesat 7°W).",
    "ادخل على": "Öffne",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Gib Frequenz und Symbolrate genau wie auf der Karte der Seite ein und wähle die Polarisation H oder V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "Der Übertragungstyp unterscheidet sich je Frequenz und ergibt sich aus der Frequenz selbst: steht dort",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "wähle DVB-S2 und 8PSK; steht dort",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "wähle DVB-S und QPSK. Die falsche Wahl führt dazu, dass der Scan keine Sender findet.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Tippe auf Suchen, und nach dem Ende findest du die Sender dieser Frequenz in der Senderliste.",
    "القائمة الرئيسية": "Hauptmenü",
    "التركيب": "Installation",
    "الإعدادات": "Einstellungen",
    "اختيار القمر": "Satellit wählen",
    "إضافة تردد": "Frequenz hinzufügen",
    "بحث": "Suchen",
    "التردد الجديد": "Die neue Frequenz",
    "الاستقطاب H/V": "Polarisation H/V",
    "حفظ ثم بحث": "Speichern, dann suchen",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "Derselbe Weg auf den meisten Receivern: Installation ← Satellit wählen ← Frequenz hinzufügen ← Suchen. Die Namen können je Gerät etwas abweichen.",
    "إذا لم توجد إشارة إطلاقًا": "Wenn gar kein Signal da ist",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Prüfe, dass der im Receiver gewählte Satellit derselbe ist, auf den die Schüssel zeigt.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Wenn alle Frequenzen eines Satelliten ausfallen, liegt das Problem an Schüssel, Kabel oder LNB, nicht an der Frequenz.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Fällt nur eine Frequenz aus, probiere eine andere Frequenz desselben Satelliten und melde dann diese Frequenz auf ihrer Seite.",
    "أسئلة شائعة": "Häufige Fragen",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Warum meldet der Sender «kein Signal», obwohl die Frequenz richtig ist?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Meist hat sich die Frequenz geändert, der Sender ist auf eine andere Frequenz umgezogen, oder deine Schüssel braucht eine feinere Ausrichtung. Probiere eine andere Frequenz desselben Satelliten, und wenn alle ausfallen, liegt ein Problem mit Schüssel, Kabel oder LNB vor.",
    "ما الفرق بين DVB-S وDVB-S2؟": "Was ist der Unterschied zwischen DVB-S und DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Beides sind digitale Übertragungsstandards, aber DVB-S2 ist neuer und trägt HD- und höherwertige Sender. Steht bei der Frequenz DVB-S2, wähle 8PSK; steht DVB-S, wähle QPSK.",
    "ما معنى H وV؟": "Was bedeuten H und V?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H bedeutet horizontale Polarisation und V vertikale. Mit falscher Polarisation erscheinen die Sender nicht, auch wenn Frequenz und Symbolrate stimmen.",
    "ما معدل الترميز (Symbol Rate)؟": "Was ist die Symbolrate?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Eine Zahl, die die Datenrate auf der Frequenz beschreibt; die meisten Frequenzen arabischer Satelliten sind 27500. Sie muss genau so eingegeben werden.",
    "ما معنى علامة القفل على القناة؟": "Was bedeutet das Schloss bei einem Sender?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Das bedeutet, der Sender ist verschlüsselt und öffnet sich mit einem Abo des Pakets (etwa beIN oder OSN). Die Frequenz selbst stimmt, aber die Übertragung braucht eine Karte oder ein Abo.",
    "كم مرة تتغيّر الترددات؟": "Wie oft ändern sich Frequenzen?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Es gibt keinen festen Zeitplan. Sender wechseln die Frequenz bei Vertragsverlängerungen oder Umzügen der Übertragung. Diese Seite wird aus der KingOfSat-Datenbank aktualisiert, und das Datum der letzten Aktualisierung steht oben.",
    "دليل حسب نوع الرسيفر": "Anleitung nach Receiver-Marke",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Menünamen unterscheiden sich je Gerät, daher ist die Herstellerseite deines Geräts am genauesten. Hier sind offizielle Seiten der Marken, die eine Anleitung oder einen Download anbieten.",
    "مركز التحميل والأدلة": "Download- und Anleitungscenter",
    "الدعم والأدلة": "Support und Anleitungen",
    "الأسئلة الشائعة والأدلة": "FAQ und Anleitungen",
    "السوفتوير والأدلة": "Software und Anleitungen",
    "الدعم والتحميل": "Support und Downloads",
    "الأدلة الرسمية": "Offizielle Anleitungen",
    "تحميلات الرسيفرات": "Receiver-Downloads",
    "السوفتوير": "Software",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Diese Links öffnen die Herstellerseiten außerhalb dieser Seite. Für andere Geräte gibt es keine Seiten, weil keine offizielle Anleitung verfügbar ist; steht dein Receiver nicht in der Liste, nutze die allgemeinen Schritte oben.",
    "مخطط الطبق والـ LNB والرسيفر": "Schema von Schüssel, LNB und Receiver",
    "مسار القوائم في الرسيفر": "Der Menüweg im Receiver",
    "حاسبة الطبق": "Schüsselrechner",
    "ترددات القنوات الفضائية": "Satellitenfrequenzen für Sender",
    "الكل": "Alle",
    "مشفّرة": "Verschlüsselt",
    "انسخ التردد": "Frequenz kopieren",
    "قناة مشفّرة": "Verschlüsselter Sender",
    "الجودة": "Qualität",
    "HD وأعلى": "HD und höher",
    "عادية": "Standard",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Funktioniert ohne Internet — die Seite wird nach dem ersten Besuch auf deinem Gerät gespeichert, und deine Daten bleiben bei dir.",
    "أقمار": "Satelliten",
    "قناة": "Sender",
    "قناة مفتوحة": "Free-TV-Sender",
    "قناة HD حسب KingOfSat": "HD-Sender laut KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Diese Zahlen sind Zählungen in der Datenbank, kein Beweis, dass jeder Sender läuft. Jede Frequenz trägt das Datum der letzten Änderung aus der Quelle, und wenn sie bei dir nicht läuft, kannst du sie melden.",
    "انظر آخر تغييرات الترددات": "Die letzten Frequenzänderungen ansehen",
    "ما الذي يميّز نطاق": "Was Nitaq anders macht",
    "قناة و": "Sender und",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "Frequenzen auf 5 Satelliten, mit arabischer Suche, die den Namen versteht, egal wie er geschrieben oder falsch geschrieben wird",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Eine vollständige englische Version auf denselben Daten für alle, die im Ausland mit Satelliten arbeiten:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Schüssel-Ausrichtungsrechner: Richtung, Höhenwinkel und LNB-Drehung von deinem Ort:",
    "افتح الحاسبة": "Rechner öffnen",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Funktioniert nach dem ersten Besuch offline, mit Meldungen, wenn sich die Frequenz eines Senders ändert",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Diese Zahlen werden beim Öffnen der Seite aus den Daten selbst berechnet (letzte Aktualisierung:",
    ")، وليست مكتوبة يدويًا": "), nicht von Hand geschrieben",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Diese Seite wurde aus älteren Daten als der letzten Aktualisierung gebaut, und wir erneuern sie automatisch für dich.",
    "ثبّت الصفحة على الشاشة": "Installiere die Seite auf deinem Bildschirm",
    "جاهزة تشتغل أوفلاين": "Bereit für offline",
    "نتيجة البحث": "Suchergebnisse",
    "القناة": "Sender",
    "الاستقطاب": "Polarisation",
    "التشفير": "Verschlüsselung",
    "الأقمار": "Satelliten",
    "لم تجد قناتك؟": "Findest du deinen Sender nicht?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Tippe oben den Sendernamen ein, dann findest du Satellit und Frequenz. Fehlt er ganz, ist er nicht im Katalog, aus dem wir aktualisieren, was bei neuen oder lokalen Sendern vorkommt.",
    "فهرس القنوات بالاسم العربي": "Senderindex nach arabischem Namen",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Bebilderte Anleitung zum Hinzufügen einer Frequenz auf deinem Receiver",
    "تنبيهات تغيّر التردد على جهازك": "Meldungen bei Frequenzänderungen auf deinem Gerät",
    "بريدك الإلكتروني": "Deine E-Mail",
    "أضفني للقائمة": "Mich in die Liste eintragen",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Nur eine E-Mail, und wir schreiben nur, wenn es etwas Lohnendes gibt. Du kannst deine E-Mail jederzeit entfernen lassen.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Aus der Masar-Gruppe — ein Konto auf allen ihren Seiten",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Sendernamen eingeben… zum Beispiel: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Einen Sender suchen",
    "القنوات": "Sender",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Frequenzen ändern sich, wenn Sender ihre Ausstrahlung ändern, und das Datum an jeder Änderung ist das an der Quelle erfasste Datum.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), erfasst am 3. Dezember 2026. Frequenzen ändern sich, wenn Sender ihre Ausstrahlung ändern, und das Datum an jeder Frequenz ist die an der Quelle erfasste letzte Änderung, nicht das Datum eines eigenen Tests.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Frequenzen ändern sich, wenn Sender ihre Ausstrahlung ändern, und das Datum an jeder Frequenz ist die an der Quelle erfasste letzte Änderung, nicht das Datum eines eigenen Tests.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Seitendaten aktualisiert» zeigt, wann die Daten dieser Seite erneuert wurden. Das Datum neben jeder Frequenz ist die von der Quelle erfasste letzte Änderung, kein Empfangstest. Die Zahlen spiegeln den Inhalt des Katalogs und bestätigen nicht, dass jeder Sender gerade sendet.",
    "تابع تغيّر التردد": "Frequenzänderungen folgen",
    "كل الترددات المسجّلة للقناة": "Alle erfassten Frequenzen für diesen Sender",
    "الحالة": "Status",
    "محدّث حديثًا": "Kürzlich aktualisiert",
    "قنوات على نفس التردد": "Sender auf derselben Frequenz",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "Das Aktualisierungsdatum ist die zuletzt an der Quelle erfasste Änderung, kein Beweis, dass der Sender gerade sendet.",
    "التنبيهات": "Hinweise",
    "ترددات": "Frequenzen",
    "🔒 مشفّرة": "🔒 Verschlüsselt",
    "نسخ": "Kopieren",
    "أبلغ أن التردد لا يعمل": "Melden, dass diese Frequenz nicht funktioniert",
    "رأسي V": "Vertikal V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "Prüfung nötig",
    "تاريخ غير مسجّل": "Datum nicht erfasst",
    "آخر تحديث: غير مسجّل": "Aktualisiert: nicht erfasst",
    "فلترة": "Filter",
    "التصنيف": "Kategorie",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Kein Sender passt zu diesem Filter. Entferne einen Filter oder ändere den Suchbegriff.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "So trägst du die Frequenz im Receiver ein",
    "أضف لقنواتي": "Zu meinen Sendern",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Die Frequenzdaten von KingOfSat werden täglich aktualisiert (letzte Aktualisierung:",
    ")، واللي اتغيّر بتلاقيه في": "), und Änderungen findest du in",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". Die Senderliste und ihre Anzahl stammen noch aus der ursprünglichen Momentaufnahme.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), letzte Quellaktualisierung",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Frequenzen ändern sich, wenn Sender ihre Ausstrahlung anpassen, und das Datum an jeder Frequenz ist die zuletzt an der Quelle erfasste Änderung, nicht das Datum eines eigenen Tests.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Öffne im Receiver das Menü Installation und wähle den gewünschten Satelliten (zum Beispiel Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Drücke Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Gib die Frequenz vollständig ein: die Zahl (z. B. 11727), die Polarisation (H horizontal oder V vertikal) und die Symbolrate (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "Der Übertragungsstandard ergibt sich aus der Frequenz, nicht aus dem Receiver: Steht bei der Frequenz DVB-S2 8PSK, wähle DVB-S2 und 8PSK; steht dort DVB-S QPSK, wähle DVB-S und QPSK. Eine falsche Wahl führt dazu, dass der Suchlauf auf dieser Frequenz keine Sender findet.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Drücke Scan; danach findest du die Sender dieser Frequenz in der Senderliste.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Deine gespeicherten Sender erscheinen hier zur Kontrolle, ohne automatische Hinweise.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", und Senderliste und Anzahl stammen aus der ursprünglichen Momentaufnahme.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), letzte Quellaktualisierung",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", und Senderliste und Anzahl stammen aus der ursprünglichen Momentaufnahme. Änderungen seither stehen in"
  },
  pt: {
    "الرئيسية": "Início",
    "آخر التغييرات": "Alterações",
    "الدليل": "Guia",
    "قنواتي": "Os meus canais",
    "قنواتي وآخر التغييرات": "Os meus canais e as últimas alterações",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Guarde canais na sua lista e veja as últimas alterações de frequência registadas na fonte. A lista serve para consulta aqui, e não são enviadas notificações automáticas.",
    "قنواتك": "Os seus canais",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Nenhum canal guardado. Adicione um canal a partir da página dele e ele aparece aqui.",
    "افحص التغييرات الآن": "Verificar alterações agora",
    "مزامنة قنواتي": "Sincronizar os meus canais",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "O último registo nos dados da fonte, com o valor antigo, o novo e a data.",
    "إضافة إرسال": "Feeds adicionados",
    "قديم:": "Antes:",
    "جديد:": "Agora:",
    "تغيير إرسال": "Alteração de feed",
    "يعرض هنا أحدث 20 تغييرات.": "As últimas 20 alterações aparecem aqui.",
    "سجل التغييرات الكامل (1045)": "O registo completo de alterações (1045)",
    "المصدر:": "Fonte:",
    "كيف تضيف قناة؟": "Como adicionar um canal?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Abra a página do canal e toque em «Adicionar aos meus canais». O canal fica guardado na sua lista para consultar a frequência aqui, e não são enviadas notificações automáticas a partir dele.",
    "البيانات من كتالوج": "Dados do catálogo",
    "آخر تحديث للبيانات:": "Dados do site atualizados:",
    "كل الأقمار": "Todos os satélites",
    "دليل الرسيفر": "Guia do recetor",
    "حسابك في كل المواقع": "A sua conta em todos os sites",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Todos os direitos reservados. Copiar este site, o seu design ou os seus dados, ou republicá-lo, não é permitido sem autorização escrita.",
    "آخر التغييرات على الترددات": "Últimas alterações de frequências",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "As 200 frequências mais recentes com canais, ordenadas pela última modificação registada na fonte, da mais recente para a mais antiga.",
    "آخر تحديث": "Última atualização",
    "القمر": "Satélite",
    "التردد": "Frequência",
    "معدل الترميز": "Taxa de símbolo",
    "النظام": "Norma",
    "قنوات": "Canais",
    "مفتوحة": "Em aberto",
    "التفاصيل": "Detalhes",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "A data é a da última modificação registada na fonte, não a data de um teste pessoal, e não prova que a frequência funcione agora.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Dados do site atualizados: 26 de dezembro de 2026 ·",
    "تنبيهات الترددات": "Alertas de frequência",
    "هذه الصفحة غير موجودة": "Esta página não existe",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "O link pode ter mudado ou ter um erro de escrita.",
    "الرجوع لـنطاق": "Voltar ao Nitaq",
    "الترددات": "Frequências",
    "حاسبة توجيه الطبق": "Calculadora de apontamento da antena",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Escreva o seu local (ou escolha uma cidade) e o satélite, e veja para que lado virar a antena, com que ângulo e como rodar o LNB. O cálculo corre no navegador e funciona sem internet após a primeira visita.",
    "مدينة جاهزة (اختياري)": "Cidade pronta (opcional)",
    "خط العرض (شمال +)": "Latitude (norte +)",
    "خط الطول (شرق +)": "Longitude (este +)",
    "استخدم موقعي الحالي": "Usar a minha localização atual",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "O cálculo é matemático numa Terra esférica: pode diferir da realidade um ou dois graus por causa do relevo e da altitude. O ângulo é a partir do norte verdadeiro, e uma bússola lê o norte magnético.",
    "الاتجاه (من الشمال)": "Direção (a partir do norte)",
    "زاوية الارتفاع": "Ângulo de elevação",
    "دوران الـLNB": "Inclinação do LNB",
    "المسافة للقمر": "Distância ao satélite",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "A direção mede-se a partir do norte no sentido horário: 90° = este, 180° = sul, 270° = oeste.",
    "كيف تستخدم الأرقام": "Como usar os números",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Coloque a antena na direção indicada (a partir do norte, no sentido horário) e comece com este ângulo de elevação.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Mova a antena devagar nos dois ângulos até encontrar sinal no medidor ou no ecrã do recetor.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Rode o LNB pelo ângulo indicado: positivo no sentido horário quando está atrás da antena, negativo ao contrário.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Escolha uma frequência na página do satélite e afine o sinal nela, depois faça uma busca cega no satélite.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "A calculadora faz parte do Nitaq — frequências de canais por satélite. Os números são calculados a partir das suas coordenadas no navegador, e nenhum dado é enviado.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Guia ilustrado: como adicionar uma frequência no seu recetor",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Cinco passos, sem precisar de técnico, com uma imagem a explicar cada passo.",
    "سلك الكابل": "O cabo",
    "الرسيفر": "Recetor",
    "الطبق": "Antena",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "A antena aponta ao satélite, o LNB fica no foco da antena e o cabo vai até ao recetor.",
    "الخطوات": "Passos",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Escolha o satélite na lista de satélites do recetor. Se não estiver na lista, adicione-o primeiro com a posição orbital (por exemplo: Nilesat 7°O).",
    "ادخل على": "Abra",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Introduza a frequência e a taxa de símbolo exatamente como estão na ficha do site, e escolha a polarização H ou V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "O tipo de emissão varia de frequência para frequência e é definido pela própria frequência: se disser",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "escolha DVB-S2 e 8PSK; se disser",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "escolha DVB-S e QPSK. A escolha errada faz a busca não encontrar canais.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Toque em buscar e, quando terminar, encontra os canais dessa frequência na lista de canais.",
    "القائمة الرئيسية": "Menu principal",
    "التركيب": "Instalação",
    "الإعدادات": "Definições",
    "اختيار القمر": "Escolher satélite",
    "إضافة تردد": "Adicionar frequência",
    "بحث": "Buscar",
    "التردد الجديد": "A nova frequência",
    "الاستقطاب H/V": "Polarização H/V",
    "حفظ ثم بحث": "Guardar e buscar",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "O mesmo caminho na maioria dos recetores: Instalação ← Escolher satélite ← Adicionar frequência ← Buscar. Os nomes podem variar um pouco de aparelho para aparelho.",
    "إذا لم توجد إشارة إطلاقًا": "Se não houver sinal nenhum",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Confirme que o satélite escolhido no recetor é o mesmo para onde a antena aponta.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Se todas as frequências de um satélite estão em baixo, o problema é a antena, o cabo ou o LNB, não a frequência.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Se só uma frequência está em baixo, tente outra frequência do mesmo satélite e depois comunique essa frequência na página dela.",
    "أسئلة شائعة": "Perguntas frequentes",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Porque é que o canal diz «sem sinal» se a frequência está bem escrita?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Normalmente a frequência mudou, o canal passou para outra frequência, ou a sua antena precisa de um ajuste mais fino. Tente outra frequência do mesmo satélite, e se todas estiverem em baixo há um problema de antena, cabo ou LNB.",
    "ما الفرق بين DVB-S وDVB-S2؟": "Qual é a diferença entre DVB-S e DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Ambos são normas de emissão digital, mas o DVB-S2 é mais recente e leva canais HD e de maior qualidade. Se a frequência disser DVB-S2 escolha 8PSK, e se disser DVB-S escolha QPSK.",
    "ما معنى H وV؟": "O que significam H e V?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H significa polarização horizontal e V vertical. Com a polarização errada os canais não aparecem, mesmo que a frequência e a taxa de símbolo estejam certas.",
    "ما معدل الترميز (Symbol Rate)؟": "O que é a taxa de símbolo?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Um número que descreve o ritmo de dados na frequência, e a maioria das frequências de satélites árabes é 27500. Tem de ser escrito exatamente como está.",
    "ما معنى علامة القفل على القناة؟": "O que significa o cadeado num canal?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Significa que o canal está cifrado e abre com uma assinatura do pacote (como beIN ou OSN). A frequência está correta, mas a emissão precisa de cartão ou assinatura.",
    "كم مرة تتغيّر الترددات؟": "Com que frequência mudam as frequências?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Não há um calendário fixo. Os canais mudam de frequência quando renovam contratos ou mudam a emissão. Esta página é atualizada a partir da base de dados KingOfSat, e a data da última atualização está em cima.",
    "دليل حسب نوع الرسيفر": "Guia por marca de recetor",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Os nomes dos menus variam de aparelho para aparelho, por isso o mais certo é voltar à página do fabricante do seu aparelho. Estas são páginas oficiais das marcas que têm manual ou descarregamento disponível.",
    "مركز التحميل والأدلة": "Centro de descarregamentos e manuais",
    "الدعم والأدلة": "Apoio e manuais",
    "الأسئلة الشائعة والأدلة": "Perguntas frequentes e manuais",
    "السوفتوير والأدلة": "Software e manuais",
    "الدعم والتحميل": "Apoio e descarregamentos",
    "الأدلة الرسمية": "Manuais oficiais",
    "تحميلات الرسيفرات": "Descarregamentos de recetores",
    "السوفتوير": "Software",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Estes links abrem as páginas do fabricante fora deste site. Não há páginas para outros aparelhos porque não existe manual oficial disponível, e se o seu recetor não está na lista use os passos gerais acima.",
    "مخطط الطبق والـ LNB والرسيفر": "Esquema da antena, do LNB e do recetor",
    "مسار القوائم في الرسيفر": "O caminho dos menus no recetor",
    "حاسبة الطبق": "Calculadora de antena",
    "ترددات القنوات الفضائية": "Frequências de canais por satélite",
    "الكل": "Tudo",
    "مشفّرة": "Cifrado",
    "انسخ التردد": "Copiar frequência",
    "قناة مشفّرة": "Canal criptografado",
    "الجودة": "Qualidade",
    "HD وأعلى": "HD e superior",
    "عادية": "Normal",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Funciona sem internet — a página fica guardada no seu aparelho após a primeira visita, e os seus dados ficam consigo.",
    "أقمار": "Satélites",
    "قناة": "Canal",
    "قناة مفتوحة": "Canal em aberto",
    "قناة HD حسب KingOfSat": "Canal HD segundo o KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Estes números são contagens da base de dados, não prova de que cada canal funcione. Cada frequência leva a data da última modificação da fonte, e se não funcionar consigo pode comunicá-la.",
    "انظر آخر تغييرات الترددات": "Ver as últimas alterações de frequências",
    "ما الذي يميّز نطاق": "O que distingue o Nitaq",
    "قناة و": "canais e",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "frequências em 5 satélites, com busca em árabe que entende o nome seja como for escrito ou mal escrito",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Uma versão inglesa completa com os mesmos dados para quem trabalha com satélites no estrangeiro:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Calculadora de apontamento: a direção, o ângulo de elevação e a inclinação do LNB a partir do seu local:",
    "افتح الحاسبة": "Abrir a calculadora",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Funciona sem internet após a primeira visita, com alertas quando a frequência de um canal muda",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Estes números são calculados a partir dos próprios dados quando a página abre (última atualização:",
    ")، وليست مكتوبة يدويًا": ", não escritos à mão",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Esta página foi construída com dados anteriores à última atualização, e estamos a atualizá-la automaticamente.",
    "ثبّت الصفحة على الشاشة": "Instale a página no seu ecrã",
    "جاهزة تشتغل أوفلاين": "Pronta para funcionar sem internet",
    "نتيجة البحث": "Resultados da busca",
    "القناة": "Canal",
    "الاستقطاب": "Polarização",
    "التشفير": "Cifra",
    "الأقمار": "Satélites",
    "لم تجد قناتك؟": "Não encontra o seu canal?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Escreva o nome do canal em cima e encontra o satélite e a frequência. Se não aparecer, não está registado no catálogo de onde atualizamos, o que acontece com canais novos ou locais.",
    "فهرس القنوات بالاسم العربي": "Índice de canais por nome árabe",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Guia ilustrado para adicionar uma frequência no seu recetor",
    "تنبيهات تغيّر التردد على جهازك": "Alertas de alteração de frequência no seu aparelho",
    "بريدك الإلكتروني": "O seu e-mail",
    "أضفني للقائمة": "Adicionar-me à lista",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Um só e-mail, e escrevemos apenas quando há algo que valha a pena. Pode pedir para remover o seu e-mail a qualquer momento.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Do grupo Masar — uma conta em todos os seus sites",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Escreva o nome do canal… por exemplo: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Procurar um canal",
    "القنوات": "Canais",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). As frequências mudam quando os canais alteram a emissão, e a data escrita em cada alteração é a registada na fonte.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), recolhidas a 3 de dezembro de 2026. As frequências mudam quando os canais alteram a emissão, e a data escrita em cada frequência é a última modificação registada na fonte, não a data de um teste pessoal.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). As frequências mudam quando os canais alteram a emissão, e a data escrita em cada frequência é a última modificação registada na fonte, não a data de um teste pessoal.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Dados do site atualizados» mostra quando os dados deste site foram renovados. A data ao lado de cada frequência é a última modificação registada pela fonte, não um teste de receção. As contagens refletem o conteúdo do catálogo e não confirmam que cada canal esteja a emitir agora.",
    "تابع تغيّر التردد": "Acompanhar mudanças de frequência",
    "كل الترددات المسجّلة للقناة": "Todas as frequências registadas para este canal",
    "الحالة": "Estado",
    "محدّث حديثًا": "Atualizado recentemente",
    "قنوات على نفس التردد": "Canais na mesma frequência",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "A data de atualização é a última alteração registada na fonte, não uma prova de que o canal esteja a emitir agora.",
    "التنبيهات": "Alertas",
    "ترددات": "Frequências",
    "🔒 مشفّرة": "🔒 Codificado",
    "نسخ": "Copiar",
    "أبلغ أن التردد لا يعمل": "Informar que esta frequência não funciona",
    "رأسي V": "Vertical V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "Precisa de revisão",
    "تاريخ غير مسجّل": "Data não registada",
    "آخر تحديث: غير مسجّل": "Atualizado: não registado",
    "فلترة": "Filtros",
    "التصنيف": "Categoria",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Nenhum canal corresponde a este filtro. Tenta remover um filtro ou mudar a palavra de pesquisa.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Como adicionar a frequência no recetor",
    "أضف لقنواتي": "Adicionar aos meus canais",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Os dados do KingOfSat são atualizados diariamente (última atualização:",
    ")، واللي اتغيّر بتلاقيه في": "), e o que mudou está em",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". A lista de canais e o total ainda vêm da captura original.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), última atualização da fonte",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". As frequências mudam quando os canais ajustam a emissão, e a data de cada frequência é a última alteração registada na fonte, não a data de um teste pessoal.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Abre o menu Installation no recetor e escolhe o satélite que queres (por exemplo Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Carrega em Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Escreve a frequência completa: o número (por exemplo 11727), a polarização (H horizontal ou V vertical) e a taxa de símbolos (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "O padrão de transmissão vem da frequência, não do recetor: se a frequência diz DVB-S2 8PSK escolhe DVB-S2 e 8PSK, e se diz DVB-S QPSK escolhe DVB-S e QPSK. Uma escolha errada faz com que a pesquisa não encontre canais nessa frequência.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Carrega em Scan e, quando terminar, encontras os canais desta frequência na lista de canais.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Os teus canais guardados aparecem aqui para revisão, sem alertas automáticos.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", e a lista de canais e o total vêm da captura original.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), última atualização da fonte",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", e a lista de canais e o total vêm da captura original. As alterações desde então estão em"
  },
  ru: {
    "الرئيسية": "Главная",
    "آخر التغييرات": "Изменения",
    "الدليل": "Руководство",
    "قنواتي": "Мои каналы",
    "قنواتي وآخر التغييرات": "Мои каналы и последние изменения",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Сохраняйте каналы в свой список и смотрите последние изменения частот, зафиксированные в источнике. Список нужен для просмотра здесь, автоматические уведомления не отправляются.",
    "قنواتك": "Ваши каналы",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Сохранённых каналов нет. Добавьте канал с его страницы, и он появится здесь.",
    "افحص التغييرات الآن": "Проверить изменения сейчас",
    "مزامنة قنواتي": "Синхронизировать мои каналы",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Последнее, что зафиксировано в данных источника, со старым значением, новым и датой.",
    "إضافة إرسال": "Поток добавлен",
    "قديم:": "Было:",
    "جديد:": "Стало:",
    "تغيير إرسال": "Изменение потока",
    "يعرض هنا أحدث 20 تغييرات.": "Здесь показаны последние 20 изменений.",
    "سجل التغييرات الكامل (1045)": "Полный журнал изменений (1045)",
    "المصدر:": "Источник:",
    "كيف تضيف قناة؟": "Как добавить канал?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Откройте страницу канала и нажмите «Добавить в мои каналы». Канал сохранится в вашем списке, чтобы здесь проверить его частоту, и автоматические уведомления от него не отправляются.",
    "البيانات من كتالوج": "Данные из каталога",
    "آخر تحديث للبيانات:": "Данные сайта обновлены:",
    "كل الأقمار": "Все спутники",
    "دليل الرسيفر": "Руководство для ресивера",
    "حسابك في كل المواقع": "Ваша учётная запись на всех сайтах",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Все права защищены. Копировать этот сайт, его дизайн или данные либо публиковать их снова без письменного разрешения нельзя.",
    "آخر التغييرات على الترددات": "Последние изменения частот",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "200 самых новых частот с каналами, отсортированных по последнему изменению, зафиксированному в источнике, от новых к старым.",
    "آخر تحديث": "Последнее обновление",
    "القمر": "Спутник",
    "التردد": "Частота",
    "معدل الترميز": "Символьная скорость",
    "النظام": "Стандарт",
    "قنوات": "Каналы",
    "مفتوحة": "Открытые",
    "التفاصيل": "Подробности",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "Дата — это последнее изменение, зафиксированное в источнике, а не дата личной проверки, и не доказательство, что частота работает прямо сейчас.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Данные сайта обновлены: 26 декабря 2026 ·",
    "تنبيهات الترددات": "Оповещения о частотах",
    "هذه الصفحة غير موجودة": "Этой страницы нет",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Возможно, ссылка изменилась или в ней опечатка.",
    "الرجوع لـنطاق": "Вернуться в Nitaq",
    "الترددات": "Частоты",
    "حاسبة توجيه الطبق": "Калькулятор наведения антенны",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Укажите своё место (или выберите город) и спутник и узнайте, в какую сторону поворачивать антенну, под каким углом и как повернуть конвертер (LNB). Расчёт идёт в браузере и работает без интернета после первого визита.",
    "مدينة جاهزة (اختياري)": "Готовый город (необязательно)",
    "خط العرض (شمال +)": "Широта (север +)",
    "خط الطول (شرق +)": "Долгота (восток +)",
    "استخدم موقعي الحالي": "Использовать моё текущее местоположение",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "Расчёт математический, для сферической Земли: из-за рельефа и высоты он может отличаться от реальности на градус-два. Угол отсчитывается от истинного севера, а магнитный компас показывает магнитный север.",
    "الاتجاه (من الشمال)": "Направление (от севера)",
    "زاوية الارتفاع": "Угол места",
    "دوران الـLNB": "Поворот конвертера",
    "المسافة للقمر": "Расстояние до спутника",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "Направление измеряется от севера по часовой стрелке: 90° = восток, 180° = юг, 270° = запад.",
    "كيف تستخدم الأرقام": "Как пользоваться числами",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Поставьте антенну на указанное направление (от севера, по часовой стрелке) и начните с этого угла места.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Медленно двигайте антенну по обоим углам, пока не появится сигнал на приборе или на экране ресивера.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Поверните конвертер на указанный угол: плюс — по часовой стрелке, если стоять за антенной, минус — в другую сторону.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Выберите частоту на странице спутника и настройте на ней сигнал, затем запустите слепой поиск по спутнику.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "Калькулятор — часть Nitaq, частот спутниковых каналов. Числа считаются из ваших координат в браузере, и никакие данные не отправляются.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Иллюстрированное руководство: как добавить частоту на ресивере",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Пять шагов, без мастера, и картинка к каждому шагу.",
    "سلك الكابل": "Кабель",
    "الرسيفر": "Ресивер",
    "الطبق": "Антенна",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "Антенна направлена на спутник, конвертер стоит в фокусе антенны, а кабель идёт к ресиверу.",
    "الخطوات": "Шаги",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Выберите спутник из списка спутников в ресивере. Если его нет в списке, сначала добавьте его с орбитальной позицией (например: Nilesat 7°W).",
    "ادخل على": "Откройте",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Введите частоту и символьную скорость точно как на карточке на сайте и выберите поляризацию H или V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "Тип передачи отличается от частоты к частоте и задаётся самой частотой: если указано",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "выберите DVB-S2 и 8PSK; если указано",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "выберите DVB-S и QPSK. Неверный выбор — и поиск не найдёт каналов.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Нажмите поиск, и когда он закончится, каналы этой частоты появятся в списке каналов.",
    "القائمة الرئيسية": "Главное меню",
    "التركيب": "Установка",
    "الإعدادات": "Настройки",
    "اختيار القمر": "Выбор спутника",
    "إضافة تردد": "Добавить частоту",
    "بحث": "Поиск",
    "التردد الجديد": "Новая частота",
    "الاستقطاب H/V": "Поляризация H/V",
    "حفظ ثم بحث": "Сохранить и искать",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "Тот же путь на большинстве ресиверов: Установка ← Выбор спутника ← Добавить частоту ← Поиск. Названия могут немного отличаться от устройства к устройству.",
    "إذا لم توجد إشارة إطلاقًا": "Если сигнала нет совсем",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Проверьте, что выбранный в ресивере спутник — тот же, на который направлена антенна.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Если все частоты одного спутника не работают, проблема в антенне, кабеле или конвертере, а не в частоте.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Если не работает только одна частота, попробуйте другую частоту того же спутника, а затем сообщите об этой частоте с её страницы.",
    "أسئلة شائعة": "Частые вопросы",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Почему канал пишет «нет сигнала», если частота указана верно?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Обычно частота изменилась, канал перешёл на другую частоту или антенне нужна более точная настройка. Попробуйте другую частоту того же спутника, а если все не работают — проблема в антенне, кабеле или конвертере.",
    "ما الفرق بين DVB-S وDVB-S2؟": "В чём разница между DVB-S и DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Оба — стандарты цифрового вещания, но DVB-S2 новее и несёт HD и каналы лучшего качества. Если у частоты указано DVB-S2, выберите 8PSK, а если DVB-S — QPSK.",
    "ما معنى H وV؟": "Что значат H и V?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H — горизонтальная поляризация, V — вертикальная. При неверной поляризации каналы не появятся, даже если частота и символьная скорость верны.",
    "ما معدل الترميز (Symbol Rate)؟": "Что такое символьная скорость?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Число, описывающее скорость данных на частоте; у большинства арабских спутников это 27500. Вводить нужно точно как есть.",
    "ما معنى علامة القفل على القناة؟": "Что значит замок у канала?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Это значит, что канал зашифрован и открывается по подписке пакета (например, beIN или OSN). Сама частота верна, но для вещания нужна карта или подписка.",
    "كم مرة تتغيّر الترددات؟": "Как часто меняются частоты?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Фиксированного графика нет. Каналы меняют частоты при продлении контрактов или переносе вещания. Эта страница обновляется из базы KingOfSat, а дата последнего обновления написана выше.",
    "دليل حسب نوع الرسيفر": "Руководство по марке ресивера",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Названия меню отличаются от устройства к устройству, поэтому точнее всего — вернуться на страницу производителя вашего устройства. Здесь официальные страницы брендов, у которых есть руководство или загрузка.",
    "مركز التحميل والأدلة": "Центр загрузок и руководств",
    "الدعم والأدلة": "Поддержка и руководства",
    "الأسئلة الشائعة والأدلة": "Частые вопросы и руководства",
    "السوفتوير والأدلة": "Программы и руководства",
    "الدعم والتحميل": "Поддержка и загрузки",
    "الأدلة الرسمية": "Официальные руководства",
    "تحميلات الرسيفرات": "Загрузки для ресиверов",
    "السوفتوير": "Программное обеспечение",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Эти ссылки открывают страницы производителя вне сайта. Для других устройств страниц нет, потому что официального руководства от них нет, а если вашего ресивера нет в списке, используйте общие шаги выше.",
    "مخطط الطبق والـ LNB والرسيفر": "Схема антенны, конвертера и ресивера",
    "مسار القوائم في الرسيفر": "Путь по меню в ресивере",
    "حاسبة الطبق": "Калькулятор антенны",
    "ترددات القنوات الفضائية": "Частоты спутниковых каналов",
    "الكل": "Все",
    "مشفّرة": "Зашифрованные",
    "انسخ التردد": "Скопировать частоту",
    "قناة مشفّرة": "Зашифрованный канал",
    "الجودة": "Качество",
    "HD وأعلى": "HD и выше",
    "عادية": "Обычные",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Работает без интернета — страница сохраняется на устройстве после первого визита, и ваши данные остаются у вас.",
    "أقمار": "Спутники",
    "قناة": "Канал",
    "قناة مفتوحة": "Открытый канал",
    "قناة HD حسب KingOfSat": "HD-канал по данным KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Эти числа — количество в базе, а не доказательство, что каждый канал работает. У каждой частоты есть дата последнего изменения из источника, и если у вас она не работает, вы можете сообщить о ней.",
    "انظر آخر تغييرات الترددات": "Посмотреть последние изменения частот",
    "ما الذي يميّز نطاق": "Чем отличается Nitaq",
    "قناة و": "каналов и",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "частот на 5 спутниках, с арабским поиском, который понимает название, как бы оно ни было написано или с ошибками",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Полная английская версия на тех же данных для тех, кто работает со спутниками за рубежом:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Калькулятор наведения антенны: направление, угол места и поворот конвертера из вашего места:",
    "افتح الحاسبة": "Открыть калькулятор",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Работает без интернета после первого визита, с оповещениями при изменении частоты канала",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Эти числа считаются из самих данных при открытии страницы (последнее обновление:",
    ")، وليست مكتوبة يدويًا": ", а не вписаны вручную",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Эта страница собрана из данных старше последнего обновления, и мы обновляем её для вас автоматически.",
    "ثبّت الصفحة على الشاشة": "Установите страницу на экран",
    "جاهزة تشتغل أوفلاين": "Готова работать без интернета",
    "نتيجة البحث": "Результаты поиска",
    "القناة": "Канал",
    "الاستقطاب": "Поляризация",
    "التشفير": "Шифрование",
    "الأقمار": "Спутники",
    "لم تجد قناتك؟": "Не нашли свой канал?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Введите название канала выше, и вы найдёте спутник и частоту. Если его нет совсем, он не записан в каталоге, из которого мы обновляемся, — так бывает с новыми или местными каналами.",
    "فهرس القنوات بالاسم العربي": "Указатель каналов по арабскому названию",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Иллюстрированное руководство по добавлению частоты на ресивере",
    "تنبيهات تغيّر التردد على جهازك": "Оповещения об изменении частоты на вашем устройстве",
    "بريدك الإلكتروني": "Ваша электронная почта",
    "أضفني للقائمة": "Добавить меня в список",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Одно письмо, и пишем только когда есть что-то стоящее. Вы можете попросить удалить вашу почту в любой момент.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Из группы Masar — одна учётная запись на всех её сайтах",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Введите название канала… например: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Найти канал",
    "القنوات": "Каналы",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Частоты меняются, когда каналы меняют вещание, и дата у каждого изменения — это дата, зафиксированная в источнике.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), снято 3 декабря 2026. Частоты меняются, когда каналы меняют вещание, и дата у каждой частоты — последнее изменение, зафиксированное в источнике, а не дата личной проверки.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Частоты меняются, когда каналы меняют вещание, и дата у каждой частоты — последнее изменение, зафиксированное в источнике, а не дата личной проверки.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Данные сайта обновлены» показывает, когда обновились данные этого сайта. Дата рядом с каждой частотой — последнее изменение, зафиксированное источником, а не проверка приёма. Числа отражают содержимое каталога и не подтверждают, что каждый канал вещает сейчас.",
    "تابع تغيّر التردد": "Следить за изменением частоты",
    "كل الترددات المسجّلة للقناة": "Все записанные частоты канала",
    "الحالة": "Статус",
    "محدّث حديثًا": "Недавно обновлено",
    "قنوات على نفس التردد": "Каналы на той же частоте",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "Дата обновления — это последнее изменение, зафиксированное у источника, а не доказательство, что канал вещает сейчас.",
    "التنبيهات": "Уведомления",
    "ترددات": "Частоты",
    "🔒 مشفّرة": "🔒 Зашифрован",
    "نسخ": "Копировать",
    "أبلغ أن التردد لا يعمل": "Сообщить, что частота не работает",
    "رأسي V": "Вертикальная V",
    "أفقي H": "Горизонтальная H",
    "محتاج مراجعة": "Нужно проверить",
    "تاريخ غير مسجّل": "Дата не записана",
    "آخر تحديث: غير مسجّل": "Обновлено: не записано",
    "فلترة": "Фильтры",
    "التصنيف": "Категория",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Ни один канал не подходит под этот фильтр. Уберите фильтр или измените запрос.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Как добавить частоту в ресивер",
    "أضف لقنواتي": "Добавить в мои каналы",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Данные частот с KingOfSat обновляются ежедневно (последнее обновление:",
    ")، واللي اتغيّر بتلاقيه في": "), а изменения — в разделе",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". Сам список каналов и их количество — из исходного снимка.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), последнее обновление источника",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Частоты меняются, когда каналы меняют вещание, а дата у каждой частоты — последнее изменение у источника, а не дата личной проверки.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Откройте в ресивере меню Installation и выберите нужный спутник (например Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Нажмите Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Введите частоту полностью: число (например 11727), поляризацию (H горизонтальная или V вертикальная) и символьную скорость (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "Стандарт передачи определяется самой частотой, а не ресивером: если у частоты указано DVB-S2 8PSK, выберите DVB-S2 и 8PSK; если DVB-S QPSK — выберите DVB-S и QPSK. При неверном выборе поиск не найдёт каналы на этой частоте.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Нажмите Scan, и после завершения каналы этой частоты появятся в списке каналов.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Сохранённые каналы показываются здесь для проверки, без автоматических уведомлений.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", а список каналов и их количество — из исходного снимка.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), последнее обновление источника",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", а список каналов и их количество — из исходного снимка. Изменения с тех пор — в разделе"
  },
  zh: {
    "الرئيسية": "首页",
    "آخر التغييرات": "变更",
    "الدليل": "指南",
    "قنواتي": "我的频道",
    "قنواتي وآخر التغييرات": "我的频道和最新变更",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "把频道存进你的列表，查看数据源记录的最新频率变更。列表只在这里供查看，不会发送自动通知。",
    "قنواتك": "你的频道",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "还没有保存的频道。在频道页面点添加，它就会出现在这里。",
    "افحص التغييرات الآن": "现在检查变更",
    "مزامنة قنواتي": "同步我的频道",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "数据源里最新记录的变更，包含旧值、新值和日期。",
    "إضافة إرسال": "新增转发器",
    "قديم:": "旧：",
    "جديد:": "新：",
    "تغيير إرسال": "转发器变更",
    "يعرض هنا أحدث 20 تغييرات.": "这里显示最新 20 条变更。",
    "سجل التغييرات الكامل (1045)": "完整变更记录（1045）",
    "المصدر:": "来源：",
    "كيف تضيف قناة؟": "怎样添加频道？",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "打开频道页面，点「加入我的频道」。频道会存进你的列表，方便在这里查看它的频率，不会发送自动通知。",
    "البيانات من كتالوج": "数据来自目录",
    "آخر تحديث للبيانات:": "网站数据更新于：",
    "كل الأقمار": "全部卫星",
    "دليل الرسيفر": "接收机指南",
    "حسابك في كل المواقع": "一个账号通用所有站点",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — 版权所有。未经书面许可，不得复制本网站、其设计或数据，也不得转载。",
    "آخر التغييرات على الترددات": "最新频率变更",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "有频道的最新 200 个频率，按数据源记录的最后修改时间排序，最新的在前。",
    "آخر تحديث": "最后更新",
    "القمر": "卫星",
    "التردد": "频率",
    "معدل الترميز": "符号率",
    "النظام": "标准",
    "قنوات": "频道",
    "مفتوحة": "免费",
    "التفاصيل": "详情",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "日期是数据源记录的最后修改时间，不是个人测试的日期，也不代表这个频率现在能用。",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "网站数据更新于：2026 年 12 月 26 日 ·",
    "تنبيهات الترددات": "频率提醒",
    "هذه الصفحة غير موجودة": "这个页面不存在",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "链接可能变了，或者里面打错了字。",
    "الرجوع لـنطاق": "返回 Nitaq",
    "الترددات": "频率",
    "حاسبة توجيه الطبق": "天线对准计算器",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "输入你的位置（或选一个城市）并选择卫星，就能看到天线该往哪个方向转、角度多少、高频头怎么转。计算在浏览器里完成，第一次访问后可离线使用。",
    "مدينة جاهزة (اختياري)": "现成城市（可选）",
    "خط العرض (شمال +)": "纬度（北为正）",
    "خط الطول (شرق +)": "经度（东为正）",
    "استخدم موقعي الحالي": "使用我的当前位置",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "计算基于球形地球的数学公式：受地形和海拔影响，可能与实际差一两度。角度从真北起算，而指南针读的是磁北。",
    "الاتجاه (من الشمال)": "方向（从北起算）",
    "زاوية الارتفاع": "仰角",
    "دوران الـLNB": "高频头转角",
    "المسافة للقمر": "到卫星的距离",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "方向从北顺时针量：90° = 东，180° = 南，270° = 西。",
    "كيف تستخدم الأرقام": "怎样用这些数字",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "把天线调到显示的方向（从北顺时针），先从这个仰角开始。",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "慢慢在这两个角度附近移动天线，直到仪表或接收机屏幕上出现信号。",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "按显示的角转动高频头：站在天线后面时，正数顺时针，负数相反。",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "从卫星页面挑一个频率，在它上面细调信号，然后对卫星做盲扫。",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "计算器是 Nitaq（卫星电视频率）的一部分。数字由你的坐标在浏览器里算出，不会上传任何数据。",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "图解指南：怎样在接收机上添加频率",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "五个步骤，不需要技师，每一步都有一张图说明。",
    "سلك الكابل": "线缆",
    "الرسيفر": "接收机",
    "الطبق": "天线",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "天线对准卫星，高频头装在天线的焦点上，线缆接到接收机。",
    "الخطوات": "步骤",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "在接收机的卫星列表里选择卫星。如果列表里没有，先按轨道位置添加（例如：Nilesat 7°W）。",
    "ادخل على": "打开",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "照网站上卡片里的数字输入频率和符号率，并选择极化 H 或 V。",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "传输类型因频率而异，由频率本身决定：如果写的是",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "选 DVB-S2 和 8PSK；如果写的是",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "选 DVB-S 和 QPSK。选错会导致搜索找不到频道。",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "按搜索，结束后这个频率的频道会出现在频道列表里。",
    "القائمة الرئيسية": "主菜单",
    "التركيب": "安装",
    "الإعدادات": "设置",
    "اختيار القمر": "选择卫星",
    "إضافة تردد": "添加频率",
    "بحث": "搜索",
    "التردد الجديد": "新频率",
    "الاستقطاب H/V": "极化 H/V",
    "حفظ ثم بحث": "保存后搜索",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "大多数接收机都是这个路径：安装 ← 选择卫星 ← 添加频率 ← 搜索。名称在不同机器上会略有不同。",
    "إذا لم توجد إشارة إطلاقًا": "如果完全没有信号",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "确认接收机里选的卫星就是天线对着的那颗。",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "如果一颗卫星上的所有频率都不行，问题在天线、线缆或高频头，不在频率。",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "如果只有一个频率不行，试试同一颗卫星的另一个频率，然后在该频率的页面报告它。",
    "أسئلة شائعة": "常见问题",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "频率写对了，为什么频道还是显示「无信号」？",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "通常是频率变了、频道换到了别的频率，或者天线需要更细的对准。试试同一颗卫星的另一个频率；如果所有频率都不行，就是天线、线缆或高频头的问题。",
    "ما الفرق بين DVB-S وDVB-S2؟": "DVB-S 和 DVB-S2 有什么区别？",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "两者都是数字广播标准，但 DVB-S2 更新，承载高清和更高画质的频道。频率写 DVB-S2 就选 8PSK，写 DVB-S 就选 QPSK。",
    "ما معنى H وV؟": "H 和 V 是什么意思？",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H 是水平极化，V 是垂直极化。极化选错，即使频率和符号率都对，频道也不会出现。",
    "ما معدل الترميز (Symbol Rate)؟": "什么是符号率？",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "描述这个频率数据传输速度的数字，阿拉伯卫星的大多数频率是 27500。必须照原样输入。",
    "ما معنى علامة القفل على القناة؟": "频道上的锁标记是什么意思？",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "表示频道加密，需要用套餐订阅（例如 beIN 或 OSN）才能打开。频率本身是对的，但收看需要卡或订阅。",
    "كم مرة تتغيّر الترددات؟": "频率多久变一次？",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "没有固定的时间。频道在续约或转移播出时会换频率。这个页面从 KingOfSat 数据库更新，最后更新日期写在上面。",
    "دليل حسب نوع الرسيفر": "按接收机品牌查找指南",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "菜单名称因机器而异，所以最准确的是回到你设备的厂商页面。下面是提供手册或下载的品牌官方页面。",
    "مركز التحميل والأدلة": "下载和手册中心",
    "الدعم والأدلة": "支持与手册",
    "الأسئلة الشائعة والأدلة": "常见问题与手册",
    "السوفتوير والأدلة": "软件与手册",
    "الدعم والتحميل": "支持与下载",
    "الأدلة الرسمية": "官方手册",
    "تحميلات الرسيفرات": "接收机下载",
    "السوفتوير": "软件",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "这些链接会打开站外的厂商页面。其他设备没有页面，因为没有官方手册；如果你的接收机不在列表里，用上面的通用步骤。",
    "مخطط الطبق والـ LNB والرسيفر": "天线、高频头和接收机示意图",
    "مسار القوائم في الرسيفر": "接收机里的菜单路径",
    "حاسبة الطبق": "天线计算器",
    "ترددات القنوات الفضائية": "卫星电视频率",
    "الكل": "全部",
    "مشفّرة": "加密",
    "انسخ التردد": "复制频率",
    "قناة مشفّرة": "加密频道",
    "الجودة": "画质",
    "HD وأعلى": "高清及以上",
    "عادية": "普通",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "没有网络也能用 — 第一次访问后页面会存在你的设备上，你的数据留在你这里。",
    "أقمار": "卫星",
    "قناة": "频道",
    "قناة مفتوحة": "免费频道",
    "قناة HD حسب KingOfSat": "按 KingOfSat 的高清频道",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "这些数字是数据库里的数量，不代表每个频道都能看。每个频率都有来自数据源的最后修改日期，如果在你那里不能用，可以报告。",
    "انظر آخر تغييرات الترددات": "查看最新频率变更",
    "ما الذي يميّز نطاق": "Nitaq 有什么不同",
    "قناة و": "个频道和",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "个频率，覆盖 5 颗卫星，阿拉伯语搜索不管名字怎么写、写错都能懂",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "给在国外做卫星的人的完整英文版，用同一份数据：",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "天线对准计算器：从你的位置算出方向、仰角和高频头转角：",
    "افتح الحاسبة": "打开计算器",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "第一次访问后可离线使用，频道频率变化时会提醒",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "这些数字在页面打开时由数据本身算出（最后更新：",
    ")، وليست مكتوبة يدويًا": "），不是手写的",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "这个页面是用比最新更新更早的数据生成的，我们正在为你自动刷新。",
    "ثبّت الصفحة على الشاشة": "把页面装到屏幕上",
    "جاهزة تشتغل أوفلاين": "可以离线使用",
    "نتيجة البحث": "搜索结果",
    "القناة": "频道",
    "الاستقطاب": "极化",
    "التشفير": "加密",
    "الأقمار": "卫星",
    "لم تجد قناتك؟": "找不到你的频道？",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "在上面输入频道名称，就能找到卫星和频率。如果完全没有，说明它不在我们更新的目录里，新频道或本地频道常这样。",
    "فهرس القنوات بالاسم العربي": "按阿拉伯语名称的频道索引",
    "دليل مصوّر لإضافة تردد على الرسيفر": "在接收机上添加频率的图解指南",
    "تنبيهات تغيّر التردد على جهازك": "你设备上的频率变更提醒",
    "بريدك الإلكتروني": "你的邮箱",
    "أضفني للقائمة": "把我加入列表",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "只发一封邮件，而且只在有值得看的东西时才发。你随时可以要求删除你的邮箱。",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "来自 Masar 集团 — 一个账号通用它所有站点",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "输入频道名称…例如：MBC、Al Jazeera、beIN",
    "ابحث عن قناة": "搜索频道",
    "القنوات": "频道",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv)。频道改动播出时频率会变，每条变更上写的日期是数据源记录的日期。",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv)，取自 2026 年 12 月 3 日。频道改动播出时频率会变，每个频率上写的日期是数据源记录的最后修改时间，不是个人测试的日期。",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv)。频道改动播出时频率会变，每个频率上写的日期是数据源记录的最后修改时间，不是个人测试的日期。",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": "。「网站数据更新于」表示本站数据刷新的时间。每个频率旁边的日期是数据源记录的最后修改，不是接收测试。数量反映目录内容，并不确认每个频道此刻在播出。",
    "تابع تغيّر التردد": "关注频率变化",
    "كل الترددات المسجّلة للقناة": "该频道记录的全部频率",
    "الحالة": "状态",
    "محدّث حديثًا": "最近更新",
    "قنوات على نفس التردد": "同一频率上的频道",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "更新日期是来源记录的最后一次改动，并不代表该频道此刻正在播出。",
    "التنبيهات": "提醒",
    "ترددات": "频率",
    "🔒 مشفّرة": "🔒 加密",
    "نسخ": "复制",
    "أبلغ أن التردد لا يعمل": "报告此频率无法使用",
    "رأسي V": "垂直 V",
    "أفقي H": "水平 H",
    "محتاج مراجعة": "需要核对",
    "تاريخ غير مسجّل": "未记录日期",
    "آخر تحديث: غير مسجّل": "更新：未记录",
    "فلترة": "筛选",
    "التصنيف": "分类",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "没有频道符合此筛选条件。试试去掉一个筛选条件或换个搜索词。",
    "كيف تضيف التردد إلى جهاز الاستقبال": "如何在接收机上添加频率",
    "أضف لقنواتي": "加入我的频道",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "KingOfSat 的频率数据每天更新（最后更新：",
    ")، واللي اتغيّر بتلاقيه في": "），改动在",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": "。频道列表和数量仍来自原始快照。",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": "（en.kingofsat.tv），来源最后更新",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "。频道调整播出时频率会变化，每条频率旁的日期是来源记录的最后一次改动，不是个人实测日期。",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "在接收机上打开 Installation 菜单，选择你要的卫星（例如 Nilesat）。",
    "اضغط إضافة تردد / Add TP.": "按 Add TP。",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "完整输入频率：数字（例如 11727）、极化（H 水平或 V 垂直）和符号率（30000）。",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "传输标准由频率本身决定，不是接收机：频率写 DVB-S2 8PSK 就选 DVB-S2 和 8PSK，写 DVB-S QPSK 就选 DVB-S 和 QPSK。选错的话，搜索在该频率上找不到频道。",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "按 Scan，完成后就能在频道列表里找到该频率的频道。",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "已保存的频道会显示在这里供查看，不会自动提醒。",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": "，频道列表和数量来自原始快照。",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "（en.kingofsat.tv），来源最后更新",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": "，频道列表和数量来自原始快照。之后的改动在"
  },
  hi: {
    "الرئيسية": "होम",
    "آخر التغييرات": "बदलाव",
    "الدليل": "गाइड",
    "قنواتي": "मेरे चैनल",
    "قنواتي وآخر التغييرات": "मेरे चैनल और ताज़ा बदलाव",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "चैनल अपनी सूची में सहेजें और स्रोत में दर्ज ताज़ा फ़्रीक्वेंसी बदलाव देखें। सूची यहाँ देखने के लिए है, और कोई अपने आप सूचना नहीं भेजी जाती।",
    "قنواتك": "आपके चैनल",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "कोई सहेजा चैनल नहीं। किसी चैनल को उसके पेज से जोड़ें और वह यहाँ दिखेगा।",
    "افحص التغييرات الآن": "अभी बदलाव जाँचें",
    "مزامنة قنواتي": "मेरे चैनल सिंक करें",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "स्रोत डेटा में सबसे नया दर्ज, पुरानी वैल्यू, नई वैल्यू और तारीख़ के साथ।",
    "إضافة إرسال": "फ़ीड जोड़ी गई",
    "قديم:": "पहले:",
    "جديد:": "अब:",
    "تغيير إرسال": "फ़ीड बदली",
    "يعرض هنا أحدث 20 تغييرات.": "यहाँ ताज़ा 20 बदलाव दिखते हैं।",
    "سجل التغييرات الكامل (1045)": "पूरा बदलाव रिकॉर्ड (1045)",
    "المصدر:": "स्रोत:",
    "كيف تضيف قناة؟": "चैनल कैसे जोड़ें?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "चैनल का पेज खोलें और «मेरे चैनल में जोड़ें» दबाएँ। चैनल आपकी सूची में सहेजा जाता है ताकि आप यहाँ उसकी फ़्रीक्वेंसी देख सकें, और उससे कोई अपने आप सूचना नहीं भेजी जाती।",
    "البيانات من كتالوج": "डेटा कैटलॉग से",
    "آخر تحديث للبيانات:": "साइट डेटा अपडेट:",
    "كل الأقمار": "सभी सैटेलाइट",
    "دليل الرسيفر": "रिसीवर गाइड",
    "حسابك في كل المواقع": "सभी साइटों पर एक ही अकाउंट",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — सर्वाधिकार सुरक्षित। लिखित अनुमति के बिना इस साइट, इसके डिज़ाइन या इसके डेटा की कॉपी करना या दोबारा प्रकाशित करना मना है।",
    "آخر التغييرات على الترددات": "ताज़ा फ़्रीक्वेंसी बदलाव",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "चैनल वाली 200 सबसे नई फ़्रीक्वेंसी, स्रोत में दर्ज आख़िरी बदलाव से क्रम में, सबसे नई पहले।",
    "آخر تحديث": "आख़िरी अपडेट",
    "القمر": "सैटेलाइट",
    "التردد": "फ़्रीक्वेंसी",
    "معدل الترميز": "सिंबल रेट",
    "النظام": "सिस्टम",
    "قنوات": "चैनल",
    "مفتوحة": "फ्री",
    "التفاصيل": "ब्यौरा",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "तारीख़ स्रोत में दर्ज आख़िरी बदलाव है, किसी अपने टेस्ट की तारीख़ नहीं, और इस बात का सबूत नहीं कि फ़्रीक्वेंसी अभी चल रही है।",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "साइट डेटा अपडेट: 26 दिसंबर 2026 ·",
    "تنبيهات الترددات": "फ़्रीक्वेंसी अलर्ट",
    "هذه الصفحة غير موجودة": "यह पेज मौजूद नहीं है",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "लिंक बदल गया हो सकता है, या उसमें कोई अक्षर ग़लत है।",
    "الرجوع لـنطاق": "Nitaq पर वापस",
    "الترددات": "फ़्रीक्वेंसी",
    "حاسبة توجيه الطبق": "डिश एलाइनमेंट कैलकुलेटर",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "अपनी जगह लिखें (या कोई शहर चुनें) और सैटेलाइट चुनें, और देखें डिश किस तरफ़ घुमानी है, किस कोण पर, और LNB कैसे घुमाना है। हिसाब आपके ब्राउज़र में होता है और पहली बार खोलने के बाद बिना इंटरनेट भी चलता है।",
    "مدينة جاهزة (اختياري)": "तैयार शहर (वैकल्पिक)",
    "خط العرض (شمال +)": "अक्षांश (उत्तर +)",
    "خط الطول (شرق +)": "देशांतर (पूर्व +)",
    "استخدم موقعي الحالي": "मेरी मौजूदा जगह इस्तेमाल करें",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "हिसाब गोल पृथ्वी पर गणितीय है: ज़मीन के उतार-चढ़ाव और ऊँचाई की वजह से यह असल से एक-दो डिग्री अलग हो सकता है। कोण सच्चे उत्तर से है, और चुंबकीय कंपास चुंबकीय उत्तर पढ़ता है।",
    "الاتجاه (من الشمال)": "दिशा (उत्तर से)",
    "زاوية الارتفاع": "एलिवेशन कोण",
    "دوران الـLNB": "LNB घुमाव",
    "المسافة للقمر": "सैटेलाइट से दूरी",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "दिशा उत्तर से घड़ी की दिशा में नापी जाती है: 90° = पूर्व, 180° = दक्षिण, 270° = पश्चिम।",
    "كيف تستخدم الأرقام": "इन नंबरों का कैसे इस्तेमाल करें",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "डिश को दिखाई दिशा पर सेट करें (उत्तर से, घड़ी की दिशा में), और इस एलिवेशन कोण से शुरू करें।",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "डिश को दोनों कोणों के आसपास धीरे-धीरे घुमाएँ जब तक मीटर या रिसीवर की स्क्रीन पर सिग्नल न दिखे।",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "LNB को दिखाए कोण से घुमाएँ: डिश के पीछे खड़े होकर धनात्मक घड़ी की दिशा में, ऋणात्मक उलटी दिशा में।",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "सैटेलाइट के पेज से एक फ़्रीक्वेंसी चुनें और उस पर सिग्नल ठीक करें, फिर सैटेलाइट पर ब्लाइंड स्कैन चलाएँ।",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "कैलकुलेटर Nitaq का हिस्सा है — सैटेलाइट चैनल फ़्रीक्वेंसी। नंबर आपके निर्देशांक से ब्राउज़र में निकाले जाते हैं, और कोई डेटा अपलोड नहीं होता।",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "तस्वीरों वाली गाइड: रिसीवर पर फ़्रीक्वेंसी कैसे जोड़ें",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "पाँच कदम, किसी तकनीशियन की ज़रूरत नहीं, और हर कदम की तस्वीर।",
    "سلك الكابل": "केबल",
    "الرسيفر": "रिसीवर",
    "الطبق": "डिश",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "डिश सैटेलाइट की तरफ़ है, LNB डिश के फ़ोकस पर है, और केबल रिसीवर तक जाती है।",
    "الخطوات": "कदम",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "रिसीवर की सैटेलाइट सूची से सैटेलाइट चुनें। अगर सूची में नहीं है, तो पहले उसे उसकी ऑर्बिट स्थिति से जोड़ें (जैसे: Nilesat 7°W)।",
    "ادخل على": "खोलें",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "फ़्रीक्वेंसी और सिंबल रेट ठीक वैसे ही डालें जैसे साइट के कार्ड पर हैं, और पोलराइज़ेशन H या V चुनें।",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "ट्रांसमिशन का प्रकार हर फ़्रीक्वेंसी पर अलग होता है और फ़्रीक्वेंसी से ही तय होता है: अगर लिखा हो",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "तो DVB-S2 और 8PSK चुनें; अगर लिखा हो",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "तो DVB-S और QPSK चुनें। ग़लत चुनाव से स्कैन को कोई चैनल नहीं मिलेगा।",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "स्कैन दबाएँ, और ख़त्म होने पर उस फ़्रीक्वेंसी के चैनल चैनल सूची में मिलेंगे।",
    "القائمة الرئيسية": "मुख्य मेन्यू",
    "التركيب": "इंस्टॉलेशन",
    "الإعدادات": "सेटिंग्स",
    "اختيار القمر": "सैटेलाइट चुनें",
    "إضافة تردد": "फ़्रीक्वेंसी जोड़ें",
    "بحث": "स्कैन",
    "التردد الجديد": "नई फ़्रीक्वेंसी",
    "الاستقطاب H/V": "पोलराइज़ेशन H/V",
    "حفظ ثم بحث": "सहेजें फिर स्कैन",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "ज़्यादातर रिसीवर पर यही रास्ता: इंस्टॉलेशन ← सैटेलाइट चुनें ← फ़्रीक्वेंसी जोड़ें ← स्कैन। नाम हर डिवाइस पर थोड़े अलग हो सकते हैं।",
    "إذا لم توجد إشارة إطلاقًا": "अगर बिल्कुल सिग्नल न हो",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "पक्का करें कि रिसीवर में चुना सैटेलाइट वही है जिसकी तरफ़ डिश है।",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "अगर एक सैटेलाइट की सारी फ़्रीक्वेंसी बंद हैं, तो दिक्कत डिश, केबल या LNB में है, फ़्रीक्वेंसी में नहीं।",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "अगर सिर्फ़ एक फ़्रीक्वेंसी बंद है, तो उसी सैटेलाइट की दूसरी फ़्रीक्वेंसी आज़माएँ, फिर उस फ़्रीक्वेंसी की शिकायत उसके पेज से करें।",
    "أسئلة شائعة": "अक्सर पूछे सवाल",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "फ़्रीक्वेंसी सही लिखी है फिर भी चैनल «सिग्नल नहीं» क्यों कहता है?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "आम तौर पर फ़्रीक्वेंसी बदल गई है, चैनल दूसरी फ़्रीक्वेंसी पर चला गया है, या डिश को और बारीक एलाइनमेंट चाहिए। उसी सैटेलाइट की दूसरी फ़्रीक्वेंसी आज़माएँ, और अगर सब बंद हैं तो डिश, केबल या LNB में दिक्कत है।",
    "ما الفرق بين DVB-S وDVB-S2؟": "DVB-S और DVB-S2 में क्या फ़र्क है?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "दोनों डिजिटल प्रसारण मानक हैं, पर DVB-S2 नया है और HD तथा बेहतर क्वालिटी के चैनल ले जाता है। फ़्रीक्वेंसी पर DVB-S2 लिखा हो तो 8PSK चुनें, और DVB-S लिखा हो तो QPSK।",
    "ما معنى H وV؟": "H और V का क्या मतलब है?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H का मतलब क्षैतिज पोलराइज़ेशन और V का खड़ा। ग़लत पोलराइज़ेशन पर चैनल नहीं दिखेंगे, चाहे फ़्रीक्वेंसी और सिंबल रेट सही हों।",
    "ما معدل الترميز (Symbol Rate)؟": "सिंबल रेट क्या है?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "एक नंबर जो फ़्रीक्वेंसी पर डेटा की रफ़्तार बताता है, और अरबी सैटेलाइट की ज़्यादातर फ़्रीक्वेंसी 27500 हैं। इसे बिल्कुल वैसे ही डालना होता है।",
    "ما معنى علامة القفل على القناة؟": "चैनल पर ताले का निशान क्या मतलब रखता है?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "इसका मतलब चैनल एन्क्रिप्टेड है और पैकेज की सदस्यता (जैसे beIN या OSN) से खुलता है। फ़्रीक्वेंसी ख़ुद सही है, पर प्रसारण के लिए कार्ड या सदस्यता चाहिए।",
    "كم مرة تتغيّر الترددات؟": "फ़्रीक्वेंसी कितनी बार बदलती हैं?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "कोई तय समय-सारिणी नहीं है। चैनल अनुबंध नवीनीकरण या प्रसारण हटने पर फ़्रीक्वेंसी बदलते हैं। यह पेज KingOfSat डेटाबेस से अपडेट होता है, और आख़िरी अपडेट की तारीख़ ऊपर लिखी है।",
    "دليل حسب نوع الرسيفر": "रिसीवर ब्रांड के हिसाब से गाइड",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "मेन्यू के नाम हर डिवाइस पर अलग होते हैं, इसलिए सबसे सही यह है कि अपने डिवाइस के निर्माता के पेज पर जाएँ। नीचे उन ब्रांडों के आधिकारिक पेज हैं जिनका मैनुअल या डाउनलोड उपलब्ध है।",
    "مركز التحميل والأدلة": "डाउनलोड और मैनुअल केंद्र",
    "الدعم والأدلة": "सहायता और मैनुअल",
    "الأسئلة الشائعة والأدلة": "सवाल-जवाब और मैनुअल",
    "السوفتوير والأدلة": "सॉफ़्टवेयर और मैनुअल",
    "الدعم والتحميل": "सहायता और डाउनलोड",
    "الأدلة الرسمية": "आधिकारिक मैनुअल",
    "تحميلات الرسيفرات": "रिसीवर डाउनलोड",
    "السوفتوير": "सॉफ़्टवेयर",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "ये लिंक साइट के बाहर निर्माता के पेज खोलते हैं। दूसरे डिवाइस के पेज नहीं हैं क्योंकि उनका आधिकारिक मैनुअल उपलब्ध नहीं है, और अगर आपका रिसीवर सूची में नहीं है तो ऊपर के सामान्य कदम इस्तेमाल करें।",
    "مخطط الطبق والـ LNB والرسيفر": "डिश, LNB और रिसीवर का चित्र",
    "مسار القوائم في الرسيفر": "रिसीवर में मेन्यू का रास्ता",
    "حاسبة الطبق": "डिश कैलकुलेटर",
    "ترددات القنوات الفضائية": "सैटेलाइट चैनल फ़्रीक्वेंसी",
    "الكل": "सब",
    "مشفّرة": "एन्क्रिप्टेड",
    "انسخ التردد": "आवृत्ति कॉपी करें",
    "قناة مشفّرة": "एन्क्रिप्टेड चैनल",
    "الجودة": "क्वालिटी",
    "HD وأعلى": "HD और ऊपर",
    "عادية": "सामान्य",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "बिना इंटरनेट चलता है — पेज पहली बार खोलने के बाद आपके डिवाइस पर सहेजा जाता है, और आपका डेटा आपके पास रहता है।",
    "أقمار": "सैटेलाइट",
    "قناة": "चैनल",
    "قناة مفتوحة": "फ्री चैनल",
    "قناة HD حسب KingOfSat": "KingOfSat के अनुसार HD चैनल",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "ये नंबर डेटाबेस की गिनती हैं, इस बात का सबूत नहीं कि हर चैनल चल रहा है। हर फ़्रीक्वेंसी पर स्रोत से आख़िरी बदलाव की तारीख़ है, और अगर आपके यहाँ नहीं चलती तो आप शिकायत कर सकते हैं।",
    "انظر آخر تغييرات الترددات": "ताज़ा फ़्रीक्वेंसी बदलाव देखें",
    "ما الذي يميّز نطاق": "Nitaq में क्या अलग है",
    "قناة و": "चैनल और",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "फ़्रीक्वेंसी, 5 सैटेलाइट पर, अरबी खोज के साथ जो नाम जैसे भी लिखा या ग़लत लिखा हो, समझ लेती है",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "विदेश में सैटेलाइट पर काम करने वालों के लिए उसी डेटा पर पूरा अंग्रेज़ी संस्करण:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "डिश एलाइनमेंट कैलकुलेटर: आपकी जगह से दिशा, एलिवेशन कोण और LNB घुमाव:",
    "افتح الحاسبة": "कैलकुलेटर खोलें",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "पहली बार खोलने के बाद बिना इंटरनेट चलता है, और चैनल की फ़्रीक्वेंसी बदलने पर अलर्ट देता है",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "ये नंबर पेज खुलने पर डेटा से ही निकाले जाते हैं (आख़िरी अपडेट:",
    ")، وليست مكتوبة يدويًا": "), हाथ से लिखे नहीं गए",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "यह पेज आख़िरी अपडेट से पुराने डेटा से बना है, और हम इसे आपके लिए अपने आप ताज़ा कर रहे हैं।",
    "ثبّت الصفحة على الشاشة": "पेज को अपनी स्क्रीन पर इंस्टॉल करें",
    "جاهزة تشتغل أوفلاين": "बिना इंटरनेट चलने को तैयार",
    "نتيجة البحث": "खोज के नतीजे",
    "القناة": "चैनल",
    "الاستقطاب": "पोलराइज़ेशन",
    "التشفير": "एन्क्रिप्शन",
    "الأقمار": "सैटेलाइट",
    "لم تجد قناتك؟": "अपना चैनल नहीं मिल रहा?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "ऊपर चैनल का नाम लिखें और आपको सैटेलाइट और फ़्रीक्वेंसी मिल जाएँगे। अगर बिल्कुल न हो, तो वह उस कैटलॉग में दर्ज नहीं है जिससे हम अपडेट करते हैं, ऐसा नए या स्थानीय चैनलों के साथ होता है।",
    "فهرس القنوات بالاسم العربي": "अरबी नाम से चैनल सूची",
    "دليل مصوّر لإضافة تردد على الرسيفر": "रिसीवर पर फ़्रीक्वेंसी जोड़ने की तस्वीरों वाली गाइड",
    "تنبيهات تغيّر التردد على جهازك": "आपके डिवाइस पर फ़्रीक्वेंसी बदलाव के अलर्ट",
    "بريدك الإلكتروني": "आपका ईमेल",
    "أضفني للقائمة": "मुझे सूची में जोड़ें",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "सिर्फ़ एक ईमेल, और हम तभी भेजते हैं जब कुछ ऐसा हो जो देखने लायक हो। आप कभी भी अपना ईमेल हटाने के लिए कह सकते हैं।",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Masar समूह से — उसकी सभी साइटों पर एक ही अकाउंट",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "चैनल का नाम लिखें… जैसे: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "चैनल खोजें",
    "القنوات": "चैनल",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv)। चैनल प्रसारण बदलते हैं तो फ़्रीक्वेंसी बदलती हैं, और हर बदलाव पर लिखी तारीख़ स्रोत में दर्ज तारीख़ है।",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), 3 दिसंबर 2026 को लिया गया। चैनल प्रसारण बदलते हैं तो फ़्रीक्वेंसी बदलती हैं, और हर फ़्रीक्वेंसी पर लिखी तारीख़ स्रोत में दर्ज आख़िरी बदलाव है, किसी अपने टेस्ट की तारीख़ नहीं।",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv)। चैनल प्रसारण बदलते हैं तो फ़्रीक्वेंसी बदलती हैं, और हर फ़्रीक्वेंसी पर लिखी तारीख़ स्रोत में दर्ज आख़िरी बदलाव है, किसी अपने टेस्ट की तारीख़ नहीं।",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": "। «साइट डेटा अपडेट» बताता है कि इस साइट का डेटा कब ताज़ा हुआ। हर फ़्रीक्वेंसी के पास की तारीख़ स्रोत में दर्ज आख़िरी बदलाव है, रिसेप्शन टेस्ट नहीं। गिनती कैटलॉग का माल दिखाती है और यह नहीं बताती कि हर चैनल अभी प्रसारित हो रहा है।",
    "تابع تغيّر التردد": "फ़्रीक्वेंसी बदलाव फ़ॉलो करें",
    "كل الترددات المسجّلة للقناة": "इस चैनल की सभी दर्ज फ़्रीक्वेंसी",
    "الحالة": "स्थिति",
    "محدّث حديثًا": "हाल में अपडेट",
    "قنوات على نفس التردد": "एक ही फ़्रीक्वेंसी पर चैनल",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "अपडेट तिथि स्रोत पर दर्ज आख़िरी बदलाव है, यह सबूत नहीं कि चैनल अभी प्रसारित हो रहा है।",
    "التنبيهات": "अलर्ट",
    "ترددات": "फ़्रीक्वेंसी",
    "🔒 مشفّرة": "🔒 एन्क्रिप्टेड",
    "نسخ": "कॉपी",
    "أبلغ أن التردد لا يعمل": "इस फ़्रीक्वेंसी के काम न करने की शिकायत करें",
    "رأسي V": "वर्टिकल V",
    "أفقي H": "हॉरिज़ॉन्टल H",
    "محتاج مراجعة": "जाँच चाहिए",
    "تاريخ غير مسجّل": "तिथि दर्ज नहीं",
    "آخر تحديث: غير مسجّل": "अपडेट: दर्ज नहीं",
    "فلترة": "फ़िल्टर",
    "التصنيف": "श्रेणी",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "इस फ़िल्टर से कोई चैनल नहीं मिला। कोई फ़िल्टर हटाएँ या खोज शब्द बदलें।",
    "كيف تضيف التردد إلى جهاز الاستقبال": "रीसीवर पर फ़्रीक्वेंसी कैसे जोड़ें",
    "أضف لقنواتي": "मेरे चैनल में जोड़ें",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "KingOfSat का फ़्रीक्वेंसी डेटा रोज़ अपडेट होता है (आख़िरी अपडेट:",
    ")، واللي اتغيّر بتلاقيه في": ")، और क्या बदला यह यहाँ है:",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": "। चैनल सूची और उसकी गिनती अभी भी मूल स्नैपशॉट से है।",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), स्रोत का आख़िरी अपडेट",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "। चैनल प्रसारण बदलते हैं तो फ़्रीक्वेंसी बदलती हैं, और हर फ़्रीक्वेंसी पर तिथि स्रोत पर दर्ज आख़िरी बदलाव है, किसी निजी जाँच की तिथि नहीं।",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "रिसीवर में Installation मेन्यू खोलें और मनचाहा सैटेलाइट चुनें (जैसे Nilesat)।",
    "اضغط إضافة تردد / Add TP.": "Add TP दबाएँ।",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "फ़्रीक्वेंसी पूरी लिखें: नंबर (जैसे 11727), पोलराइज़ेशन (H हॉरिज़ॉन्टल या V वर्टिकल) और सिंबल रेट (30000)।",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "प्रसारण मानक फ़्रीक्वेंसी से तय होता है, रिसीवर से नहीं: अगर फ़्रीक्वेंसी पर DVB-S2 8PSK लिखा है तो DVB-S2 और 8PSK चुनें, और अगर DVB-S QPSK लिखा है तो DVB-S और QPSK चुनें। ग़लत चुनाव से उस फ़्रीक्वेंसी पर स्कैन में कोई चैनल नहीं मिलेगा।",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Scan दबाएँ, और पूरा होने पर इस फ़्रीक्वेंसी के चैनल चैनल सूची में मिलेंगे।",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "आपके सहेजे गए चैनल यहाँ जाँच के लिए दिखते हैं, बिना स्वचालित अलर्ट।",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", और चैनल सूची व उसकी गिनती मूल स्नैपशॉट से है।",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), स्रोत का आख़िरी अपडेट",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", और चैनल सूची व गिनती मूल स्नैपशॉट से है। उसके बाद के बदलाव यहाँ हैं:"
  },
  id: {
    "الرئيسية": "Beranda",
    "آخر التغييرات": "Perubahan",
    "الدليل": "Panduan",
    "قنواتي": "Saluran saya",
    "قنواتي وآخر التغييرات": "Saluran saya dan perubahan terbaru",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Simpan saluran ke daftar Anda dan lihat perubahan frekuensi terbaru yang tercatat di sumber. Daftar ini hanya untuk dilihat di sini, dan tidak ada notifikasi otomatis yang dikirim.",
    "قنواتك": "Saluran Anda",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Belum ada saluran tersimpan. Tambahkan saluran dari halamannya dan saluran itu muncul di sini.",
    "افحص التغييرات الآن": "Periksa perubahan sekarang",
    "مزامنة قنواتي": "Sinkronkan saluran saya",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Yang terbaru tercatat di data sumber, dengan nilai lama, nilai baru, dan tanggalnya.",
    "إضافة إرسال": "Feed ditambahkan",
    "قديم:": "Lama:",
    "جديد:": "Baru:",
    "تغيير إرسال": "Perubahan feed",
    "يعرض هنا أحدث 20 تغييرات.": "20 perubahan terbaru ditampilkan di sini.",
    "سجل التغييرات الكامل (1045)": "Catatan perubahan lengkap (1045)",
    "المصدر:": "Sumber:",
    "كيف تضيف قناة؟": "Bagaimana menambahkan saluran?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Buka halaman saluran dan tekan «Tambahkan ke saluran saya». Saluran disimpan di daftar Anda agar frekuensinya bisa diperiksa di sini, dan tidak ada notifikasi otomatis yang dikirim darinya.",
    "البيانات من كتالوج": "Data dari katalog",
    "آخر تحديث للبيانات:": "Data situs diperbarui:",
    "كل الأقمار": "Semua satelit",
    "دليل الرسيفر": "Panduan receiver",
    "حسابك في كل المواقع": "Satu akun di semua situsnya",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Semua hak dilindungi. Menyalin situs ini, desainnya, atau datanya, atau menerbitkannya kembali, tidak diizinkan tanpa izin tertulis.",
    "آخر التغييرات على الترددات": "Perubahan frekuensi terbaru",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "200 frekuensi terbaru yang membawa saluran, diurutkan menurut perubahan terakhir yang tercatat di sumber, terbaru lebih dulu.",
    "آخر تحديث": "Terakhir diperbarui",
    "القمر": "Satelit",
    "التردد": "Frekuensi",
    "معدل الترميز": "Laju simbol",
    "النظام": "Sistem",
    "قنوات": "Saluran",
    "مفتوحة": "Gratis",
    "التفاصيل": "Detail",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "Tanggalnya adalah perubahan terakhir yang tercatat di sumber, bukan tanggal uji pribadi, dan bukan bukti frekuensi itu berfungsi sekarang.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Data situs diperbarui: 26 Desember 2026 ·",
    "تنبيهات الترددات": "Pemberitahuan frekuensi",
    "هذه الصفحة غير موجودة": "Halaman ini tidak ada",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Tautannya mungkin berubah, atau ada salah ketik di dalamnya.",
    "الرجوع لـنطاق": "Kembali ke Nitaq",
    "الترددات": "Frekuensi",
    "حاسبة توجيه الطبق": "Kalkulator arah antena",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Masukkan tempat Anda (atau pilih kota) dan pilih satelit, lalu lihat ke arah mana antena diputar, pada sudut berapa, dan bagaimana memutar LNB. Perhitungan berjalan di peramban Anda dan bekerja tanpa internet setelah kunjungan pertama.",
    "مدينة جاهزة (اختياري)": "Kota siap pakai (opsional)",
    "خط العرض (شمال +)": "Lintang (utara +)",
    "خط الطول (شرق +)": "Bujur (timur +)",
    "استخدم موقعي الحالي": "Pakai lokasi saya sekarang",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "Perhitungannya matematis pada bumi bulat: bisa berbeda satu atau dua derajat dari kenyataan karena medan dan ketinggian. Sudutnya dari utara sebenarnya, sedangkan kompas magnet membaca utara magnet.",
    "الاتجاه (من الشمال)": "Arah (dari utara)",
    "زاوية الارتفاع": "Sudut elevasi",
    "دوران الـLNB": "Putaran LNB",
    "المسافة للقمر": "Jarak ke satelit",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "Arah diukur dari utara searah jarum jam: 90° = timur, 180° = selatan, 270° = barat.",
    "كيف تستخدم الأرقام": "Cara memakai angka ini",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Setel antena ke arah yang ditunjukkan (dari utara, searah jarum jam), dan mulai dengan sudut elevasi ini.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Gerakkan antena perlahan di sekitar kedua sudut sampai ada sinyal di meter atau di layar receiver.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "Putar LNB sebesar sudut yang ditunjukkan: positif searah jarum jam saat Anda berdiri di belakang antena, negatif sebaliknya.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Pilih satu frekuensi dari halaman satelit dan setel halus sinyalnya, lalu jalankan blind scan pada satelit itu.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "Kalkulator ini bagian dari Nitaq — frekuensi saluran satelit. Angkanya dihitung dari koordinat Anda di peramban, dan tidak ada data yang diunggah.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Panduan bergambar: cara menambahkan frekuensi di receiver",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Lima langkah, tanpa perlu teknisi, dengan gambar untuk tiap langkah.",
    "سلك الكابل": "Kabel",
    "الرسيفر": "Receiver",
    "الطبق": "Antena",
    "الخطوات": "Langkah",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Pilih satelit dari daftar satelit di receiver. Kalau belum ada di daftar, tambahkan dulu dengan posisi orbitnya (misalnya: Nilesat 7°W).",
    "ادخل على": "Buka",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Masukkan frekuensi dan laju simbol persis seperti di kartu pada situs, lalu pilih polarisasi H atau V.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "Jenis transmisi berbeda antar frekuensi dan ditentukan oleh frekuensinya sendiri: kalau tertulis",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "pilih DVB-S2 dan 8PSK; kalau tertulis",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "pilih DVB-S dan QPSK. Pilihan yang salah membuat pencarian tidak menemukan saluran.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Tekan cari, dan setelah selesai saluran dari frekuensi itu muncul di daftar saluran.",
    "القائمة الرئيسية": "Menu utama",
    "التركيب": "Instalasi",
    "الإعدادات": "Pengaturan",
    "اختيار القمر": "Pilih satelit",
    "إضافة تردد": "Tambah frekuensi",
    "بحث": "Cari",
    "التردد الجديد": "Frekuensi baru",
    "الاستقطاب H/V": "Polarisasi H/V",
    "حفظ ثم بحث": "Simpan lalu cari",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "Jalur yang sama di sebagian besar receiver: Instalasi ← Pilih satelit ← Tambah frekuensi ← Cari. Namanya bisa sedikit berbeda antar perangkat.",
    "إذا لم توجد إشارة إطلاقًا": "Kalau sama sekali tidak ada sinyal",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Pastikan satelit yang dipilih di receiver sama dengan yang dituju antena.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Kalau semua frekuensi di satu satelit mati, masalahnya di antena, kabel, atau LNB, bukan di frekuensi.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Kalau hanya satu frekuensi yang mati, coba frekuensi lain di satelit yang sama, lalu laporkan frekuensi itu dari halamannya.",
    "أسئلة شائعة": "Pertanyaan yang sering muncul",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Kenapa saluran menampilkan «tidak ada sinyal» padahal frekuensinya benar?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Biasanya frekuensinya berubah, saluran pindah ke frekuensi lain, atau antena perlu penyetelan lebih halus. Coba frekuensi lain di satelit yang sama, dan kalau semua frekuensi mati berarti ada masalah di antena, kabel, atau LNB.",
    "ما الفرق بين DVB-S وDVB-S2؟": "Apa beda DVB-S dan DVB-S2?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "Keduanya standar siaran digital, tetapi DVB-S2 lebih baru dan membawa saluran HD serta kualitas lebih tinggi. Kalau frekuensi tertulis DVB-S2 pilih 8PSK, dan kalau DVB-S pilih QPSK.",
    "ما معنى H وV؟": "Apa arti H dan V?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H berarti polarisasi horizontal dan V vertikal. Dengan polarisasi yang salah saluran tidak akan muncul, walau frekuensi dan laju simbolnya benar.",
    "ما معدل الترميز (Symbol Rate)؟": "Apa itu laju simbol?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Angka yang menjelaskan laju data pada frekuensi, dan sebagian besar frekuensi satelit Arab adalah 27500. Harus dimasukkan persis seperti adanya.",
    "ما معنى علامة القفل على القناة؟": "Apa arti tanda gembok pada saluran?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Artinya saluran terenkripsi dan terbuka dengan langganan paketnya (seperti beIN atau OSN). Frekuensinya sendiri benar, tetapi siarannya perlu kartu atau langganan.",
    "كم مرة تتغيّر الترددات؟": "Seberapa sering frekuensi berubah?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Tidak ada jadwal tetap. Saluran mengganti frekuensi saat kontrak diperbarui atau siaran berpindah. Halaman ini diperbarui dari basis data KingOfSat, dan tanggal pembaruan terakhir tertulis di atas.",
    "دليل حسب نوع الرسيفر": "Panduan menurut merek receiver",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Nama menu berbeda antar perangkat, jadi yang paling akurat adalah kembali ke halaman pabrikan perangkat Anda. Berikut halaman resmi merek yang punya manual atau unduhan.",
    "مركز التحميل والأدلة": "Pusat unduhan dan manual",
    "الدعم والأدلة": "Dukungan dan manual",
    "الأسئلة الشائعة والأدلة": "Tanya jawab dan manual",
    "السوفتوير والأدلة": "Perangkat lunak dan manual",
    "الدعم والتحميل": "Dukungan dan unduhan",
    "الأدلة الرسمية": "Manual resmi",
    "تحميلات الرسيفرات": "Unduhan receiver",
    "السوفتوير": "Perangkat lunak",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Tautan ini membuka halaman pabrikan di luar situs. Tidak ada halaman untuk perangkat lain karena tidak ada manual resmi darinya, dan kalau receiver Anda tidak ada di daftar, pakai langkah umum di atas.",
    "مخطط الطبق والـ LNB والرسيفر": "Skema antena, LNB, dan receiver",
    "مسار القوائم في الرسيفر": "Jalur menu di receiver",
    "حاسبة الطبق": "Kalkulator antena",
    "ترددات القنوات الفضائية": "Frekuensi saluran satelit",
    "الكل": "Semua",
    "مشفّرة": "Terenkripsi",
    "انسخ التردد": "Salin frekuensi",
    "قناة مشفّرة": "Saluran terenkripsi",
    "الجودة": "Kualitas",
    "HD وأعلى": "HD ke atas",
    "عادية": "Biasa",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "Bekerja tanpa internet — halaman disimpan di perangkat Anda setelah kunjungan pertama, dan data Anda tetap pada Anda.",
    "أقمار": "Satelit",
    "قناة": "Saluran",
    "قناة مفتوحة": "Saluran gratis",
    "قناة HD حسب KingOfSat": "Saluran HD menurut KingOfSat",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Angka ini adalah hitungan di basis data, bukan bukti setiap saluran berfungsi. Tiap frekuensi membawa tanggal perubahan terakhir dari sumber, dan kalau tidak berfungsi di tempat Anda, Anda bisa melaporkannya.",
    "انظر آخر تغييرات الترددات": "Lihat perubahan frekuensi terbaru",
    "ما الذي يميّز نطاق": "Apa yang membuat Nitaq berbeda",
    "قناة و": "saluran dan",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "frekuensi di 5 satelit, dengan pencarian Arab yang mengerti nama walau ditulis bagaimana pun atau salah tulis",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Versi Inggris lengkap dengan data yang sama untuk siapa pun yang bekerja dengan satelit di luar negeri:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Kalkulator arah antena: arah, sudut elevasi, dan putaran LNB dari tempat Anda:",
    "افتح الحاسبة": "Buka kalkulator",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "Bekerja tanpa internet setelah kunjungan pertama, dengan pemberitahuan saat frekuensi saluran berubah",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Angka ini dihitung dari data itu sendiri saat halaman dibuka (pembaruan terakhir:",
    ")، وليست مكتوبة يدويًا": "), bukan ditulis manual",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Halaman ini dibangun dari data yang lebih lama dari pembaruan terakhir, dan kami menyegarkannya untuk Anda secara otomatis.",
    "ثبّت الصفحة على الشاشة": "Pasang halaman di layar Anda",
    "جاهزة تشتغل أوفلاين": "Siap bekerja tanpa internet",
    "نتيجة البحث": "Hasil pencarian",
    "القناة": "Saluran",
    "الاستقطاب": "Polarisasi",
    "التشفير": "Enkripsi",
    "الأقمار": "Satelit",
    "لم تجد قناتك؟": "Tidak menemukan saluran Anda?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Tulis nama saluran di atas dan Anda akan menemukan satelit serta frekuensinya. Kalau tidak ada sama sekali, saluran itu tidak tercatat di katalog yang kami perbarui, yang biasa terjadi pada saluran baru atau lokal.",
    "فهرس القنوات بالاسم العربي": "Indeks saluran menurut nama Arab",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Panduan bergambar untuk menambah frekuensi di receiver",
    "تنبيهات تغيّر التردد على جهازك": "Pemberitahuan perubahan frekuensi di perangkat Anda",
    "بريدك الإلكتروني": "Email Anda",
    "أضفني للقائمة": "Tambahkan saya ke daftar",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Satu email saja, dan kami kirim hanya kalau ada yang layak. Anda bisa minta email Anda dihapus kapan saja.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Dari grup Masar — satu akun di semua situsnya",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Tulis nama saluran… misalnya: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Cari saluran",
    "القنوات": "Saluran",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Frekuensi berubah saat saluran mengubah siarannya, dan tanggal pada tiap perubahan adalah tanggal yang tercatat di sumber.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), diambil pada 3 Desember 2026. Frekuensi berubah saat saluran mengubah siarannya, dan tanggal pada tiap frekuensi adalah perubahan terakhir yang tercatat di sumber, bukan tanggal uji pribadi.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Frekuensi berubah saat saluran mengubah siarannya, dan tanggal pada tiap frekuensi adalah perubahan terakhir yang tercatat di sumber, bukan tanggal uji pribadi.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Data situs diperbarui» menunjukkan kapan data situs ini disegarkan. Tanggal di samping tiap frekuensi adalah perubahan terakhir yang dicatat sumber, bukan uji penerimaan. Hitungannya mencerminkan isi katalog dan tidak memastikan setiap saluran sedang mengudara sekarang.",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "Antena mengarah ke satelit, LNB berada di titik fokus antena, dan kabel menuju receiver.",
    "تابع تغيّر التردد": "Ikuti perubahan frekuensi",
    "كل الترددات المسجّلة للقناة": "Semua frekuensi tercatat untuk kanal ini",
    "الحالة": "Status",
    "محدّث حديثًا": "Baru diperbarui",
    "قنوات على نفس التردد": "Kanal di frekuensi yang sama",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "Tanggal pembaruan adalah perubahan terakhir yang tercatat di sumber, bukan bukti kanal sedang mengudara sekarang.",
    "التنبيهات": "Peringatan",
    "ترددات": "Frekuensi",
    "🔒 مشفّرة": "🔒 Terenkripsi",
    "نسخ": "Salin",
    "أبلغ أن التردد لا يعمل": "Laporkan frekuensi ini tidak berfungsi",
    "رأسي V": "Vertikal V",
    "أفقي H": "Horizontal H",
    "محتاج مراجعة": "Perlu ditinjau",
    "تاريخ غير مسجّل": "Tanggal tidak tercatat",
    "آخر تحديث: غير مسجّل": "Diperbarui: tidak tercatat",
    "فلترة": "Filter",
    "التصنيف": "Kategori",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Tidak ada kanal yang cocok dengan filter ini. Coba hapus filter atau ubah kata pencarian.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Cara menambah frekuensi di receiver",
    "أضف لقنواتي": "Tambah ke kanal saya",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "Data frekuensi dari KingOfSat diperbarui setiap hari (pembaruan terakhir:",
    ")، واللي اتغيّر بتلاقيه في": "), dan apa yang berubah ada di",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". Daftar kanal dan jumlahnya masih dari cuplikan asli.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), pembaruan sumber terakhir",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Frekuensi berubah saat kanal menyesuaikan siaran, dan tanggal di setiap frekuensi adalah perubahan terakhir yang tercatat di sumber, bukan tanggal uji pribadi.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Buka menu Installation di receiver dan pilih satelit yang diinginkan (misalnya Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Tekan Add TP.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Masukkan frekuensi lengkap: angkanya (misalnya 11727), polarisasi (H horizontal atau V vertikal), dan laju simbol (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "Standar siaran ditentukan oleh frekuensinya, bukan receiver: jika frekuensi tertulis DVB-S2 8PSK pilih DVB-S2 dan 8PSK, dan jika DVB-S QPSK pilih DVB-S dan QPSK. Pilihan yang salah membuat pencarian tidak menemukan kanal di frekuensi itu.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Tekan Scan, dan setelah selesai kanal dari frekuensi ini muncul di daftar kanal.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Kanal tersimpan Anda tampil di sini untuk ditinjau, tanpa peringatan otomatis.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", dan daftar kanal serta jumlahnya berasal dari cuplikan asli.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), pembaruan sumber terakhir",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", dan daftar kanal serta jumlahnya berasal dari cuplikan asli. Perubahan setelahnya ada di"
  },
  tr: {
    "الرئيسية": "Ana sayfa",
    "آخر التغييرات": "Değişiklikler",
    "الدليل": "Kılavuz",
    "قنواتي": "Kanallarım",
    "قنواتي وآخر التغييرات": "Kanallarım ve son değişiklikler",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "Kanalları listenize kaydedin ve kaynakta kayıtlı en son frekans değişikliklerini görün. Liste burada bakmak içindir ve otomatik bildirim gönderilmez.",
    "قنواتك": "Kanallarınız",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "Kayıtlı kanal yok. Bir kanalı kendi sayfasından ekleyin, burada görünsün.",
    "افحص التغييرات الآن": "Değişiklikleri şimdi denetle",
    "مزامنة قنواتي": "Kanallarımı eşitle",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "Kaynak verisinde kayıtlı en son değer, eski değer, yeni değer ve tarihle birlikte.",
    "إضافة إرسال": "Feed eklendi",
    "قديم:": "Eski:",
    "جديد:": "Yeni:",
    "تغيير إرسال": "Feed değişti",
    "يعرض هنا أحدث 20 تغييرات.": "Burada en son 20 değişiklik gösterilir.",
    "سجل التغييرات الكامل (1045)": "Tam değişiklik kaydı (1045)",
    "المصدر:": "Kaynak:",
    "كيف تضيف قناة؟": "Kanal nasıl eklenir?",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "Kanalın sayfasını açın ve «Kanallarıma ekle»ye basın. Kanal listenize kaydedilir, böylece frekansını burada denetleyebilirsiniz; oradan otomatik bildirim gönderilmez.",
    "البيانات من كتالوج": "Veriler katalogdan",
    "آخر تحديث للبيانات:": "Site verileri güncellendi:",
    "كل الأقمار": "Tüm uydular",
    "دليل الرسيفر": "Uydu alıcı kılavuzu",
    "حسابك في كل المواقع": "Tüm sitelerde tek hesap",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — Tüm hakları saklıdır. Bu siteyi, tasarımını veya verilerini kopyalamak ya da yeniden yayımlamak yazılı izin olmadan yasaktır.",
    "آخر التغييرات على الترددات": "Son frekans değişiklikleri",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "Kanal taşıyan en yeni 200 frekans, kaynakta kayıtlı son değişikliğe göre sıralı, en yeni önce.",
    "آخر تحديث": "Son güncelleme",
    "القمر": "Uydu",
    "التردد": "Frekans",
    "معدل الترميز": "Sembol hızı",
    "النظام": "Sistem",
    "قنوات": "Kanal",
    "مفتوحة": "Şifresiz",
    "التفاصيل": "Ayrıntılar",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "Tarih, kaynakta kayıtlı son değişikliktir; kişisel bir testin tarihi değildir ve frekansın şu anda çalıştığının kanıtı değildir.",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "Site verileri güncellendi: 26 Aralık 2026 ·",
    "تنبيهات الترددات": "Frekans bildirimleri",
    "هذه الصفحة غير موجودة": "Bu sayfa yok",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "Bağlantı değişmiş olabilir ya da içinde bir yazım hatası var.",
    "الرجوع لـنطاق": "Nitaq'a dön",
    "الترددات": "Frekanslar",
    "حاسبة توجيه الطبق": "Çanak yönlendirme hesaplayıcısı",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "Yerinizi yazın (ya da bir şehir seçin) ve uyduyu seçin; çanağın hangi yöne, hangi açıyla çevrileceğini ve LNB'nin nasıl döndürüleceğini görün. Hesaplama tarayıcınızda yapılır ve ilk ziyaretten sonra internetsiz çalışır.",
    "مدينة جاهزة (اختياري)": "Hazır şehir (isteğe bağlı)",
    "خط العرض (شمال +)": "Enlem (kuzey +)",
    "خط الطول (شرق +)": "Boylam (doğu +)",
    "استخدم موقعي الحالي": "Şu anki konumumu kullan",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "Hesaplama küresel Dünya üzerinde matematikseldir: arazi ve yükseklik nedeniyle gerçekten bir iki derece farklı olabilir. Açı gerçek kuzeydendir; manyetik pusula ise manyetik kuzeyi okur.",
    "الاتجاه (من الشمال)": "Yön (kuzeyden)",
    "زاوية الارتفاع": "Yükseliş açısı",
    "دوران الـLNB": "LNB dönüşü",
    "المسافة للقمر": "Uyduya uzaklık",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "Yön kuzeyden saat yönünde ölçülür: 90° = doğu, 180° = güney, 270° = batı.",
    "كيف تستخدم الأرقام": "Sayılar nasıl kullanılır",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "Çanağı gösterilen yöne ayarlayın (kuzeyden, saat yönünde) ve bu yükseliş açısıyla başlayın.",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "Ölçü aletinde ya da alıcı ekranında sinyal bulana kadar çanağı iki açı çevresinde yavaşça hareket ettirin.",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "LNB'yi gösterilen açı kadar döndürün: çanağın arkasında dururken artı saat yönünde, eksi ters yönde.",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "Uydu sayfasından bir frekans seçin ve sinyali onun üzerinde ince ayarlayın, sonra uyduda kör tarama yapın.",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "Hesaplayıcı Nitaq'un bir parçasıdır — uydu kanal frekansları. Sayılar tarayıcıda koordinatlarınızdan hesaplanır ve hiçbir veri yüklenmez.",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "Resimli kılavuz: alıcınıza frekans nasıl eklenir",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "Beş adım, teknisyen gerekmeden, her adımı anlatan bir resimle.",
    "سلك الكابل": "Kablo",
    "الرسيفر": "Alıcı",
    "الطبق": "Çanak",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "Çanak uyduya bakar, LNB çanağın odağındadır ve kablo alıcıya gider.",
    "الخطوات": "Adımlar",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "Alıcıdaki uydu listesinden uyduyu seçin. Listede yoksa önce yörünge konumuyla ekleyin (örneğin: Nilesat 7°W).",
    "ادخل على": "Açın",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "Frekansı ve sembol hızını sitedeki kartta olduğu gibi girin ve H ya da V polarizasyonunu seçin.",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "Yayın türü frekanstan frekansa değişir ve frekansın kendisi belirler: yazıyorsa",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "DVB-S2 ve 8PSK seçin; yazıyorsa",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "DVB-S ve QPSK seçin. Yanlış seçim taramanın kanal bulmamasına yol açar.",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "Taramaya basın; bitince o frekansın kanallarını kanal listesinde bulursunuz.",
    "القائمة الرئيسية": "Ana menü",
    "التركيب": "Kurulum",
    "الإعدادات": "Ayarlar",
    "اختيار القمر": "Uydu seç",
    "إضافة تردد": "Frekans ekle",
    "بحث": "Tara",
    "التردد الجديد": "Yeni frekans",
    "الاستقطاب H/V": "Polarizasyon H/V",
    "حفظ ثم بحث": "Kaydet ve tara",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "Çoğu alıcıda aynı yol: Kurulum ← Uydu seç ← Frekans ekle ← Tara. Adlar cihazdan cihaza biraz değişebilir.",
    "إذا لم توجد إشارة إطلاقًا": "Hiç sinyal yoksa",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "Alıcıda seçilen uydunun, çanağın baktığı uyduyla aynı olduğundan emin olun.",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "Bir uydudaki bütün frekanslar çalışmıyorsa sorun çanakta, kabloda ya da LNB'de, frekansta değil.",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "Yalnızca bir frekans çalışmıyorsa aynı uydudaki başka bir frekansı deneyin, sonra o frekansı kendi sayfasından bildirin.",
    "أسئلة شائعة": "Sık sorulan sorular",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "Frekans doğru yazıldığı hâlde kanal neden «sinyal yok» diyor?",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "Genellikle frekans değişti, kanal başka bir frekansa geçti ya da çanağınız daha ince bir ayar istiyor. Aynı uydudaki başka bir frekansı deneyin; hepsi çalışmıyorsa çanak, kablo ya da LNB ile ilgili bir sorun var.",
    "ما الفرق بين DVB-S وDVB-S2؟": "DVB-S ile DVB-S2 arasındaki fark nedir?",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "İkisi de dijital yayın standardıdır ama DVB-S2 daha yenidir ve HD ile daha yüksek kaliteli kanalları taşır. Frekansta DVB-S2 yazıyorsa 8PSK, DVB-S yazıyorsa QPSK seçin.",
    "ما معنى H وV؟": "H ve V ne demek?",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H yatay polarizasyon, V dikey demektir. Polarizasyon yanlışsa frekans ve sembol hızı doğru olsa bile kanallar görünmez.",
    "ما معدل الترميز (Symbol Rate)؟": "Sembol hızı nedir?",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "Frekandaki veri hızını anlatan bir sayı; Arap uydularının çoğu frekansı 27500'dür. Tam olduğu gibi girilmelidir.",
    "ما معنى علامة القفل على القناة؟": "Kanaldaki kilit işareti ne anlama gelir?",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "Kanalın şifreli olduğunu ve paketin aboneliğiyle (beIN ya da OSN gibi) açıldığını gösterir. Frekansın kendisi doğrudur ama yayın için kart ya da abonelik gerekir.",
    "كم مرة تتغيّر الترددات؟": "Frekanslar ne sıklıkla değişir?",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "Sabit bir takvim yok. Kanallar sözleşmeler yenilenince ya da yayın taşınınca frekans değiştirir. Bu sayfa KingOfSat veritabanından güncellenir ve son güncelleme tarihi yukarıda yazılıdır.",
    "دليل حسب نوع الرسيفر": "Alıcı markasına göre kılavuz",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "Menü adları cihazdan cihaza değişir, bu yüzden en doğrusu cihazınızın üretici sayfasına dönmektir. Bunlar kılavuzu ya da indirmesi olan markaların resmî sayfalarıdır.",
    "مركز التحميل والأدلة": "İndirme ve kılavuz merkezi",
    "الدعم والأدلة": "Destek ve kılavuzlar",
    "الأسئلة الشائعة والأدلة": "Sık sorulanlar ve kılavuzlar",
    "السوفتوير والأدلة": "Yazılım ve kılavuzlar",
    "الدعم والتحميل": "Destek ve indirmeler",
    "الأدلة الرسمية": "Resmî kılavuzlar",
    "تحميلات الرسيفرات": "Alıcı indirmeleri",
    "السوفتوير": "Yazılım",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "Bu bağlantılar üreticinin sayfalarını site dışında açar. Başka cihazlar için sayfa yok çünkü onlardan resmî kılavuz yok; alıcınız listede değilse yukarıdaki genel adımları kullanın.",
    "مخطط الطبق والـ LNB والرسيفر": "Çanak, LNB ve alıcı şeması",
    "مسار القوائم في الرسيفر": "Alıcıdaki menü yolu",
    "حاسبة الطبق": "Çanak hesaplayıcısı",
    "ترددات القنوات الفضائية": "Uydu kanal frekansları",
    "الكل": "Tümü",
    "مشفّرة": "Şifreli",
    "انسخ التردد": "Frekansı kopyala",
    "قناة مشفّرة": "Şifreli kanal",
    "الجودة": "Kalite",
    "HD وأعلى": "HD ve üstü",
    "عادية": "Normal",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "İnternetsiz çalışır — sayfa ilk ziyaretten sonra cihazınıza kaydedilir ve verileriniz sizde kalır.",
    "أقمار": "Uydular",
    "قناة": "Kanal",
    "قناة مفتوحة": "Şifresiz kanal",
    "قناة HD حسب KingOfSat": "KingOfSat'e göre HD kanal",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "Bu sayılar veritabanındaki sayımlardır, her kanalın çalıştığının kanıtı değildir. Her frekansta kaynaktan gelen son değişiklik tarihi vardır; sizde çalışmıyorsa bildirebilirsiniz.",
    "انظر آخر تغييرات الترددات": "Son frekans değişikliklerini gör",
    "ما الذي يميّز نطاق": "Nitaq'u farklı kılan ne",
    "قناة و": "kanal ve",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "frekans, 5 uyduda, adı nasıl yazılırsa ya da yanlış yazılırsa yazılsın anlayan Arapça aramayla",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "Yurt dışında uydularla çalışanlar için aynı verilerle tam İngilizce sürüm:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "Çanak yönlendirme hesaplayıcısı: yerinizden yön, yükseliş açısı ve LNB dönüşü:",
    "افتح الحاسبة": "Hesaplayıcıyı aç",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "İlk ziyaretten sonra internetsiz çalışır, bir kanalın frekansı değişince bildirim verir",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "Bu sayılar sayfa açılırken verinin kendisinden hesaplanır (son güncelleme:",
    ")، وليست مكتوبة يدويًا": ", elle yazılmamıştır",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "Bu sayfa son güncellemeden daha eski verilerle kuruldu ve sizin için otomatik yenileniyor.",
    "ثبّت الصفحة على الشاشة": "Sayfayı ekranınıza kurun",
    "جاهزة تشتغل أوفلاين": "İnternetsiz çalışmaya hazır",
    "نتيجة البحث": "Arama sonuçları",
    "القناة": "Kanal",
    "الاستقطاب": "Polarizasyon",
    "التشفير": "Şifreleme",
    "الأقمار": "Uydular",
    "لم تجد قناتك؟": "Kanalınızı bulamıyor musunuz?",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "Yukarıya kanal adını yazın; uyduyu ve frekansı bulursunuz. Hiç yoksa güncellediğimiz katalogda kayıtlı değildir; bu yeni ya da yerel kanallarda olur.",
    "فهرس القنوات بالاسم العربي": "Arapça ada göre kanal dizini",
    "دليل مصوّر لإضافة تردد على الرسيفر": "Alıcınıza frekans eklemenin resimli kılavuzu",
    "تنبيهات تغيّر التردد على جهازك": "Cihazınızda frekans değişikliği bildirimleri",
    "بريدك الإلكتروني": "E-postanız",
    "أضفني للقائمة": "Beni listeye ekle",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "Tek e-posta, ve yalnızca değecek bir şey olduğunda yazarız. E-postanızın kaldırılmasını istediğiniz zaman isteyebilirsiniz.",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Masar grubundan — tüm sitelerinde tek hesap",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "Kanal adını yazın… örneğin: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "Kanal ara",
    "القنوات": "Kanal",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv). Kanallar yayınını değiştirdiğinde frekanslar değişir ve her değişiklikte yazılı tarih kaynakta kayıtlı tarihtir.",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv), 3 Aralık 2026'da alındı. Kanallar yayınını değiştirdiğinde frekanslar değişir ve her frekansta yazılı tarih kaynakta kayıtlı son değişikliktir, kişisel bir testin tarihi değildir.",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv). Kanallar yayınını değiştirdiğinde frekanslar değişir ve her frekansta yazılı tarih kaynakta kayıtlı son değişikliktir, kişisel bir testin tarihi değildir.",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «Site verileri güncellendi» bu sitenin verilerinin ne zaman yenilendiğini gösterir. Her frekansın yanındaki tarih kaynağın kaydettiği son değişikliktir, alım testi değildir. Sayılar katalogun içeriğini yansıtır ve her kanalın şu anda yayında olduğunu doğrulamaz.",
    "تابع تغيّر التردد": "Frekans değişimini takip et",
    "كل الترددات المسجّلة للقناة": "Bu kanal için kayıtlı tüm frekanslar",
    "الحالة": "Durum",
    "محدّث حديثًا": "Yakında güncellendi",
    "قنوات على نفس التردد": "Aynı frekanstaki kanallar",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "Güncelleme tarihi kaynakta kayıtlı son değişikliktir; kanalın şu anda yayında olduğunun kanıtı değildir.",
    "التنبيهات": "Uyarılar",
    "ترددات": "Frekanslar",
    "🔒 مشفّرة": "🔒 Şifreli",
    "نسخ": "Kopyala",
    "أبلغ أن التردد لا يعمل": "Bu frekansın çalışmadığını bildir",
    "رأسي V": "Dikey V",
    "أفقي H": "Yatay H",
    "محتاج مراجعة": "Kontrol gerekli",
    "تاريخ غير مسجّل": "Tarih kayıtlı değil",
    "آخر تحديث: غير مسجّل": "Güncelleme: kayıtlı değil",
    "فلترة": "Filtreler",
    "التصنيف": "Kategori",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "Bu filtreye uyan kanal yok. Bir filtreyi kaldırın veya arama kelimesini değiştirin.",
    "كيف تضيف التردد إلى جهاز الاستقبال": "Frekansı uydu alıcısına nasıl eklersiniz",
    "أضف لقنواتي": "Kanallarıma ekle",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "KingOfSat frekans verileri her gün güncellenir (son güncelleme:",
    ")، واللي اتغيّر بتلاقيه في": "), değişiklikler şurada:",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". Kanal listesi ve sayısı hâlâ özgün anlık görüntüden.",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv), son kaynak güncellemesi",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". Kanallar yayınını değiştirdiğinde frekanslar değişir; her frekanstaki tarih kaynakta kayıtlı son değişikliktir, kişisel test tarihi değildir.",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "Uydu alıcısında Installation menüsünü açın ve istediğiniz uyduyu seçin (örneğin Nilesat).",
    "اضغط إضافة تردد / Add TP.": "Add TP'ye basın.",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "Frekansı tam girin: numara (ör. 11727), polarizasyon (H yatay veya V dikey) ve sembol hızı (30000).",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "Yayın standardı alıcıya değil frekansa bağlıdır: frekansta DVB-S2 8PSK yazıyorsa DVB-S2 ve 8PSK seçin, DVB-S QPSK yazıyorsa DVB-S ve QPSK seçin. Yanlış seçim, taramanın o frekansta kanal bulmamasına yol açar.",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Scan'e basın; bitince bu frekansın kanallarını kanal listesinde bulacaksınız.",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "Kaydettiğiniz kanallar burada inceleme için görünür, otomatik uyarı olmaz.",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": ", kanal listesi ve sayısı özgün anlık görüntüden geliyor.",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv), son kaynak güncellemesi",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": ", kanal listesi ve sayısı özgün anlık görüntüden geliyor. Sonraki değişimler şurada:"
  },
  ur: {
    "الرئيسية": "ہوم",
    "آخر التغييرات": "تبدیلیاں",
    "الدليل": "گائیڈ",
    "قنواتي": "میرے چینل",
    "قنواتي وآخر التغييرات": "میرے چینل اور تازہ تبدیلیاں",
    "احفظ القنوات في قائمتك، واعرض أحدث تغييرات التردد المسجّلة في المصدر. القائمة للمراجعة هنا، ولا ترسل إشعارات تلقائية.": "چینل اپنی فہرست میں محفوظ کریں اور ماخذ میں درج تازہ فریکوئنسی تبدیلیاں دیکھیں۔ فہرست یہاں دیکھنے کے لیے ہے، اور کوئی خودکار اطلاع نہیں بھیجی جاتی۔",
    "قنواتك": "آپ کے چینل",
    "لا قنوات محفوظة. أضف قناة من صفحتها لتظهر هنا.": "کوئی محفوظ چینل نہیں۔ کسی چینل کو اس کے صفحے سے شامل کریں تو وہ یہاں دکھے گا۔",
    "افحص التغييرات الآن": "ابھی تبدیلیاں دیکھیں",
    "مزامنة قنواتي": "میرے چینل ہم آہنگ کریں",
    "أحدث ما سُجّل في بيانات المصدر، مع القيمة القديمة والجديدة والتاريخ.": "ماخذ ڈیٹا میں تازہ ترین درج، پرانی قدر، نئی قدر اور تاریخ کے ساتھ۔",
    "إضافة إرسال": "فیڈ شامل",
    "قديم:": "پہلے:",
    "جديد:": "اب:",
    "تغيير إرسال": "فیڈ تبدیل",
    "يعرض هنا أحدث 20 تغييرات.": "یہاں تازہ 20 تبدیلیاں دکھتی ہیں۔",
    "سجل التغييرات الكامل (1045)": "تبدیلیوں کا پورا ریکارڈ (1045)",
    "المصدر:": "ماخذ:",
    "كيف تضيف قناة؟": "چینل کیسے شامل کریں؟",
    "افتح صفحة القناة واضغط «أضف لقنواتي». القناة تُحفظ في قائمتك لتراجع ترددها هنا، ولا تُرسل منها إشعارات تلقائية.": "چینل کا صفحہ کھولیں اور «میرے چینل میں شامل کریں» دبائیں۔ چینل آپ کی فہرست میں محفوظ ہوتا ہے تاکہ آپ یہاں اس کی فریکوئنسی دیکھ سکیں، اور اس سے کوئی خودکار اطلاع نہیں بھیجی جاتی۔",
    "البيانات من كتالوج": "ڈیٹا کیٹلاگ سے",
    "آخر تحديث للبيانات:": "سائٹ ڈیٹا اپ ڈیٹ:",
    "كل الأقمار": "تمام سیٹلائٹ",
    "دليل الرسيفر": "ریسیور گائیڈ",
    "حسابك في كل المواقع": "تمام سائٹوں پر ایک اکاؤنٹ",
    "© 2026 نطاق · Nitaq — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.": "© 2026 Nitaq — جملہ حقوق محفوظ ہیں۔ تحریری اجازت کے بغیر اس سائٹ، اس کے ڈیزائن یا اس کے ڈیٹا کی کاپی کرنا یا دوبارہ شائع کرنا منع ہے۔",
    "آخر التغييرات على الترددات": "تازہ فریکوئنسی تبدیلیاں",
    "أحدث 200 تردد فيها قنوات، مرتّبة بتاريخ آخر تعديل مسجّل عند المصدر من الأحدث للأقدم.": "چینل والی 200 تازہ ترین فریکوئنسیاں، ماخذ میں درج آخری تبدیلی کے مطابق ترتیب میں، نئی پہلے۔",
    "آخر تحديث": "آخری اپ ڈیٹ",
    "القمر": "سیٹلائٹ",
    "التردد": "فریکوئنسی",
    "معدل الترميز": "سمبل ریٹ",
    "النظام": "سسٹم",
    "قنوات": "چینل",
    "مفتوحة": "مفت",
    "التفاصيل": "تفصیل",
    "التاريخ هو تاريخ آخر تعديل مسجّل عند المصدر، لا تاريخ تجربة شخصية، وليس دليلًا على أن التردد يعمل الآن.": "تاریخ ماخذ میں درج آخری تبدیلی ہے، کسی ذاتی ٹیسٹ کی تاریخ نہیں، اور اس بات کا ثبوت نہیں کہ فریکوئنسی ابھی چل رہی ہے۔",
    "تاريخ تحديث بيانات الموقع: 26 ديسمبر 2026 ·": "سائٹ ڈیٹا اپ ڈیٹ: 26 دسمبر 2026 ·",
    "تنبيهات الترددات": "فریکوئنسی اطلاعات",
    "هذه الصفحة غير موجودة": "یہ صفحہ موجود نہیں",
    "يمكن الرابط اتغيّر أو فيه خطأ في الكتابة.": "لنک بدل گیا ہو یا اس میں کوئی حرف غلط ہو۔",
    "الرجوع لـنطاق": "Nitaq پر واپس",
    "الترددات": "فریکوئنسیاں",
    "حاسبة توجيه الطبق": "ڈش سمت کیلکولیٹر",
    "اكتب مكانك (أو اختر مدينة) واختر القمر، لتعرف أي اتجاه تدير الطبق وبأي زاوية، وكيف تدير الـLNB. الحساب في المتصفح، ويعمل بلا إنترنت بعد أول زيارة.": "اپنی جگہ لکھیں (یا کوئی شہر چنیں) اور سیٹلائٹ چنیں، اور دیکھیں ڈش کس طرف گھمانی ہے، کس زاویے پر، اور LNB کیسے گھمانا ہے۔ حساب آپ کے براؤزر میں ہوتا ہے اور پہلی بار کھولنے کے بعد بغیر انٹرنیٹ چلتا ہے۔",
    "مدينة جاهزة (اختياري)": "تیار شہر (اختیاری)",
    "خط العرض (شمال +)": "عرض بلد (شمال +)",
    "خط الطول (شرق +)": "طول بلد (مشرق +)",
    "استخدم موقعي الحالي": "میری موجودہ جگہ استعمال کریں",
    "الحساب رياضي على شكل الأرض الكروي: ممكن يفرق عن الواقع درجة أو اتنين بسبب التضاريس وارتفاع المكان. الزاوية من الشمال الحقيقي، والكباس المغناطيسي بيقرا الشمال المغناطيسي.": "حساب گول زمین پر ریاضیاتی ہے: زمین کی اونچ نیچ اور بلندی کی وجہ سے یہ حقیقت سے ایک دو درجے مختلف ہو سکتا ہے۔ زاویہ حقیقی شمال سے ہے، اور مقناطیسی قطب نما مقناطیسی شمال پڑھتا ہے۔",
    "الاتجاه (من الشمال)": "سمت (شمال سے)",
    "زاوية الارتفاع": "بلندی کا زاویہ",
    "دوران الـLNB": "LNB گھماؤ",
    "المسافة للقمر": "سیٹلائٹ سے فاصلہ",
    "الاتجاه بيتقاس من الشمال مع عقارب الساعة: 90° = الشرق، 180° = الجنوب، 270° = الغرب.": "سمت شمال سے گھڑی کی سمت ناپی جاتی ہے: 90° = مشرق، 180° = جنوب، 270° = مغرب۔",
    "كيف تستخدم الأرقام": "ان نمبروں کو کیسے استعمال کریں",
    "اضبط الطبق على الاتجاه المكتوب (من الشمال، مع عقارب الساعة)، وابدأ بزاوية الارتفاع هذه.": "ڈش کو دکھائی گئی سمت پر رکھیں (شمال سے، گھڑی کی سمت)، اور اسی بلندی کے زاویے سے شروع کریں۔",
    "حرّك الطبق ببطء حوالين الزاويتين لحد ما تلاقي إشارة على جهاز القياس أو على شاشة الرسيفر.": "ڈش کو دونوں زاویوں کے آس پاس آہستہ آہستہ گھمائیں جب تک میٹر یا ریسیور کی سکرین پر سگنل نہ ملے۔",
    "لف الـLNB بالزاوية المكتوبة: الموجب مع عقارب الساعة وإنت واقف ورا الطبق، والسالب عكسها.": "LNB کو دکھائے گئے زاویے سے گھمائیں: ڈش کے پیچھے کھڑے ہو کر مثبت گھڑی کی سمت، منفی اُلٹی سمت۔",
    "اختار تردد من صفحة القمر واضبط عليه الإشارة، وبعدها اعمل بحث أعمى على القمر.": "سیٹلائٹ کے صفحے سے ایک فریکوئنسی چنیں اور اس پر سگنل باریک بینی سے سیٹ کریں، پھر سیٹلائٹ پر بلائنڈ اسکین چلائیں۔",
    "الحاسبة جزء من نطاق — ترددات القنوات. الأرقام محسوبة من إحداثياتك في المتصفح، ومفيش أي بيانات بتترفع.": "کیلکولیٹر Nitaq کا حصہ ہے — سیٹلائٹ چینل فریکوئنسی۔ نمبر آپ کے نقاط سے براؤزر میں نکالے جاتے ہیں، اور کوئی ڈیٹا اپ لوڈ نہیں ہوتا۔",
    "دليل مصوّر: كيف تضيف ترددًا على جهاز الاستقبال": "تصویری گائیڈ: ریسیور پر فریکوئنسی کیسے شامل کریں",
    "خمس خطوات، من غير ما تحتاج فني، ومع كل خطوة صورة توضّحها.": "پانچ قدم، کسی ٹیکنیشن کی ضرورت نہیں، اور ہر قدم کی تصویر۔",
    "سلك الكابل": "کیبل",
    "الرسيفر": "ریسیور",
    "الطبق": "ڈش",
    "الطبق موجّه على القمر، والـ LNB في بؤرة الطبق، والكابل رايح للرسيفر.": "ڈش سیٹلائٹ کی طرف ہے، LNB ڈش کے فوکس پر ہے، اور کیبل ریسیور تک جاتی ہے۔",
    "الخطوات": "قدم",
    "اختر القمر من قائمة الأقمار في جهاز الاستقبال. فإن لم يكن القمر في القائمة، أضفه أولًا بزاوية المدار (مثال: نايل سات 7° غرب).": "ریسیور کی سیٹلائٹ فہرست سے سیٹلائٹ چنیں۔ اگر فہرست میں نہیں ہے تو پہلے اسے اس کی مدار کی پوزیشن سے شامل کریں (مثلاً: Nilesat 7°W)۔",
    "ادخل على": "کھولیں",
    "إضافة تردد / Add TP": "Add TP",
    "اكتب التردد ومعدل الترميز كما هما في البطاقة على الموقع، واختر الاستقطاب H أو V.": "فریکوئنسی اور سمبل ریٹ ٹھیک ویسے ہی لکھیں جیسے سائٹ کے کارڈ پر ہیں، اور پولرائزیشن H یا V چنیں۔",
    "نوع البث بيختلف من تردد لتردد، وبيتحدد من التردد نفسه: لو مكتوب": "ٹرانسمیشن کی قسم ہر فریکوئنسی پر مختلف ہوتی ہے اور فریکوئنسی سے ہی طے ہوتی ہے: اگر لکھا ہو",
    "اختر DVB-S2 و8PSK، ولو مكتوب": "تو DVB-S2 اور 8PSK چنیں؛ اگر لکھا ہو",
    "اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات.": "تو DVB-S اور QPSK چنیں۔ غلط انتخاب سے اسکین کو کوئی چینل نہیں ملے گا۔",
    "اضغط بحث، وبعد ما يخلص هتلاقي قنوات التردد في قائمة القنوات.": "اسکین دبائیں، اور ختم ہونے پر اس فریکوئنسی کے چینل چینل فہرست میں ملیں گے۔",
    "القائمة الرئيسية": "مین مینو",
    "التركيب": "انسٹالیشن",
    "الإعدادات": "سیٹنگز",
    "اختيار القمر": "سیٹلائٹ چنیں",
    "إضافة تردد": "فریکوئنسی شامل کریں",
    "بحث": "اسکین",
    "التردد الجديد": "نئی فریکوئنسی",
    "الاستقطاب H/V": "پولرائزیشن H/V",
    "حفظ ثم بحث": "محفوظ کریں پھر اسکین",
    "نفس المسار في أغلب الرسيفرات: التركيب ← اختيار القمر ← إضافة تردد ← بحث. الأسماء ممكن تختلف شوية من جهاز لجهاز.": "زیادہ تر ریسیورز پر یہی راستہ: انسٹالیشن ← سیٹلائٹ چنیں ← فریکوئنسی شامل کریں ← اسکین۔ نام ہر ڈیوائس پر تھوڑے مختلف ہو سکتے ہیں۔",
    "إذا لم توجد إشارة إطلاقًا": "اگر بالکل سگنل نہ ہو",
    "التأكد من أن القمر المختار في الرسيفر هو نفسه القمر الذي عليه الطبق.": "یقینی بنائیں کہ ریسیور میں چنا سیٹلائٹ وہی ہے جس کی طرف ڈش ہے۔",
    "إذا توقفت كل الترددات على قمر واحد، فالمشكلة في الطبق أو السلك أو الـ LNB، لا في التردد.": "اگر ایک سیٹلائٹ کی ساری فریکوئنسیاں بند ہوں تو مسئلہ ڈش، کیبل یا LNB میں ہے، فریکوئنسی میں نہیں۔",
    "إذا كان تردد واحد فقط متوقفًا، فجرّب ترددًا آخر من القمر نفسه، ثم أبلِغ عن التردد من صفحته.": "اگر صرف ایک فریکوئنسی بند ہے تو اسی سیٹلائٹ کی دوسری فریکوئنسی آزمائیں، پھر اس فریکوئنسی کی شکایت اس کے صفحے سے کریں۔",
    "أسئلة شائعة": "اکثر پوچھے جانے والے سوال",
    "لماذا تقول القناة «لا توجد إشارة» والتردد مكتوب بشكل صحيح؟": "فریکوئنسی صحیح لکھی ہے پھر بھی چینل «سگنل نہیں» کیوں کہتا ہے؟",
    "غالبًا تغيّر التردد أو نقلت القناة إلى تردد آخر، أو يحتاج طبقك إلى ضبط أدق. جرّب ترددًا آخر من القمر نفسه، وإن كانت كل الترددات متوقفة فالمشكلة في الطبق أو السلك أو الـLNB.": "عام طور پر فریکوئنسی بدل گئی ہے، چینل دوسری فریکوئنسی پر چلا گیا ہے، یا ڈش کو مزید باریک ایڈجسٹمنٹ چاہیے۔ اسی سیٹلائٹ کی دوسری فریکوئنسی آزمائیں، اور اگر سب بند ہوں تو ڈش، کیبل یا LNB میں مسئلہ ہے۔",
    "ما الفرق بين DVB-S وDVB-S2؟": "DVB-S اور DVB-S2 میں کیا فرق ہے؟",
    "كلاهما معيار بث رقمي، لكن DVB-S2 أحدث ويحمل قنوات HD وأعلى جودة. إن كان التردد مكتوبًا عليه DVB-S2 فاختر 8PSK، وإن كان DVB-S فاختر QPSK.": "دونوں ڈیجیٹل نشریاتی معیار ہیں، مگر DVB-S2 نیا ہے اور HD اور بہتر کوالٹی کے چینل لے جاتا ہے۔ فریکوئنسی پر DVB-S2 لکھا ہو تو 8PSK چنیں، اور DVB-S لکھا ہو تو QPSK۔",
    "ما معنى H وV؟": "H اور V کا کیا مطلب ہے؟",
    "H يعني استقطابًا أفقيًا وV رأسيًا. وإذا كان الاستقطاب خاطئًا فلن تظهر القنوات، حتى لو كان التردد ومعدل الترميز صحيحين.": "H کا مطلب افقی پولرائزیشن اور V کا عمودی۔ غلط پولرائزیشن پر چینل ظاہر نہیں ہوں گے، چاہے فریکوئنسی اور سمبل ریٹ صحیح ہوں۔",
    "ما معدل الترميز (Symbol Rate)؟": "سمبل ریٹ کیا ہے؟",
    "رقم يوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار 27500. ويجب كتابته كما هو بالضبط.": "ایک نمبر جو فریکوئنسی پر ڈیٹا کی رفتار بتاتا ہے، اور عربی سیٹلائٹ کی زیادہ تر فریکوئنسیاں 27500 ہیں۔ اسے بالکل ویسے ہی لکھنا ہوتا ہے۔",
    "ما معنى علامة القفل على القناة؟": "چینل پر تالے کا نشان کیا مطلب رکھتا ہے؟",
    "تعني أن القناة مشفّرة وتُفتح باشتراك من الباقة (مثل beIN أو OSN). التردد نفسه صحيح، لكن البث يحتاج بطاقة أو اشتراكًا.": "اس کا مطلب چینل خفیہ ہے اور پیکج کی رکنیت (جیسے beIN یا OSN) سے کھلتا ہے۔ فریکوئنسی خود صحیح ہے، مگر نشریات کے لیے کارڈ یا رکنیت چاہیے۔",
    "كم مرة تتغيّر الترددات؟": "فریکوئنسیاں کتنی بار بدلتی ہیں؟",
    "لا موعد ثابت. تغيّر القنوات تردداتها مع تجديد العقود أو نقل البث. وتُحدَّث هذه الصفحة من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب أعلاه.": "کوئی مقررہ شیڈول نہیں۔ چینل معاہدے نئے ہونے یا نشریات منتقل ہونے پر فریکوئنسی بدلتے ہیں۔ یہ صفحہ KingOfSat ڈیٹا بیس سے اپ ڈیٹ ہوتا ہے، اور آخری اپ ڈیٹ کی تاریخ اوپر لکھی ہے۔",
    "دليل حسب نوع الرسيفر": "ریسیور برانڈ کے مطابق گائیڈ",
    "تختلف أسماء القوائم من جهاز إلى آخر، والأدق أن ترجع إلى صفحة الشركة المصنّعة لجهازك. وهذه صفحات رسمية للشركات التي لديها دليل أو تحميل متاح.": "مینو کے نام ہر ڈیوائس پر مختلف ہوتے ہیں، اس لیے سب سے درست یہ ہے کہ اپنے ڈیوائس کے بنانے والے کے صفحے پر جائیں۔ نیچے اُن برانڈز کے سرکاری صفحے ہیں جن کا مینوئل یا ڈاؤن لوڈ دستیاب ہے۔",
    "مركز التحميل والأدلة": "ڈاؤن لوڈ اور مینوئل مرکز",
    "الدعم والأدلة": "سپورٹ اور مینوئل",
    "الأسئلة الشائعة والأدلة": "سوال جواب اور مینوئل",
    "السوفتوير والأدلة": "سافٹ ویئر اور مینوئل",
    "الدعم والتحميل": "سپورٹ اور ڈاؤن لوڈ",
    "الأدلة الرسمية": "سرکاری مینوئل",
    "تحميلات الرسيفرات": "ریسیور ڈاؤن لوڈ",
    "السوفتوير": "سافٹ ویئر",
    "تفتح هذه الروابط صفحات الشركة المصنّعة خارج الموقع. ولا توجد صفحات لأجهزة أخرى لأنه لا يتوفر لها دليل رسمي، وإن لم يكن جهازك في القائمة فاستخدم الخطوات العامة أعلاه.": "یہ لنک سائٹ سے باہر بنانے والے کے صفحے کھولتے ہیں۔ دوسرے ڈیوائس کے صفحے نہیں ہیں کیونکہ اُن کا سرکاری مینوئل دستیاب نہیں، اور اگر آپ کا ریسیور فہرست میں نہیں تو اوپر کے عام قدم استعمال کریں۔",
    "مخطط الطبق والـ LNB والرسيفر": "ڈش، LNB اور ریسیور کا خاکہ",
    "مسار القوائم في الرسيفر": "ریسیور میں مینو کا راستہ",
    "حاسبة الطبق": "ڈش کیلکولیٹر",
    "ترددات القنوات الفضائية": "سیٹلائٹ چینل فریکوئنسی",
    "الكل": "سب",
    "مشفّرة": "خفیہ",
    "انسخ التردد": "فریکوئنسی کاپی کریں",
    "قناة مشفّرة": "انکرپٹڈ چینل",
    "الجودة": "کوالٹی",
    "HD وأعلى": "HD اور اوپر",
    "عادية": "عام",
    "يعمل دون إنترنت — وتُخزَّن الصفحة على جهازك بعد أول زيارة، وبياناتك لديك.": "بغیر انٹرنیٹ چلتا ہے — صفحہ پہلی بار کھولنے کے بعد آپ کے ڈیوائس پر محفوظ ہوتا ہے، اور آپ کا ڈیٹا آپ کے پاس رہتا ہے۔",
    "أقمار": "سیٹلائٹ",
    "قناة": "چینل",
    "قناة مفتوحة": "مفت چینل",
    "قناة HD حسب KingOfSat": "KingOfSat کے مطابق HD چینل",
    "هذه الأرقام عدد ما في القاعدة، وليست دليلًا على أن كل قناة تعمل. ولكل تردد تاريخ آخر تعديل من المصدر، وإن لم يعمل لديك فيمكنك الإبلاغ عنه.": "یہ نمبر ڈیٹا بیس کی گنتی ہیں، اس بات کا ثبوت نہیں کہ ہر چینل چل رہا ہے۔ ہر فریکوئنسی پر ماخذ سے آخری تبدیلی کی تاریخ ہے، اور اگر آپ کے ہاں نہ چلے تو آپ شکایت کر سکتے ہیں۔",
    "انظر آخر تغييرات الترددات": "تازہ فریکوئنسی تبدیلیاں دیکھیں",
    "ما الذي يميّز نطاق": "Nitaq میں کیا مختلف ہے",
    "قناة و": "چینل اور",
    "تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط": "فریکوئنسیاں، 5 سیٹلائٹ پر، عربی تلاش کے ساتھ جو نام جیسے بھی لکھا یا غلط لکھا ہو سمجھ لیتی ہے",
    "نسخة إنجليزية كاملة على البيانات نفسها لكل من يعمل مع الأقمار خارج المنطقة:": "بیرون ملک سیٹلائٹ پر کام کرنے والوں کے لیے اسی ڈیٹا پر پورا انگریزی نسخہ:",
    "حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك:": "ڈش سمت کیلکولیٹر: آپ کی جگہ سے سمت، بلندی کا زاویہ اور LNB گھماؤ:",
    "افتح الحاسبة": "کیلکولیٹر کھولیں",
    "يعمل دون إنترنت بعد أول زيارة، وفيه تنبيهات عند تغيّر تردد قناة": "پہلی بار کھولنے کے بعد بغیر انٹرنیٹ چلتا ہے، اور چینل کی فریکوئنسی بدلنے پر اطلاع دیتا ہے",
    "تُحتسب هذه الأرقام من البيانات نفسها عند فتح الصفحة (آخر تحديث:": "یہ نمبر صفحہ کھلنے پر ڈیٹا سے ہی نکالے جاتے ہیں (آخری اپ ڈیٹ:",
    ")، وليست مكتوبة يدويًا": "), ہاتھ سے لکھے نہیں گئے",
    "هذه الصفحة مبنية على بيانات أقدم من آخر تحديث، ونحدّثها لك تلقائيًا.": "یہ صفحہ آخری اپ ڈیٹ سے پرانے ڈیٹا سے بنا ہے، اور ہم اسے آپ کے لیے خودکار طور پر تازہ کر رہے ہیں۔",
    "ثبّت الصفحة على الشاشة": "صفحہ اپنی سکرین پر نصب کریں",
    "جاهزة تشتغل أوفلاين": "بغیر انٹرنیٹ چلنے کے لیے تیار",
    "نتيجة البحث": "تلاش کے نتائج",
    "القناة": "چینل",
    "الاستقطاب": "پولرائزیشن",
    "التشفير": "خفیہ کاری",
    "الأقمار": "سیٹلائٹ",
    "لم تجد قناتك؟": "اپنا چینل نہیں مل رہا؟",
    "اكتب اسم القناة أعلاه لتجد القمر والتردد. وإن لم تكن موجودة إطلاقًا فهي غير مسجلة في الكتالوج الذي نحدّث منه، وهذا يحدث مع القنوات الجديدة أو المحلية.": "اوپر چینل کا نام لکھیں اور آپ کو سیٹلائٹ اور فریکوئنسی مل جائے گی۔ اگر بالکل نہ ہو تو وہ اُس کیٹلاگ میں درج نہیں جس سے ہم اپ ڈیٹ کرتے ہیں، ایسا نئے یا مقامی چینل کے ساتھ ہوتا ہے۔",
    "فهرس القنوات بالاسم العربي": "عربی نام سے چینل فہرست",
    "دليل مصوّر لإضافة تردد على الرسيفر": "ریسیور پر فریکوئنسی شامل کرنے کی تصویری گائیڈ",
    "تنبيهات تغيّر التردد على جهازك": "آپ کے ڈیوائس پر فریکوئنسی تبدیلی کی اطلاعات",
    "بريدك الإلكتروني": "آپ کا ای میل",
    "أضفني للقائمة": "مجھے فہرست میں شامل کریں",
    "بريد واحد فقط، ونرسل عندما يوجد ما يستحق. ويمكنك طلب إزالة بريدك في أي وقت.": "صرف ایک ای میل، اور ہم تبھی لکھتے ہیں جب کوئی چیز دیکھنے کے لائق ہو۔ آپ کسی بھی وقت اپنا ای میل ہٹانے کو کہہ سکتے ہیں۔",
    "من مجموعة مسار — حساب واحد على كل مواقعها": "Masar گروپ سے — اس کی تمام سائٹوں پر ایک اکاؤنٹ",
    "اكتب اسم القناة… مثال: MBC، الجزيرة، beIN": "چینل کا نام لکھیں… مثلاً: MBC, Al Jazeera, beIN",
    "ابحث عن قناة": "چینل تلاش کریں",
    "القنوات": "چینل",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تغيير هو التاريخ المسجّل عند المصدر.": "(en.kingofsat.tv)۔ چینل نشریات بدلتے ہیں تو فریکوئنسیاں بدلتی ہیں، اور ہر تبدیلی پر لکھی تاریخ ماخذ میں درج تاریخ ہے۔",
    "(en.kingofsat.tv)، مأخوذة بتاريخ 3 ديسمبر 2026. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv)، 3 دسمبر 2026 کو لیا گیا۔ چینل نشریات بدلتے ہیں تو فریکوئنسیاں بدلتی ہیں، اور ہر فریکوئنسی پر لکھی تاریخ ماخذ میں درج آخری تبدیلی ہے، کسی ذاتی ٹیسٹ کی تاریخ نہیں۔",
    "(en.kingofsat.tv). تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": "(en.kingofsat.tv)۔ چینل نشریات بدلتے ہیں تو فریکوئنسیاں بدلتی ہیں، اور ہر فریکوئنسی پر لکھی تاریخ ماخذ میں درج آخری تبدیلی ہے، کسی ذاتی ٹیسٹ کی تاریخ نہیں۔",
    ". «تاريخ تحديث بيانات الموقع» يوضح موعد تحديث بيانات هذا الموقع. التاريخ بجانب كل تردد هو آخر تعديل سجّله المصدر، وليس اختبار استقبال. الأعداد تعكس محتوى الكتالوج، ولا تؤكد أن كل قناة تبث الآن.": ". «سائٹ ڈیٹا اپ ڈیٹ» بتاتا ہے کہ اس سائٹ کا ڈیٹا کب تازہ ہوا۔ ہر فریکوئنسی کے ساتھ تاریخ ماخذ کی درج آخری تبدیلی ہے، وصولی کا ٹیسٹ نہیں۔ گنتی کیٹلاگ کا مواد بتاتی ہے اور یہ نہیں کہ ہر چینل ابھی نشر ہو رہا ہے۔",
    "تابع تغيّر التردد": "فریکوئنسی تبدیلی کی پیروی کریں",
    "كل الترددات المسجّلة للقناة": "اس چینل کی تمام درج فریکوئنسیاں",
    "الحالة": "حالت",
    "محدّث حديثًا": "حال ہی میں اپ ڈیٹ",
    "قنوات على نفس التردد": "اسی فریکوئنسی پر چینلز",
    "تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن.": "اپ ڈیٹ کی تاریخ ماخذ پر درج آخری تبدیلی ہے، یہ ثبوت نہیں کہ چینل ابھی نشر ہو رہا ہے۔",
    "التنبيهات": "انتباہات",
    "ترددات": "فریکوئنسیاں",
    "🔒 مشفّرة": "🔒 خفیہ",
    "نسخ": "نقل کریں",
    "أبلغ أن التردد لا يعمل": "اطلاع دیں کہ یہ فریکوئنسی کام نہیں کر رہی",
    "رأسي V": "عمودی V",
    "أفقي H": "افقی H",
    "محتاج مراجعة": "نظرثانی درکار",
    "تاريخ غير مسجّل": "تاریخ درج نہیں",
    "آخر تحديث: غير مسجّل": "اپ ڈیٹ: درج نہیں",
    "فلترة": "فلٹر",
    "التصنيف": "زمرہ",
    "لا قناة مطابقة لهذا الفلتر. جرّب إزالة فلتر أو تغيير كلمة البحث.": "اس فلٹر سے کوئی چینل نہیں ملا۔ کوئی فلٹر ہٹائیں یا تلاش کا لفظ بدلیں۔",
    "كيف تضيف التردد إلى جهاز الاستقبال": "ریسیور پر فریکوئنسی کیسے شامل کریں",
    "أضف لقنواتي": "میرے چینلز میں شامل کریں",
    "بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث:": "KingOfSat کا فریکوئنسی ڈیٹا روزانہ اپ ڈیٹ ہوتا ہے (آخری اپ ڈیٹ:",
    ")، واللي اتغيّر بتلاقيه في": "، اور کیا بدلا وہ یہاں ہے:",
    ". قائمة القنوات نفسها وعددها ما زالا من لقطة الصفحة الأصلية.": ". چینل فہرست اور اس کی گنتی ابھی بھی اصل اسنیپ شاٹ سے ہے۔",
    " (en.kingofsat.tv)، آخر تحديث للمصدر": " (en.kingofsat.tv)، ماخذ کی آخری اپ ڈیٹ",
    ". تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.": ". چینلز نشریات بدلتے ہیں تو فریکوئنسیاں بدلتی ہیں، اور ہر فریکوئنسی پر تاریخ ماخذ پر درج آخری تبدیلی ہے، کسی ذاتی جانچ کی تاریخ نہیں۔",
    "افتح قائمة التركيب / Installation في الرسيفر، واختر القمر الذي تريده (مثلًا نايل سات).": "ریسیور میں Installation مینو کھولیں اور مطلوبہ سیٹلائٹ منتخب کریں (مثلاً Nilesat)۔",
    "اضغط إضافة تردد / Add TP.": "Add TP دبائیں۔",
    "اكتب التردد بالكامل: الرقم (مثل 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).": "فریکوئنسی پوری لکھیں: نمبر (مثلاً 11727)، پولرائزیشن (H افقی یا V عمودی) اور سمبل ریٹ (30000)۔",
    "يُحدَّد نوع البث من التردد نفسه لا من جهاز الاستقبال: لو التردد مكتوب DVB-S2 8PSK اختر DVB-S2 و8PSK، ولو مكتوب DVB-S QPSK اختر DVB-S وQPSK. الاختيار الخاطئ يجعل البحث لا يجد قنوات على هذا التردد.": "نشریاتی معیار فریکوئنسی سے طے ہوتا ہے، ریسیور سے نہیں: اگر فریکوئنسی پر DVB-S2 8PSK لکھا ہو تو DVB-S2 اور 8PSK چنیں، اور DVB-S QPSK لکھا ہو تو DVB-S اور QPSK چنیں۔ غلط انتخاب سے اس فریکوئنسی پر اسکین میں کوئی چینل نہیں ملے گا۔",
    "اضغط بحث / Scan، وبعد انتهائه تجد قنوات هذا التردد في قائمة القنوات.": "Scan دبائیں، اور مکمل ہونے پر اس فریکوئنسی کے چینل چینل فہرست میں ملیں گے۔",
    "قنواتك المحفوظة بتظهر هنا للمراجعة، من غير إشعار تلقائي.": "آپ کے محفوظ چینل یہاں جائزے کے لیے دکھتے ہیں، بغیر خودکار انتباہ۔",
    ")، وقايمة القنوات وعددها من لقطة الصفحة الأصلية.": "، اور چینل فہرست و گنتی اصل اسنیپ شاٹ سے ہے۔",
    "(en.kingofsat.tv)، آخر تحديث للمصدر": "(en.kingofsat.tv)، ماخذ کی آخری اپ ڈیٹ",
    "), وقائمة القنوات وعددها من لقطة الصفحة الأصلية. والتغييرات التي حدثت بعد ذلك في": "، اور چینل فہرست و گنتی اصل اسنیپ شاٹ سے ہے۔ اس کے بعد کی تبدیلیاں یہاں ہیں:"
  }
};
window.CF_T = function(ar, lang){ var c = window.CF_CAT[(lang||'ar')]; return (c && c[ar]) || ar; };
window.CF_RTL = function(lang){ return lang === 'ar' || lang === 'ur'; };

/* قوالب الأرقام: الجمل اللي بتتحسب من البيانات (عدد قنوات/ترددات/مفتوحة)
   ما ينفعش تبقى مفاتيح كتالوج، فبتتحوّل هنا بقواعد بسيطة والأرقام تفضل زي ما هي. */
window.CF_FMT = {
  en: [
    [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' channels · ' + m[2] + ' frequencies'; }],
    [/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' FTA · ' + m[2] + ' HD'; }],
    [/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/, function(m){ return m[1] + ' frequencies and ' + m[2] + ' channels across ' + m[3] + ' satellites: ' + m[4]; }],
    [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' channels · ' + m[2] + ' frequencies · site data updated: ' + m[3]; }]
  ],
  fr: [
    [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' chaînes · ' + m[2] + ' fréquences'; }],
    [/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' en clair · ' + m[2] + ' HD'; }],
    [/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/, function(m){ return m[1] + ' fréquences et ' + m[2] + ' chaînes sur ' + m[3] + ' satellites : ' + m[4]; }],
    [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' chaînes · ' + m[2] + ' fréquences · données mises à jour : ' + m[3]; }]
  ]
};
/* يرجّع الترجمة الجاهزة أو null لو مفيش قاعدة مطابقة. */
window.CF_FMT_APPLY = function(txt, lang){
  var rules = window.CF_FMT[lang];
  if (!rules) return null;
  for (var i=0;i<rules.length;i++){ var m = txt.match(rules[i][0]); if (m) return rules[i][1](m); }
  return null;
};

/* أسماء الأقمار والاتجاهات: لاتينية في كل اللغات غير العربية، بنفس الشكل اللي
   في مسارات اللغات النظيفة مثل /en/ (Nilesat / Badr / Hotbird / Turksat / Eutelsat 8 · 7°W · 26°E).
   البراند «تردد» بيفضل عربي. */
(function(){
  var N = [['نايل سات','Nilesat'],['هوت بيرد','Hotbird'],['يوتلسات 8','Eutelsat 8'],['تركسات','Turksat'],['بدر','Badr']];
  function lat(s){
    for (var i=0;i<N.length;i++) s = s.split(N[i][0]).join(N[i][1]);
    return s.replace(/(\d+(?:\.\d+)?)°\s*غرب/g,'$1°W').replace(/(\d+(?:\.\d+)?)°\s*شرق/g,'$1°E')
            .replace(/°\s*غرب/g,'°W').replace(/°\s*شرق/g,'°E')
            .replace(/(\d+(?:\.\d+)?)°\s*شمال/g,'$1°N').replace(/(\d+(?:\.\d+)?)°\s*جنوب/g,'$1°S');
  }
  window.CF_SATLATIN = lat;
  var old = window.CF_FMT_APPLY;
  var AND = {en:'and', fr:'et', es:'y', de:'und', pt:'e', ru:'и', zh:'和', hi:'और', id:'dan', tr:'ve', ur:'اور'};
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    if (/^(نايل سات|هوت بيرد|يوتلسات 8|تركسات|بدر)\s+[\d.]+°\s*(شرق|غرب)$/.test(txt)) return lat(txt);
    if (/^(نايل سات|هوت بيرد|يوتلسات 8|تركسات|بدر)°\s*(شرق|غرب)$/.test(txt)) return lat(txt);
    var sum = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
    if (sum){
      var names = sum[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
      var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' ' + (AND[lang]||'and') + ' ' + names[names.length-1] : names.join('');
      if (lang === 'fr') return sum[1] + ' fréquences et ' + sum[2] + ' chaînes sur ' + sum[3] + ' satellites : ' + list + '.';
      if (lang === 'en') return sum[1] + ' frequencies and ' + sum[2] + ' channels across ' + sum[3] + ' satellites: ' + list + '.';
      return null;
    }
    var v = old ? old(txt, lang) : null;
    return v ? lat(v) : null;
  };
  (window.CF_LANGS || []).forEach(function(l){
    if (l === 'ar') return;
    var c = window.CF_CAT[l]; if (!c) return;
    for (var i=0;i<N.length;i++) if (!c[N[i][0]]) c[N[i][0]] = N[i][1];
  });
})();

/* قواعد الإسباني: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.es = F.es || [];
  F.es.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' canales · ' + m[2] + ' frecuencias'; }]);
  F.es.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' en abierto · ' + m[2] + ' HD'; }]);
  F.es.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' canales · ' + m[2] + ' frecuencias · datos actualizados: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'es'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' y ' + names[names.length-1] : names.join('');
        return s[1] + ' frecuencias y ' + s[2] + ' canales en ' + s[3] + ' satélites: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الألماني: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.de = F.de || [];
  F.de.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' Sender · ' + m[2] + ' Frequenzen'; }]);
  F.de.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' Free-TV · ' + m[2] + ' HD'; }]);
  F.de.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' Sender · ' + m[2] + ' Frequenzen · Seitendaten aktualisiert: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'de'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' und ' + names[names.length-1] : names.join('');
        return s[1] + ' Frequenzen und ' + s[2] + ' Sender auf ' + s[3] + ' Satelliten: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد البرتغالي: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.pt = F.pt || [];
  F.pt.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' canais · ' + m[2] + ' frequências'; }]);
  F.pt.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' em aberto · ' + m[2] + ' HD'; }]);
  F.pt.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' canais · ' + m[2] + ' frequências · dados atualizados: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'pt'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' e ' + names[names.length-1] : names.join('');
        return s[1] + ' frequências e ' + s[2] + ' canais em ' + s[3] + ' satélites: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الروسي: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.ru = F.ru || [];
  F.ru.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' каналов · ' + m[2] + ' частот'; }]);
  F.ru.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' открытых · ' + m[2] + ' HD'; }]);
  F.ru.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' каналов · ' + m[2] + ' частот · данные обновлены: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ru'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' и ' + names[names.length-1] : names.join('');
        return s[1] + ' частот и ' + s[2] + ' каналов на ' + s[3] + ' спутниках: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الصيني: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.zh = F.zh || [];
  F.zh.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' 个频道 · ' + m[2] + ' 个频率'; }]);
  F.zh.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' 个免费 · ' + m[2] + ' 个高清'; }]);
  F.zh.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' 个频道 · ' + m[2] + ' 个频率 · 数据更新于 ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'zh'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.join('、');
        return s[1] + ' 个频率和 ' + s[2] + ' 个频道，覆盖 ' + s[3] + ' 颗卫星：' + list + '。';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الهندي: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.hi = F.hi || [];
  F.hi.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' चैनल · ' + m[2] + ' फ़्रीक्वेंसी'; }]);
  F.hi.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' फ्री · ' + m[2] + ' HD'; }]);
  F.hi.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' चैनल · ' + m[2] + ' फ़्रीक्वेंसी · साइट डेटा अपडेट: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'hi'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' और ' + names[names.length-1] : names.join('');
        return s[1] + ' फ़्रीक्वेंसी और ' + s[2] + ' चैनल, ' + s[3] + ' सैटेलाइट पर: ' + list + '।';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الإندونيسي: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.id = F.id || [];
  F.id.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' saluran · ' + m[2] + ' frekuensi'; }]);
  F.id.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' gratis · ' + m[2] + ' HD'; }]);
  F.id.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' saluran · ' + m[2] + ' frekuensi · data situs diperbarui: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'id'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' dan ' + names[names.length-1] : names.join('');
        return s[1] + ' frekuensi dan ' + s[2] + ' saluran di ' + s[3] + ' satelit: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد التركي: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.tr = F.tr || [];
  F.tr.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' kanal · ' + m[2] + ' frekans'; }]);
  F.tr.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' şifresiz · ' + m[2] + ' HD'; }]);
  F.tr.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' kanal · ' + m[2] + ' frekans · site verileri güncellendi: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'tr'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join(', ') + ' ve ' + names[names.length-1] : names.join('');
        return s[1] + ' frekans ve ' + s[2] + ' kanal, ' + s[3] + ' uyduda: ' + list + '.';
      }
    }
    return prev(txt, lang);
  };
})();

/* قواعد الأردو: الأرقام والملخص */
(function(){
  var F = window.CF_FMT;
  F.ur = F.ur || [];
  F.ur.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' چینل · ' + m[2] + ' فریکوئنسی'; }]);
  F.ur.push([/^([\d.,\u00A0\u202F]+) مفتوحة · ([\d.,\u00A0\u202F]+) HD$/, function(m){ return m[1] + ' مفتوح · ' + m[2] + ' HD'; }]);
  F.ur.push([/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){ return m[1] + ' چینل · ' + m[2] + ' فریکوئنسی · سائٹ ڈیٹا اپ ڈیٹ: ' + m[3]; }]);
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ur'){
      var s = txt.match(/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/);
      if (s){
        var lat = window.CF_SATLATIN || function(x){return x;};
        var names = s[4].replace(/\.$/,'').split(/[،]\s*|\s+و/).filter(function(x){return x.trim();}).map(function(x){return lat(x.trim());});
        var list = names.length > 1 ? names.slice(0,-1).join('، ') + ' اور ' + names[names.length-1] : names.join('');
        return s[1] + ' فریکوئنسی اور ' + s[2] + ' چینل، ' + s[3] + ' سیٹلائٹ پر: ' + list + '۔';
      }
    }
    return prev(txt, lang);
  };
})();

/* التواريخ وجُمل المصدر: الصفحات اللي بتبني محتواها من البيانات (التغييرات والتنبيهات)
   فيها تواريخ عربية زي «25 ديسمبر 2026» مش موجودة في الكتالوج، فبتتحوّل هنا. */
(function(){
  var M = {
    en:['January','February','March','April','May','June','July','August','September','October','November','December'],
    fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],
    es:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
    de:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
    pt:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],
    ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
    zh:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
    hi:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],
    id:['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],
    tr:['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],
    ur:['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر']
  };
  var AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  function monthIndex(name){
    for (var i=0;i<AR_MONTHS.length;i++) if (AR_MONTHS[i] === name) return i;
    return -1;
  }
  function fmtDate(d, m, y, lang){
    var name = (M[lang]||M.en)[m];
    if (lang === 'zh') return y + '年' + name + d + '日';
    if (lang === 'de') return d + '. ' + name + ' ' + y;
    if (lang === 'pt') return d + ' de ' + name + ' de ' + y;
    if (lang === 'fr') return d + ' ' + name + ' ' + y;
    return d + ' ' + name + ' ' + y;
  }
  /* يستبدل أي تاريخ عربي جوه نص بأي لغة. */
  function dateSwap(s, lang){
    if (!s) return s;
    return s.replace(/(\d{1,2})\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+(\d{4})/g, function(all, d, mo, y){
      var i = monthIndex(mo);
      return i < 0 ? all : fmtDate(d, i, y, lang);
    });
  }
  window.CF_DATESWAP = dateSwap;
  window.CF_MONTHS = M;
  var UPD = {en:'site data updated: ', fr:'données mises à jour : ', es:'datos actualizados: ', de:'Daten aktualisiert: ', pt:'dados atualizados: ', ru:'данные обновлены: ', zh:'数据更新于 ', hi:'साइट डेटा अपडेट: ', id:'data situs diperbarui: ', tr:'site verisi güncellendi: ', ur:'سائٹ ڈیٹا اپ ڈیٹ: '};
  function srcLine(a, b, lang){
    var t = {
      en:'Source date: {a} · detected {b} · Source:',
      fr:'Date de la source : {a} · détecté le {b} · Source :',
      es:'Fecha de la fuente: {a} · detectado el {b} · Fuente:',
      de:'Quelldatum: {a} · erkannt am {b} · Quelle:',
      pt:'Data da fonte: {a} · detetado em {b} · Fonte:',
      ru:'Дата источника: {a} · обнаружено {b} · Источник:',
      zh:'来源日期：{a} · 发现于 {b} · 来源：',
      hi:'स्रोत तिथि: {a} · पता चला {b} · स्रोत:',
      id:'Tanggal sumber: {a} · terdeteksi {b} · Sumber:',
      tr:'Kaynak tarihi: {a} · bulunma {b} · Kaynak:',
      ur:'ماخذ تاریخ: {a} · دریافت {b} · ماخذ:'
    }[lang];
    if (!t) return null;
    return t.replace('{a}', a).replace('{b}', b);
  }
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var lat = window.CF_SATLATIN || function(x){return x;};
    var t = txt.replace(/\s+$/,'').replace(/\s+·$/,' ·');
    var trail = txt.slice(t.length);
    /* لافتة مركّبة: قمر + اتجاه · تردد */
    if (/^(نايل سات|هوت بيرد|يوتلسات 8|تركسات|بدر)\s*[\d.]+°\s*(شرق|غرب)\s*·/.test(t)) return lat(t) + trail;
    /* تاريخ لوحده */
    if (/^\d{1,2}\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+\d{4}$/.test(t)) return dateSwap(t, lang) + trail;
    /* آخر تحديث للبيانات */
    var u = t.match(/^آخر تحديث للبيانات:\s*(.+?)\s*·?$/);
    if (u && UPD[lang]) return UPD[lang] + dateSwap(u[1], lang) + (t.slice(-1)==='·' ? ' ·' : '') + trail;
    /* تاريخ المصدر · اكتُشف في · المصدر */
    var s = t.match(/^تاريخ المصدر:\s*(.+?)\s*·\s*اكتُشف في\s*(.+?)\s*·\s*المصدر:$/);
    if (s){ var line = srcLine(dateSwap(s[1],lang), dateSwap(s[2],lang), lang); if (line) return line + trail; }
    var v = prev ? prev(txt, lang) : null;
    if (v) return dateSwap(v, lang);
    /* نص مختلط: أي تاريخ عربي جوه جملة اتحوّل */
    if (/\d{1,2}\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+\d{4}/.test(txt)) return dateSwap(txt, lang);
    return null;
  };
})();

/* مطابقة الكتالوج بتتجاهل التاريخ: جُمَل فيها تاريخ بتتغيّر كل يوم، فبنطابقها بعد
   ما نشيل التاريخ، وبنحطّ تاريخ الصفحة نفسه مترجم مكانه. */
(function(){
  var AR_DATE = /(\d{1,2})\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+(\d{4})/;
  var AR_G = /(\d{1,2})\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+(\d{4})/g;
  function norm(s){ return s.replace(AR_G, '{D}'); }
  var idx = {};
  function indexFor(lang){
    if (idx[lang]) return idx[lang];
    var c = window.CF_CAT[lang] || {};
    var m = {};
    for (var k in c){ if (AR_DATE.test(k)){ var n = norm(k); if (!(n in m)) m[n] = k; } }
    idx[lang] = m;
    return m;
  }
  function transplant(src, val, lang){
    var nd = src.match(AR_G) || [];
    var i = 0;
    var out = val.replace(AR_G, function(all){
      var d = nd[i++] || all;
      return window.CF_DATESWAP ? window.CF_DATESWAP(d, lang) : d;
    });
    if (i < nd.length){
      var mon = (window.CF_MONTHS || {})[lang] || [];
      if (mon.length){
        var esc = mon.map(function(x){ return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }).join('|');
        var re = new RegExp('(\\d{1,2})[.,]?\\s*(?:de\\s+|\\.\\s*)?(?:' + esc + ')[,\\s]*(?:de\\s+)?(\\d{4})','g');
        out = out.replace(re, function(){
          var d = nd[i++] || null;
          return d ? window.CF_DATESWAP(d, lang) : arguments[0];
        });
      }
    }
    return out;
  }
  function look(src, lang){
    if (!lang || lang === 'ar' || !AR_DATE.test(src)) return null;
    var hit = indexFor(lang)[norm(src)];
    if (!hit) return null;
    var val = window.CF_CAT[lang][hit];
    if (!val || val === hit) return null;
    return transplant(src, val, lang);
  }
  function dynamicCount(src, lang){
    var m = src.match(/^(.*\()([0-9٠-٩۰-۹,٬٫]+)\)$/);
    if (!m || !lang || lang === 'ar') return null;
    var normalized = src.replace(/[0-9٠-٩۰-۹,٬٫]+(?=\))/, '{N}');
    var catalog = window.CF_CAT[lang] || {};
    for (var key in catalog){
      if (!/\([0-9٠-٩۰-۹,٬٫]+\)$/.test(key)) continue;
      if (key.replace(/[0-9٠-٩۰-۹,٬٫]+(?=\))/, '{N}') !== normalized) continue;
      var translated = catalog[key];
      if (!translated || translated === key) return null;
      return translated.replace(/[0-9٠-٩۰-۹,٬٫]+(?=\))/, m[2]);
    }
    return null;
  }
  var baseT = window.CF_T;
  window.CF_T = function(ar, lang){
    var v = baseT(ar, lang);
    if (v !== ar || !lang || lang === 'ar') return v;
    var l = look(ar, lang) || dynamicCount(ar, lang);
    return l || v;
  };
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    var dynamic = dynamicCount(t, lang);
    if (dynamic) return dynamic + trail;
    var m = t.match(/^تاريخ تحديث بيانات الموقع:\s*(.+?)\s*·?$/);
    if (m){
      var v = prev ? prev('آخر تحديث للبيانات: ' + m[1], lang) : null;
      if (v) return v + (t.slice(-1)==='·' ? ' ·' : '') + trail;
    }
    var c = look(t, lang);
    if (c) return c + trail;
    var r = prev ? prev(txt, lang) : null;
    if (r) return r;
    return null;
  };
})();

/* عناوين فيها اسم القناة أو القمر: «تردد 2M Monde» و«ترددات نايل سات 7° غرب» —
   الاسم بيفضل زي ما هو (والقمر بيتحوّل لاتيني)، والكلمة حواليه بتتترجم. */
(function(){
  var PRE = {en:'Frequency of ', fr:'Fréquence de ', es:'Frecuencia de ', de:'Frequenz von ', pt:'Frequência de ',
             ru:'Частота ', zh:'频率 ', hi:'की फ़्रीक्वेंसी ', id:'Frekuensi ', tr:'frekansı', ur:'کی فریکوئنسی'};
  var FREQ = {en:'Frequencies ', fr:'Fréquences ', es:'Frecuencias ', de:' Frequenzen', pt:'Frequências ',
              ru:'Частоты ', zh:' 频率', hi:' की फ़्रीक्वेंसी', id:'Frekuensi ', tr:' frekansları', ur:' کی فریکوئنسیاں'};
  var SUF = {zh:1, hi:1, ur:1, tr:1, de:1};
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar' || !PRE[lang]) return prev ? prev(txt, lang) : null;
    var lat = window.CF_SATLATIN || function(x){return x;};
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    var m = t.match(/^تردد ([^\u0600-\u06FF]+)$/);
    if (m){
      var nm = lat(m[1].trim());
      if (SUF[lang]) return nm + ' ' + PRE[lang].trim() + trail;
      return PRE[lang] + nm + trail;
    }
    var s = t.match(/^ترددات (.+)$/);
    if (s && (!/[\u0600-\u06FF]/.test(s[1]) || /^(نايل سات|هوت بيرد|يوتلسات 8|تركسات|بدر)/.test(s[1]))){
      var nm2 = lat(s[1].trim());
      if (SUF[lang]) return nm2 + FREQ[lang] + trail;
      return FREQ[lang].trim() + ' ' + nm2 + trail;
    }
    return prev ? prev(txt, lang) : null;
  };
})();

/* قوالب صفحات الأقمار: «آخر تحديث: <تاريخ>»، «عرض 567»، «تفاصيل الترددات (83 تردد)»،
   و«تردد اتحدّث خلال 7 أيام». */
(function(){
  var UPD = {en:'Updated: ', fr:'Mise à jour : ', es:'Actualizado: ', de:'Aktualisiert: ', pt:'Atualizado: ',
             ru:'Обновлено: ', zh:'更新：', hi:'अपडेट: ', id:'Diperbarui: ', tr:'Güncelleme: ', ur:'اپ ڈیٹ: '};
  var SHOW = {en:'Showing {n}', fr:'{n} affichées', es:'Mostrando {n}', de:'{n} angezeigt', pt:'A mostrar {n}',
              ru:'Показано {n}', zh:'显示 {n}', hi:'{n} दिखा रहे हैं', id:'Menampilkan {n}', tr:'{n} gösteriliyor', ur:'{n} دکھا رہے ہیں'};
  var DET = {en:'Frequency details ({n} frequencies) — symbol rate, FEC and system',
             fr:'Détails des fréquences ({n} fréquences) — débit symbole, FEC et système',
             es:'Detalles de las frecuencias ({n} frecuencias) — tasa de símbolos, FEC y sistema',
             de:'Frequenzdetails ({n} Frequenzen) — Symbolrate, FEC und System',
             pt:'Detalhes das frequências ({n} frequências) — taxa de símbolos, FEC e sistema',
             ru:'Подробности частот ({n} частот) — символьная скорость, FEC и система',
             zh:'频率详情（{n} 个频率）— 符号率、FEC 和系统',
             hi:'फ़्रीक्वेंसी विवरण ({n} फ़्रीक्वेंसी) — सिंबल रेट, FEC और सिस्टम',
             id:'Detail frekuensi ({n} frekuensi) — laju simbol, FEC dan sistem',
             tr:'Frekans ayrıntıları ({n} frekans) — sembol hızı, FEC ve sistem',
             ur:'فریکوئنسی تفصیلات ({n} فریکوئنسی) — سمبل ریٹ، FEC اور نظام'};
  var RECENT = {en:'Frequencies updated within 7 days', fr:'Fréquences mises à jour sous 7 jours',
                es:'Frecuencias actualizadas en 7 días', de:'Frequenzen in 7 Tagen aktualisiert',
                pt:'Frequências atualizadas em 7 dias', ru:'Частоты, обновлённые за 7 дней',
                zh:'7 天内更新的频率', hi:'7 दिनों में अपडेट फ़्रीक्वेंसी', id:'Frekuensi diperbarui dalam 7 hari',
                tr:'7 gün içinde güncellenen frekanslar', ur:'7 دن میں اپ ڈیٹ فریکوئنسیاں'};
  var NOTE = {en:'The update date is the last change recorded at the source, not proof that the channel is broadcasting right now. These numbers are the catalogue count.',
              fr:"La date de mise à jour est la dernière modification enregistrée à la source, pas une preuve que la chaîne émet en ce moment. Ces chiffres correspondent au catalogue.",
              es:'La fecha de actualización es el último cambio registrado en la fuente, no una prueba de que el canal emita ahora. Estas cifras son las del catálogo.',
              de:'Das Aktualisierungsdatum ist die zuletzt an der Quelle erfasste Änderung, kein Beweis, dass der Sender gerade sendet. Diese Zahlen sind der Katalogstand.',
              pt:'A data de atualização é a última alteração registada na fonte, não uma prova de que o canal esteja a emitir agora. Estes números são os do catálogo.',
              ru:'Дата обновления — это последнее изменение, зафиксированное у источника, а не доказательство, что канал вещает сейчас. Эти числа отражают каталог.',
              zh:'更新日期是来源记录的最后一次改动，并不代表该频道此刻正在播出。这些数字来自目录。',
              hi:'अपडेट तिथि स्रोत पर दर्ज आख़िरी बदलाव है, यह सबूत नहीं कि चैनल अभी प्रसारित हो रहा है। ये संख्याएँ कैटलॉग की हैं।',
              id:'Tanggal pembaruan adalah perubahan terakhir yang tercatat di sumber, bukan bukti kanal sedang mengudara sekarang. Angka ini berasal dari katalog.',
              tr:'Güncelleme tarihi kaynakta kayıtlı son değişikliktir; kanalın şu anda yayında olduğunun kanıtı değildir. Bu sayılar katalogdan gelir.',
              ur:'اپ ڈیٹ کی تاریخ ماخذ پر درج آخری تبدیلی ہے، یہ ثبوت نہیں کہ چینل ابھی نشر ہو رہا ہے۔ یہ اعداد کیٹلاگ کے ہیں۔'};
  var PRESS = {en:'Press', fr:'Appuyez sur', es:'Pulsa', de:'Drücke', pt:'Carrega em', ru:'Нажмите', zh:'按', hi:'दबाएँ', id:'Tekan', tr:'Basın', ur:'دبائیں'};
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    var m;
    if (UPD[lang] && (m = t.match(/^آخر تحديث: (.+)$/)) && /\d{1,2}\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s+\d{4}/.test(m[1])){
      return UPD[lang] + (window.CF_DATESWAP ? window.CF_DATESWAP(m[1], lang) : m[1]) + trail;
    }
    if (SHOW[lang] && (m = t.match(/^عرض ([\d.,\u00A0\u202F]+)$/))) return SHOW[lang].replace('{n}', m[1]) + trail;
    if (DET[lang] && (m = t.match(/^تفاصيل الترددات \((\d+) تردد\) — معدل الترميز و FEC والنظام$/))) return DET[lang].replace('{n}', m[1]) + trail;
    if (RECENT[lang] && t === 'تردد اتحدّث خلال 7 أيام') return RECENT[lang] + trail;
    if (NOTE[lang] && t === 'تاريخ التحديث هو تاريخ آخر تعديل مسجّل عند المصدر، وليس دليلًا على أن القناة تبث الآن. هذه الأرقام عدد ما في الكتالوج.') return NOTE[lang] + trail;
    if (PRESS[lang] && t === 'اضغط') return PRESS[lang] + trail;
    return prev ? prev(txt, lang) : null;
  };
})();

/* جملة اللقطة في صفحات الأقمار (مقطّعة حوالين لينك «تنبيهات الترددات») وعدّاد العرض. */
(function(){
  var SNAP = {en:'This page is a snapshot from {d}, not a live view of the frequencies. For the current frequencies and what changed since, open ',
              fr:"Cette page est un instantané du {d}, pas une vue en direct des fréquences. Pour les fréquences actuelles et ce qui a changé depuis, ouvrez ",
              es:'Esta página es una captura del {d}, no una vista en directo de las frecuencias. Para ver las frecuencias actuales y lo que ha cambiado desde entonces, abre ',
              de:'Diese Seite ist eine Momentaufnahme vom {d}, keine Live-Ansicht der Frequenzen. Die aktuellen Frequenzen und was sich seither geändert hat, findest du unter ',
              pt:'Esta página é uma captura de {d}, não uma vista ao vivo das frequências. Para as frequências atuais e o que mudou desde então, abre ',
              ru:'Эта страница — снимок от {d}, а не живой список частот. Актуальные частоты и изменения с тех пор смотрите в разделе ',
              zh:'本页是 {d} 的快照，不是频率的实时列表。查看当前频率和之后的变化，请打开',
              hi:'यह पेज {d} का स्नैपशॉट है, फ़्रीक्वेंसी की लाइव सूची नहीं। मौजूदा फ़्रीक्वेंसी और उसके बाद के बदलाव देखने के लिए खोलें',
              id:'Halaman ini adalah cuplikan dari {d}, bukan tampilan frekuensi secara langsung. Untuk frekuensi terkini dan apa yang berubah sejak itu, buka ',
              tr:'Bu sayfa {d} tarihli bir anlık görüntüdür, frekansların canlı listesi değildir. Güncel frekanslar ve sonrasındaki değişimler için şunu açın: ',
              ur:'یہ صفحہ {d} کا اسنیپ شاٹ ہے، فریکوئنسیوں کی لائیو فہرست نہیں۔ موجودہ فریکوئنسیاں اور اس کے بعد کی تبدیلیاں دیکھنے کے لیے کھولیں '};
  var SHOWOF = {en:'Showing {a} of {b}', fr:'{a} sur {b} affichées', es:'Mostrando {a} de {b}', de:'{a} von {b} angezeigt',
                pt:'A mostrar {a} de {b}', ru:'Показано {a} из {b}', zh:'显示 {a} / {b}', hi:'{a} में से {b} दिखा रहे हैं',
                id:'Menampilkan {a} dari {b}', tr:'{b} içinden {a} gösteriliyor', ur:'{b} میں سے {a} دکھا رہے ہیں'};
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    var m;
    if (SNAP[lang] && (m = t.match(/^هذه الصفحة لقطة من (.+?)، وليست عرضًا حيًا للترددات\. لرؤية الترددات الحالية وما تغيّر بعد ذلك، افتح$/))){
      var d = window.CF_DATESWAP ? window.CF_DATESWAP(m[1], lang) : m[1];
      return SNAP[lang].replace('{d}', d) + trail;
    }
    if (SHOWOF[lang] && (m = t.match(/^عرض ([\d.,\u00A0\u202F]+) من ([\d.,\u00A0\u202F]+)$/))) return SHOWOF[lang].replace('{a}', m[1]).replace('{b}', m[2]) + trail;
    return prev ? prev(txt, lang) : null;
  };
})();

/* الفوتر المقطّع على أكتر من عقدة (حوالين لينكات KingOfSat و«تنبيهات الترددات»). */
(function(){
  var FROM = {en:'Data from the ', fr:'Données du catalogue ', es:'Datos del catálogo ', de:'Daten aus dem Katalog ',
              pt:'Dados do catálogo ', ru:'Данные из каталога ', zh:'数据来自目录 ', hi:'डेटा कैटलॉग से ', id:'Data dari katalog ', tr:'Veriler katalogdan ', ur:'ڈیٹا کیٹلاگ سے '};
  var AFTER = {
    en:' (en.kingofsat.tv), taken on {d}. Frequencies change when broadcasters adjust their transmission, and the date shown for each frequency is the last change recorded at the source, not the date of a personal test.',
    fr:" (en.kingofsat.tv), relevées le {d}. Les fréquences changent quand les chaînes modifient leur diffusion, et la date indiquée pour chaque fréquence est la dernière modification enregistrée à la source, pas la date d'un test personnel.",
    es:' (en.kingofsat.tv), tomados el {d}. Las frecuencias cambian cuando los canales ajustan su emisión, y la fecha de cada frecuencia es el último cambio registrado en la fuente, no la fecha de una prueba personal.',
    de:' (en.kingofsat.tv), Stand {d}. Frequenzen ändern sich, wenn Sender ihre Ausstrahlung anpassen, und das Datum an jeder Frequenz ist die zuletzt an der Quelle erfasste Änderung, nicht das Datum eines eigenen Tests.',
    pt:' (en.kingofsat.tv), obtidos em {d}. As frequências mudam quando os canais ajustam a emissão, e a data de cada frequência é a última alteração registada na fonte, não a data de um teste pessoal.',
    ru:' (en.kingofsat.tv), снято {d}. Частоты меняются, когда каналы меняют вещание, а дата у каждой частоты — последнее изменение у источника, а не дата личной проверки.',
    zh:'（en.kingofsat.tv），获取于 {d}。频道调整播出时频率会变化，每条频率旁的日期是来源记录的最后一次改动，不是个人实测日期。',
    hi:' (en.kingofsat.tv), {d} को लिए गए। चैनल प्रसारण बदलते हैं तो फ़्रीक्वेंसी बदलती हैं, और हर फ़्रीक्वेंसी पर तिथि स्रोत पर दर्ज आख़िरी बदलाव है, किसी निजी जाँच की तिथि नहीं।',
    id:' (en.kingofsat.tv), diambil pada {d}. Frekuensi berubah saat kanal menyesuaikan siaran, dan tanggal di setiap frekuensi adalah perubahan terakhir yang tercatat di sumber, bukan tanggal uji pribadi.',
    tr:' (en.kingofsat.tv), {d} tarihinde alındı. Kanallar yayınını değiştirdiğinde frekanslar değişir; her frekanstaki tarih kaynakta kayıtlı son değişikliktir, kişisel test tarihi değildir.',
    ur:' (en.kingofsat.tv)، {d} کو لیے گئے۔ چینلز نشریات بدلتے ہیں تو فریکوئنسیاں بدلتی ہیں، اور ہر فریکوئنسی پر تاریخ ماخذ پر درج آخری تبدیلی ہے، کسی ذاتی جانچ کی تاریخ نہیں۔'};
  var SNAP2 = {
    en:'A fixed snapshot from {d} — this page does not update itself, and the frequencies written here are the ones we had that day. Current frequencies and later changes are in ',
    fr:"Un instantané fixe du {d} — cette page ne se met pas à jour toute seule, et les fréquences inscrites sont celles que nous avions ce jour-là. Les fréquences actuelles et les changements ultérieurs sont dans ",
    es:'Una captura fija del {d} — esta página no se actualiza sola, y las frecuencias escritas son las que teníamos ese día. Las frecuencias actuales y los cambios posteriores están en ',
    de:'Eine feste Momentaufnahme vom {d} — diese Seite aktualisiert sich nicht selbst, und die Frequenzen hier sind die, die wir an dem Tag hatten. Aktuelle Frequenzen und spätere Änderungen stehen in ',
    pt:'Uma captura fixa de {d} — esta página não se atualiza sozinha, e as frequências escritas são as que tínhamos nesse dia. As frequências atuais e as alterações posteriores estão em ',
    ru:'Фиксированный снимок от {d} — страница не обновляется сама, а частоты здесь те, что были у нас в тот день. Актуальные частоты и позднейшие изменения — в разделе ',
    zh:'{d} 的固定快照 — 本页不会自动更新，这里的频率是当天的数据。当前频率和之后的改动在',
    hi:'{d} का स्थिर स्नैपशॉट — यह पेज खुद अपडेट नहीं होता, और यहाँ लिखी फ़्रीक्वेंसी उस दिन की हैं। मौजूदा फ़्रीक्वेंसी और बाद के बदलाव यहाँ हैं: ',
    id:'Cuplikan tetap dari {d} — halaman ini tidak memperbarui sendiri, dan frekuensi di sini adalah yang kami miliki hari itu. Frekuensi terkini dan perubahan berikutnya ada di ',
    tr:'{d} tarihli sabit bir anlık görüntü — bu sayfa kendini güncellemez ve buradaki frekanslar o gün elimizde olanlardır. Güncel frekanslar ve sonraki değişimler şurada: ',
    ur:'{d} کا مستقل اسنیپ شاٹ — یہ صفحہ خود اپ ڈیٹ نہیں ہوتا، اور یہاں لکھی فریکوئنسیاں اُس دن کی ہیں۔ موجودہ فریکوئنسیاں اور بعد کی تبدیلیاں یہاں ہیں: '};
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    var m;
    if (FROM[lang] && t === 'البيانات من كتالوج') return FROM[lang].trim() + ' ' + trail;
    if (AFTER[lang] && (m = t.match(/^\(en\.kingofsat\.tv\)، مأخوذة بتاريخ (.+?)\. تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية\.$/))){
      var d1 = window.CF_DATESWAP ? window.CF_DATESWAP(m[1], lang) : m[1];
      return AFTER[lang].replace('{d}', d1) + trail;
    }
    if (SNAP2[lang] && (m = t.match(/^لقطة ثابتة من (.+?) — هذه الصفحة لا تُحدَّث وحدها، والترددات المكتوبة فيها هي التي كانت عندنا يومها\. الترددات الحالية والتغييرات التي حدثت بعد ذلك في$/))){
      var d2 = window.CF_DATESWAP ? window.CF_DATESWAP(m[1], lang) : m[1];
      return SNAP2[lang].replace('{d}', d2) + trail;
    }
    return prev ? prev(txt, lang) : null;
  };
})();

/* شرائح التصنيف: القيمة في الكود (data-cat="general") ما تتلمسش، والنص الظاهر يتترجم. */
(function(){
  var L = {
    'عامة':['General','Général','General','Allgemein','Geral','Общие','综合','सामान्य','Umum','Genel','عام'],
    'منوّعة':['Variety','Variétés','Variedades','Gemischt','Variedades','Разное','综合娱乐','विविध','Aneka','Çeşitli','متنوع'],
    'أخبار':['News','Infos','Noticias','Nachrichten','Notícias','Новости','新闻','समाचार','Berita','Haber','خبریں'],
    'رياضة':['Sports','Sport','Deportes','Sport','Desporto','Спорт','体育','खेल','Olahraga','Spor','کھیل'],
    'أفلام':['Movies','Films','Películas','Filme','Filmes','Фильмы','电影','फ़िल्में','Film','Film','فلمیں'],
    'دينية':['Religious','Religieux','Religioso','Religiös','Religioso','Религиозные','宗教','धार्मिक','Religi','Dini','مذہبی'],
    'ترفيه':['Entertainment','Divertissement','Entretenimiento','Unterhaltung','Entretenimento','Развлечения','娱乐','मनोरंजन','Hiburan','Eğlence','تفریح'],
    'أطفال':['Kids','Jeunesse','Infantil','Kinder','Infantil','Детские','儿童','बच्चे','Anak','Çocuk','بچے'],
    'مسلسلات':['Series','Séries','Series','Serien','Séries','Сериалы','剧集','सीरीज़','Serial','Dizi','سیریز'],
    'وثائقيات':['Documentaries','Documentaires','Documentales','Dokus','Documentários','Документальные','纪录片','डॉक्यूमेंट्री','Dokumenter','Belgesel','دستاویزی'],
    'موسيقى':['Music','Musique','Música','Musik','Música','Музыка','音乐','संगीत','Musik','Müzik','موسیقی'],
    'طبخ':['Cooking','Cuisine','Cocina','Kochen','Culinária','Кулинария','美食','खाना','Masakan','Yemek','کھانا'],
    'ثقافية':['Culture','Culture','Cultura','Kultur','Cultura','Культура','文化','संस्कृति','Budaya','Kültür','ثقافت'],
    'أعمال':['Business','Affaires','Negocios','Wirtschaft','Negócios','Бизнес','商业','कारोबार','Bisnis','İş','کاروبار'],
    'أسلوب حياة':['Lifestyle','Art de vivre','Estilo de vida','Lifestyle','Estilo de vida','Стиль жизни','生活方式','लाइफ़स्टाइल','Gaya hidup','Yaşam','طرزِ زندگی'],
    'عروض':['Shows','Émissions','Programas','Shows','Programas','Шоу','节目','शो','Acara','Program','پروگرام'],
    'سياسة':['Politics','Politique','Política','Politik','Política','Политика','政治','राजनीति','Politik','Siyaset','سیاست'],
    'ألعاب':['Games','Jeux','Juegos','Spiele','Jogos','Игры','游戏','गेम','Game','Oyun','گیمز'],
    'كوميديا':['Comedy','Comédie','Comedia','Comedy','Comédia','Комедия','喜剧','कॉमेडी','Komedi','Komedi','مزاحیہ'],
    'سباقات':['Racing','Courses','Carreras','Rennen','Corridas','Гонки','赛车','रेसिंग','Balap','Yarış','ریسنگ'],
    'سفر':['Travel','Voyage','Viajes','Reisen','Viagens','Путешествия','旅行','यात्रा','Perjalanan','Seyahat','سفر'],
    'تاريخ':['History','Histoire','Historia','Geschichte','História','История','历史','इतिहास','Sejarah','Tarih','تاریخ']
  };
  var IDX = ['en','fr','es','de','pt','ru','zh','hi','id','tr','ur'];
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var k = IDX.indexOf(lang);
    if (k < 0) return prev ? prev(txt, lang) : null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    if (L[t] && L[t][k]) return L[t][k] + trail;
    var m = t.match(/^([^·]+?) · (.+)$/);
    if (m && L[m[1].trim()] && L[m[1].trim()][k]) return L[m[1].trim()][k] + ' · ' + m[2] + trail;
    return prev ? prev(txt, lang) : null;
  };
})();

/* تصنيفات زيادة ظهرت على صفحات ترددات + لافتات حالة. */
(function(){
  var MORE = {
    'برامج حوارية':['Talk shows','Débats','Programas de debate','Talk-Shows','Programas de conversa','Ток-шоу','访谈节目','टॉक शो','Program bincang','Sohbet programı','ٹاک شو'],
    'محلية':['Local','Local','Local','Lokal','Local','Местные','本地','स्थानीय','Lokal','Yerel','مقامی'],
    'دفع مقابل المشاهدة':['Pay-per-view','Paiement à la séance','Pago por visión','Pay-per-View','Pago por visualização','Оплата за просмотр','付费点播','पे-पर-व्यू','Bayar per tonton','İzle-öde','فی منظر ادائیگی'],
    'دردشة':['Chat','Tchat','Tertulia','Talk','Conversa','Чат','聊天','चैट','Obrolan','Sohbet','گفتگو'],
    'غير موجود في تحديث المصدر':['Not in the source update','Absent de la mise à jour source','No está en la actualización de la fuente','Nicht im Quellen-Update','Não está na atualização da fonte','Нет в обновлении источника','不在来源更新中','स्रोत अपडेट में नहीं','Tidak ada di pembaruan sumber','Kaynak güncellemesinde yok','ماخذ اپ ڈیٹ میں نہیں'],
    'دائري شمال L':['Circular north L','Circulaire nord L','Circular norte L','Zirkular Nord L','Circular norte L','Круговая север L','圆极化 北 L','सर्कुलर उत्तर L','Sirkular utara L','Dairesel kuzey L','گرد شمالی L']
  };
  var IDX = ['en','fr','es','de','pt','ru','zh','hi','id','tr','ur'];
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var k = IDX.indexOf(lang);
    if (k < 0) return prev ? prev(txt, lang) : null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    if (MORE[t] && MORE[t][k]) return MORE[t][k] + trail;
    var localKey = Object.keys(MORE).filter(function(key){ return MORE[key][0] === 'Local'; })[0];
    var prefix = t.match(/^([^·]+?) · (.+)$/);
    if (prefix && localKey && prefix[1].trim() === localKey && MORE[localKey][k]) {
      return MORE[localKey][k] + ' · ' + prefix[2] + trail;
    }
    return prev ? prev(txt, lang) : null;
  };
})();

/* تصنيفات إضافية (بالغين · تسوّق · صحة · واقع · إغرائي · طقس). */
(function(){
  var L = {
    'للبالغين':['Adults','Adultes','Adultos','Erwachsene','Adultos','Для взрослых','成人','वयस्क','Dewasa','Yetişkin','بالغ'],
    'تسوّق':['Shopping','Téléachat','Compras','Shopping','Compras','Магазины','购物','शॉपिंग','Belanja','Alışveriş','خریداری'],
    'صحة':['Health','Santé','Salud','Gesundheit','Saúde','Здоровье','健康','स्वास्थ्य','Kesehatan','Sağlık','صحت'],
    'واقع':['Reality','Téléréalité','Reality','Reality','Reality','Реалити','真人秀','रियलिटी','Realitas','Reality','ریئلٹی'],
    'إغرائي':['Promos','Promos','Promociones','Promos','Promoções','Промо','宣传','प्रोमो','Promo','Tanıtım','پرومو'],
    'طقس':['Weather','Météo','Tiempo','Wetter','Meteorologia','Погода','天气','मौसम','Cuaca','Hava durumu','موسم']
  };
  var IDX = ['en','fr','es','de','pt','ru','zh','hi','id','tr','ur'];
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var k = IDX.indexOf(lang);
    if (k < 0) return prev ? prev(txt, lang) : null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    if (L[t] && L[t][k]) return L[t][k] + trail;
    var m = t.match(/^([^·]+?) · (.+)$/);
    if (m && L[m[1].trim()] && L[m[1].trim()][k]) return L[m[1].trim()][k] + ' · ' + m[2] + trail;
    return prev ? prev(txt, lang) : null;
  };
})();

/* لافتات استقطاب دائرية. */
(function(){
  var T = {'دائري يمين R':['Circular right R','Circulaire droite R','Circular derecha R','Zirkular rechts R','Circular direita R','Круговая юг R','圆极化 右 R','सर्कुलर दाएँ R','Sirkular kanan R','Dairesel sağ R','گرد دائیں R'],
           'دائري شمال R':['Circular north R','Circulaire nord R','Circular norte R','Zirkular Nord R','Circular norte R','Круговая север R','圆极化 北 R','सर्कुलर उत्तर R','Sirkular utara R','Dairesel kuzey R','گرد شمالی R'],
           'دائري يمين L':['Circular right L','Circulaire droite L','Circular derecha L','Zirkular rechts L','Circular direita L','Круговая юг L','圆极化 右 L','सर्कुलर दाएँ L','Sirkular kanan L','Dairesel sağ L','گرد دائیں L']};
  var IDX = ['en','fr','es','de','pt','ru','zh','hi','id','tr','ur'];
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar') return null;
    var k = IDX.indexOf(lang);
    if (k < 0) return prev ? prev(txt, lang) : null;
    var t = txt.replace(/\s+$/,'');
    var trail = txt.slice(t.length);
    if (T[t] && T[t][k]) return T[t][k] + trail;
    return prev ? prev(txt, lang) : null;
  };
})();

/* Context-specific unit term. The source word is also the brand, so pages mark only ordinary-unit uses. */
(function(){
  var word = 'تردد';
  var terms = {
    en:'Frequencies', fr:'Fréquences', es:'Frecuencias', de:'Frequenzen', pt:'Frequências',
    ru:'Частоты', zh:'频率', hi:'फ़्रीक्वेंसी', id:'Frekuensi', tr:'Frekans', ur:'فریکوئنسی'
  };
  Object.keys(terms).forEach(function(lang){
    if (!window.CF_CAT[lang]) window.CF_CAT[lang] = {};
    window.CF_CAT[lang][word] = terms[lang];
  });
  var channelWords = {
    ar:'قناة', en:'Channels', fr:'Chaînes', es:'Canales', de:'Sender', pt:'Canais',
    ru:'Каналы', zh:'频道', hi:'चैनल', id:'Saluran', tr:'Kanallar', ur:'چینلز'
  };
  window.CF_TERM = function(key, lang){
    if (key === 'frequency-unit') return window.CF_T(word, lang);
    if (key === 'channel-count') return channelWords[lang] || 'قناة';
    return key;
  };
})();

/* Count summaries used by the homepage and satellite pages. Keep number order and localize only the UI words. */
(function(){
  var locale = {
    en:{freq:'frequencies',channel:'channels',and:'and',across:'across',sat:'satellites',updated:'site data updated: ',period:'.'},
    fr:{freq:'fréquences',channel:'chaînes',and:'et',across:'sur',sat:'satellites',updated:'données mises à jour : ',period:'.'},
    es:{freq:'frecuencias',channel:'canales',and:'y',across:'en',sat:'satélites',updated:'datos actualizados: ',period:'.'},
    de:{freq:'Frequenzen',channel:'Sender',and:'und',across:'auf',sat:'Satelliten',updated:'Daten aktualisiert: ',period:'.'},
    pt:{freq:'frequências',channel:'canais',and:'e',across:'em',sat:'satélites',updated:'dados atualizados: ',period:'.'},
    ru:{freq:'частот',channel:'каналов',and:'и',across:'на',sat:'спутниках',updated:'данные обновлены: ',period:'.'},
    zh:{freq:'个频率',channel:'个频道',and:'和',across:'',sat:'',updated:'数据更新于：',period:'。'},
    hi:{freq:'फ़्रीक्वेंसी',channel:'चैनल',and:'और',across:'पर',sat:'उपग्रह',updated:'साइट डेटा अपडेट: ',period:'.'},
    id:{freq:'frekuensi',channel:'kanal',and:'dan',across:'di',sat:'satelit',updated:'data situs diperbarui: ',period:'.'},
    tr:{freq:'frekans',channel:'kanal',and:'ve',across:'uyduda',sat:'',updated:'site verileri güncellendi: ',period:'.'},
    ur:{freq:'فریکوئنسی',channel:'چینل',and:'اور',across:'پر',sat:'سیاروں',updated:'سائٹ ڈیٹا اپ ڈیٹ: ',period:'.'}
  };
  var join = {en:'and',fr:'et',es:'y',de:'und',pt:'e',ru:'и',zh:'和',hi:'और',id:'dan',tr:'ve',ur:'اور'};
  function names(raw, lang){
    var lat = window.CF_SATLATIN || function(x){ return x; };
    var parts = raw.replace(/\.$/, '').split(/[،,]\s*|\s+و/).map(function(x){ return lat(x.trim()); }).filter(Boolean);
    if (parts.length < 2) return parts.join('');
    if (lang === 'zh') return parts.slice(0,-1).join('、') + '和' + parts[parts.length-1];
    return parts.slice(0,-1).join(', ') + ' ' + join[lang] + ' ' + parts[parts.length-1];
  }
  Object.keys(locale).forEach(function(lang){
    var d = locale[lang];
    var rules = [
      [/^([\d.,\u00A0\u202F]+) تردد · ([\d.,\u00A0\u202F]+) قناة$/, function(m){ return m[1] + ' ' + d.freq + ' · ' + m[2] + ' ' + d.channel; }],
      [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد$/, function(m){ return m[1] + ' ' + d.channel + ' · ' + m[2] + ' ' + d.freq; }],
      [/^([\d.,\u00A0\u202F]+) تردد و([\d.,\u00A0\u202F]+) قناة على (\d+) أقمار: (.+)$/, function(m){
        var list = names(m[4], lang);
        if (lang === 'zh') return '覆盖 ' + m[3] + ' 颗卫星，含 ' + m[1] + ' 个频率和 ' + m[2] + ' 个频道：' + list + d.period;
        if (lang === 'tr') return m[3] + ' uyduda ' + m[1] + ' ' + d.freq + ' ' + d.and + ' ' + m[2] + ' ' + d.channel + ': ' + list + d.period;
        if (lang === 'ur') return m[3] + ' ' + d.sat + ' ' + m[1] + ' ' + d.freq + ' ' + d.and + ' ' + m[2] + ' ' + d.channel + ': ' + list + d.period;
        if (lang === 'hi') return m[1] + ' ' + d.freq + ' ' + d.and + ' ' + m[2] + ' ' + d.channel + ', ' + m[3] + ' ' + d.sat + ' ' + d.across + ': ' + list + d.period;
        return m[1] + ' ' + d.freq + ' ' + d.and + ' ' + m[2] + ' ' + d.channel + ' ' + d.across + ' ' + m[3] + ' ' + d.sat + ': ' + list + d.period;
      }],
      [/^([\d.,\u00A0\u202F]+) قناة · ([\d.,\u00A0\u202F]+) تردد · آخر تحديث للبيانات: (.+)$/, function(m){
        var date = window.CF_DATESWAP ? window.CF_DATESWAP(m[3], lang) : m[3];
        return m[1] + ' ' + d.channel + ' · ' + m[2] + ' ' + d.freq + ' · ' + d.updated + date;
      }]
    ];
    window.CF_FMT[lang] = (window.CF_FMT[lang] || []).concat(rules);
  });
})();
/* Search fields on satellite pages use translated placeholders and accessible labels. */
(function(){
  var labels = {
    'ابحث باسم القناة…': {
      en:'Search by channel name…', fr:'Chercher une chaîne…', es:'Buscar canal…',
      de:'Sendernamen suchen…', pt:'Buscar canal…', ru:'Поиск каналов…',
      zh:'搜索频道名称…', hi:'चैनल के नाम से खोजें…', id:'Cari saluran…',
      tr:'Kanal adına göre ara…', ur:'چینل تلاش کریں…'
    },
    'ابحث داخل النتائج': {
      en:'Search within results', fr:'Rechercher dans les résultats', es:'Buscar en los resultados',
      de:'In den Ergebnissen suchen', pt:'Pesquisar nos resultados', ru:'Поиск в результатах',
      zh:'在结果中搜索', hi:'नतीजों में खोजें', id:'Cari dalam hasil',
      tr:'Sonuçlarda ara', ur:'نتائج میں تلاش کریں'
    }
  };
  Object.keys(labels).forEach(function(source){
    Object.keys(labels[source]).forEach(function(lang){
      if (!window.CF_CAT[lang]) window.CF_CAT[lang] = {};
      window.CF_CAT[lang][source] = labels[source][lang];
    });
  });
})();

/* Format counts with the page language's grouping separator and Latin digits. */
window.CF_NUMBER = function(value, lang){
  var n = Number(value);
  if (!isFinite(n)) return String(value);
  var locale = (!lang || lang === 'ar') ? 'en-US' : lang + '-u-nu-latn';
  try { return new Intl.NumberFormat(locale, {useGrouping:true, maximumFractionDigits:0}).format(n); }
  catch(e) { return n.toLocaleString('en-US'); }
};

/* Prefer the stored Eutelsat alias where the source includes both forms. */
(function(){
  var prev = window.CF_FMT_APPLY;
  window.CF_FMT_APPLY = function(txt, lang){
    if (lang === 'ar' || lang === 'ur') return prev ? prev(txt, lang) : null;
    var lat = window.CF_SATLATIN || function(s){ return s; };
    var normalized = lat(txt);
    if (normalized !== txt){
      var parts = normalized.split(/\s+·\s+/);
      if (parts.length > 1 && /^Eutelsat\s+8\b/i.test(parts[0]) && /^Eutelsat\b/i.test(parts[1])) {
        if (lang === 'ar' || lang === 'ur') return null;
        return parts.slice(1).join(' · ');
      }
    }
    return prev ? prev(txt, lang) : null;
  };
})();
