window.EDU_I18N = {
  ar: {
    brandSub: "حاسبات وذكاء اصطناعي دمياط · المستوى الرابع نظم معلومات (2026/2027)",
    navHub: "الجدول والملخص العام",
    navMl: "تعلم الآلة (ML)",
    navDv: "العرض المرئي (DV)",
    navGis: "نظم المعلومات الجغرافية (GIS)",
    ready: "جاهز",
    soon: "قريباً",
    studyBtn: "ذاكر الآن ←",
    openGuideBtn: "افتح الدليل ←",
    schedTitle: "جدول امتحانات الفاينل",
    schedSub: "الفصل الدراسي الأول 2026/2027 · المستوى الرابع نظم معلومات",
    coursesTitle: "دليل المواد",
    coursesSub: "تعلم الآلة والعرض المرئي ونظم المعلومات الجغرافية جاهزين للمذاكرة الآن.",
    thDate: "التاريخ والوقت",
    thCountdown: "المتبقي",
    thCourse: "المادة",
    thStatus: "الحالة",
    thAction: "إجراء",
    gisTitle: "نظم المعلومات الجغرافية (GIS) — الدليل الشامل من المصادر الرسمية",
    gisTabs: {
      chapters: "📘 الملخص (فصول 1–7)",
      recordings: "🎙️ ملخص الريكوردات (5)",
      raw: "📄 المصادر الأصلية والترانسكريبت",
      diagrams: "🎨 رسومات توضيحية",
      comparisons: "⚖️ المقارنات المهمة",
      lists: "📋 القوائم والحفظ (اذكر)",
      mcqs: "🎯 24 سؤال MCQ بالمصدر"
    },
    gisSearch: "ابحث في مفاهيم GIS أو القوائم أو الأسئلة...",
    mlTabs: {
      alerts: "🔥 تنبيهات الامتحان والصور",
      parts: "📘 ملخص الكتاب (3 أجزاء)",
      algorithms: "📋 الخوارزميات بالخطوات",
      formulas: "🧾 القوانين",
      problems: "✍️ المسائل المحلولة",
      mcqs: "🎯 140 سؤال MCQ رسمي"
    },
    dvTabs: {
      lectures: "📘 السلايدز الرسمية",
      recordings: "🎙️ ملخص الريكوردات",
      python: "🐍 جزء البايثون",
      formulas: "🧾 القوانين",
      problems: "✍️ المسائل المحلولة",
      qa: "📝 أهم الأسئلة المقالية",
      quiz: "🎯 اختبار تجريبي",
      resources: "🔗 امتحانات سابقة وروابط"
    },
    showAllAns: "إظهار كل الإجابات",
    quizMode: "وضع الاختبار",
    resetScore: "تصفير النتيجة",
    backPrev: "→ رجوع للتبويب السابق"
  },
  en: {
    brandSub: "FCAI Damietta · Level 4 IS Finals Hub (2026/2027)",
    navHub: "Overview & Schedule",
    navMl: "Machine Learning",
    navDv: "Data Visualization",
    navGis: "GIS",
    ready: "Ready",
    soon: "Coming Soon",
    studyBtn: "Study →",
    openGuideBtn: "Open Guide →",
    schedTitle: "Finals Exam Schedule",
    schedSub: "Fall 2026/2027 · FCAI Damietta — Level 4 IS & Machine Learning",
    coursesTitle: "Courses Directory",
    coursesSub: "Machine Learning, Data Visualization & GIS are ready to study; other courses include exam notes ready to expand.",
    thDate: "Date & Time",
    thCountdown: "Countdown",
    thCourse: "Course",
    thStatus: "Status",
    thAction: "Action",
    gisTitle: "GIS (Geographical Information Systems) — Complete Study Guide",
    gisTabs: {
      chapters: "📘 Summary (Ch. 1–7)",
      recordings: "🎙️ Lecture Summaries (5)",
      raw: "📄 Raw Chapters & Transcripts",
      diagrams: "🎨 Visual Diagrams",
      comparisons: "⚖️ Comparisons",
      lists: "📋 Exact Lists & Memory Tricks",
      mcqs: "🎯 24 Source MCQs"
    },
    gisSearch: "Search GIS concepts, lists, MCQs...",
    mlTabs: {
      alerts: "🔥 Exam Alerts & Photos",
      parts: "📘 Book Parts I–III",
      algorithms: "📋 Algorithms in Steps",
      formulas: "🧾 Formulas",
      problems: "✍️ Solved Problems",
      mcqs: "🎯 140 Official MCQs"
    },
    dvTabs: {
      lectures: "📘 Part 1: Official Slides",
      recordings: "🎙️ Lecture Insights",
      python: "🐍 Part 2: Python",
      formulas: "🧾 Formulas",
      problems: "✍️ Solved Problems",
      qa: "📝 Key Theory Q&A",
      quiz: "🎯 Practice Quiz",
      resources: "🔗 Past Exam & Links"
    },
    showAllAns: "Show All Answers",
    quizMode: "Quiz Mode",
    resetScore: "Reset Score",
    backPrev: "← Back to previous tab"
  }
};

window.GIS_AR = {
  chapters: [
    {
      title: "الفصل الأول — مقدمة في نظم المعلومات الجغرافية (GIS-1 p. 1–15)",
      badge: "التعريف الرسمي و4 مميزات",
      recSrc: "GIS-1",
      recLabel: "🎙️ ترانسكريبت المحاضرة 1",
      sections: [
        {
          heading: "التعريف الرسمي المعتمد في الامتحان (In General)",
          html: `
            <div class="callout callout-warn"><strong>قاعدة الامتحان (GIS-1 p. 2–3):</strong> لو اتسألت عن تعريف GIS بشكل عام اكتب التعريف العام <strong>In General</strong> (مش تعريف Phillips 2002):<br/>
            نظام حاسوبي يدعم التقاط وإدارة ومعالجة وتحليل ونمذجة وعرض البيانات المرجعة مكانياً (<code>spatially referenced data</code>) لتقديم حلول تخطيطية وإدارية وتنموية وإنسانية.</div>
            <ul>
              <li><strong>ليه Photozincography مش GIS (GIS-1 p. 4):</strong> لأنها كانت مجرد صور لطبقات خرائط بدون قاعدة بيانات مرتبطة بها.</li>
              <li><strong>الأب الروحي لـ GIS (سؤال محاضرة مهم):</strong> <strong>Roger Tomlinson</strong> (1968).</li>
              <li><strong>الفرق بين Tools و Technology:</strong> التخزين والاسترجاع بس = <code>Tools</code>؛ التحليل ودعم القرار = <code>Technology</code> (ده الـ GIS الحقيقي).</li>
            </ul>
          `
        },
        {
          heading: "المكونات الخمسة، الأنظمة الفرعية الـ 4، والمميزات الأربعة",
          html: `
            <ul>
              <li><strong>5 مكونات (GIS-1 p. 7–8):</strong> <code>Hardware</code> · <code>Software</code> · <strong><code>Data</code> (الأهم على الإطلاق)</strong> · <code>People</code> · <code>Methods / Procedures</code> (الاتنين بنفس المعنى).</li>
              <li><strong>4 أنظمة فرعية أساسية (GIS-1 p. 9–10):</strong> (1) الإدخال <code>Input</code> · (2) التخزين والاسترجاع <code>Storage &amp; Retrieval</code> · (3) <strong>المعالجة والتحليل <code>Manipulation &amp; Analysis</code> (قلب الـ GIS)</strong> · (4) الإخراج والعرض <code>Output &amp; Display</code>. <em>(العدد الكلي مفتوح، والحد الأدنى 4.)</em></li>
              <li><strong>المميزات الأربعة الرسمية بالظبط (GIS-1 p. 12 · GIS-Book p. 13):</strong>
                <ol>
                  <li><strong>توفير التكاليف من الكفاءة العالية (<code>Cost Savings</code>):</strong> توفير 10–30% (مثال: City of Woodland).</li>
                  <li><strong>اتخاذ قرار أفضل (<code>Better Decision Making</code>):</strong> اختيار المواقع وخطط الإخلاء (مثال: إعصار تايوان).</li>
                  <li><strong>تحسين التواصل (<code>Improved Communication</code>):</strong> عرض البيانات بالخرائط (مثال: Michels Corp).</li>
                  <li><strong>الإدارة جغرافياً (<code>Managing Geographically</code>):</strong> فهم اللي بيحصل مكانياً للتصرف السليم (مثال: جامعة الكويت).</li>
                </ol>
              </li>
            </ul>
            <div class="callout callout-ok"><strong>🧠 تريكة للحفظ:</strong> المكونات = <strong>H-S-D-P-M</strong> · المميزات الـ 4 = <strong>C-B-I-M</strong> (تكلفة، قرار، تواصل، إدارة جغرافية).</div>
          `
        }
      ]
    },
    {
      title: "الفصل الثاني — أنواع ونماذج بيانات GIS (GIS-2 p. 1–16)",
      badge: "Vector و Raster و Topology",
      recSrc: "GIS-2",
      recLabel: "🎙️ ترانسكريبت المحاضرة 2",
      sections: [
        {
          heading: "خصائص البيانات الثلاثية والنماذج المكانية والـ Topology",
          html: `
            <ul>
              <li><strong>خصائص البيانات الثلاثية (Triplex — GIS-2 p. 3):</strong> الوصف (<code>Description / Attribute</code>) · المرجع المكاني (<code>Reference / Location</code>) · الزمن (<code>Time</code> — شرطي حسب الظاهرة).</li>
              <li><strong>3 نماذج بيانات مكانية (GIS-2 p. 4–5):</strong> <strong><code>Vector</code></strong> (نقط، خطوط، مضلعات للظواهر البشرية المنفصلة) · <strong><code>Raster</code></strong> (شبكة خلايا/بيكسل للظواهر الطبيعية المستمرة) · <strong><code>Image</code></strong> (تفرق عن Raster إنها لا تملك صيغة داخلية للتحليل والنمذجة).</li>
              <li><strong>قاعدة Mixed Pixel (سؤال بين السطور من الريكورد):</strong> البيكسل يشيل قيمة واحدة بس! لو اتداخلت ظاهرتين في بيكسل واحد: (1) <strong>قاعدة المساحة الغالبة (Majority / Dominant Area)</strong> · (2) <strong>قاعدة نقطة المركز (Center-Point Rule)</strong>.</li>
              <li><strong>الـ Topology (GIS-2 p. 12–13):</strong> أسلوب رياضي ينظم البيانات بناءً على <strong>التجاور (Adjacency)</strong> و<strong>الاتصال (Connectivity)</strong> — وده اللي بيميز GIS عن برامج الرسم. في <code>Arc/Node Topology</code>، الـ <code>Isolated Node</code> تمثل نقطة (<code>Point</code>).</li>
              <li><strong>ربط البيانات المكانية بالوصفية (GIS-2 p. 10–11):</strong> تتخزن منفصلة وتتربط عن طريق <strong>المفتاح الأساسي (<code>Primary Key</code>)</strong>.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "الفصل الثالث — تجميع وتعديل البيانات (GIS-3 p. 1–11)",
      badge: "70–80% من التكلفة",
      sections: [
        {
          heading: "التكلفة، مراحل التجميع، الرقمنة والمسح الضوئي، ومشاكل التعديل",
          html: `
            <ul>
              <li><strong>التكلفة (GIS-3 p. 1):</strong> بناء قاعدة البيانات يمثل <strong>70–80% من التكلفة الكلية</strong> (5–10 أضعاف الهاردوير والسوفتوير).</li>
              <li><strong>مراحل التجميع الـ 4 (GIS-3 p. 2–3):</strong> تحديد البيانات ← تجميع البيانات الورقية ← تجهيزها ← الرقمنة والتعديل (<code>Digitization &amp; Editing</code>).</li>
              <li><strong>الرقمنة اليدوية (GIS-3 p. 4):</strong> تحويل إحداثيات لوحة الرقمنة لإحداثيات الخريطة يتم بـ <strong><code>Affine Transformation</code></strong>.</li>
              <li><strong>7 مشاكل تعديل الـ Vector (GIS-3 p. 9):</strong> عدم إغلاق المضلعات (<code>Misclosures</code>) · <code>Overshoots / Undershoots</code> · تسمية المضلعات · <code>Knots / Wild lines</code> · <code>Slivers &amp; Gaps</code> · دمج لوحات الخرائط · تعميم الخطوط.</li>
              <li><strong>5 مشاكل تعديل الـ Raster (GIS-3 p. 10):</strong> إزالة الضوضاء (<strong><code>Digital Filtering</code></strong>) · تنحيف الخطوط (1 بيكسل) · سد الفجوات (متوسط خطوط المسح) · إزالة البيكسلات الشاذة · إعادة التعيين (<code>Resampling</code>).</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "الموضوع الرابع — التعميم الكارتوجرافي Generalization (Generalization p. 1–7)",
      badge: "10 طرق تعميم",
      sections: [
        {
          heading: "التعريف وطرق التعميم العشرة",
          html: `
            <p><strong>التعريف (Generalization p. 1):</strong> تبسيط البيانات الجغرافية لجعل الخريطة أوضح عند <strong>مقاييس الرسم الصغيرة (Smaller Scales)</strong> مع الحفاظ على أهم الخصائص الجغرافية.</p>
            <ul>
              <li><strong>للخطوط (2):</strong> <code>Simplification</code> (حذف نقاط زائدة) · <code>Smoothing</code> (تنعيم الزوايا الحادة).</li>
              <li><strong>للدمج والاختيار (4):</strong> <code>Aggregation</code> (دمج مباني صغيرة في منطقة عمرانية واحدة) · <code>Amalgamation</code> (دمج مضلعات متجاورة) · <code>Selection &amp; Omission</code> (إبقاء المهم وحذف الفرعي) · <code>Typification</code> (تقليل عدد الرموز المتكررة مع حفظ النمط).</li>
              <li><strong>للوضوح البصري (4):</strong> <code>Displacement</code> (إزاحة العناصر المتداخلة) · <code>Exaggeration</code> (تكبير عنصر صغير مهم) · <code>Classification</code> (تجميع الفئات) · <code>Symbolization</code> (استبدال الشكل التفصيلي برمز بسيط).</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "الفصل الرابع — التحليل المكاني Spatial Data Analysis (GIS-4 p. 1–22)",
      badge: "8 أنواع و10 عمليات",
      recSrc: "GIS-4",
      recLabel: "🎙️ ترانسكريبت المحاضرة 5 و6",
      sections: [
        {
          heading: "الأسئلة الأساسية، الفرق بين الخريطة والتقرير، و8 أنواع تحليل",
          html: `
            <ul>
              <li><strong>الأسئلة الـ 4 (GIS-4 p. 2, 11):</strong> الوصف = <em>أين (Where)</em> · الاسترجاع = <em>ما هو وأين (What is where)</em> · التحليل المكاني = <strong>لماذا هو هنا (Why is it there)</strong>.</li>
              <li><strong>الخرائط مقابل التقارير (سؤال MCQ مؤكد من الريكورد):</strong> <strong>الخريطة (Map)</strong> أفضل لعرض <strong>العلاقات الجغرافية</strong>؛ <strong>التقرير (Report)</strong> أفضل لتلخيص <strong>القيم الرقمية والجدولية</strong>.</li>
              <li><strong>وظائف التحليل الـ 4 (GIS-4 p. 8):</strong> <code>Selection</code> · <code>Manipulation</code> · <strong><code>Exploration / ESDA</code></strong> (باستخدام <code>Moran's I</code> و <code>G statistics</code>) · <code>Confirmation</code> (النمذجة والمحاكاة والتنبؤ).</li>
              <li><strong>8 أنواع تحليل مكاني (GIS-4 p. 10–19):</strong> (1) القياسات المكانية · (2) الاسترجاع والاستعلام (<code>Attribute / Geography / WIMP GUI</code>) · (3) <strong>التطابق <code>Spatial Overlay</code></strong> (تقاطع، اتحاد، فرق، مكمل) · (4) تحليل الحدود · (5) <strong>الأحزمة <code>Buffer</code></strong> (مثل 500 متر حول نهر) · (6) عمليات الجوار (<code>Neighborhood</code>: البحث، التضاريس <code>DTM</code>، <code>Interpolation</code>، الكنتور: <code>Isobars</code> للضغط الجوي) · (7) عمليات الاتصال (<code>Connectivity</code>: التجاور، القرب، الرؤية <code>Viewshed</code>، <strong>تحليل الشبكات <code>Network Analysis</code></strong>) · (8) تحليل التضاريس الرقمية (<code>DTM / DEM / TIN</code>).</li>
              <li><strong>عملية <code>Clip</code> (GIS-4 p. 19):</strong> قص البيانات داخل حدود معينة (مثل استخراج الطرق داخل حدود مدينة).</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "الفصل الخامس — عرض البيانات وإنتاج الخرائط (GIS-5 p. 1–17 · ما بعد الميدتيرم ★)",
      badge: "بعد الميدتيرم",
      sections: [
        {
          heading: "أنواع الخرائط، العناصر الـ 7 للخريطة، وطرق التصنيف",
          html: `
            <ul>
              <li><strong>6 أنواع للعرض البصري (GIS-5 p. 4–8):</strong> الخرائط الموضوعية (<code>Thematic</code>) · <strong>خرائط الكوروبليث (<code>Choropleth</code>)</strong> (ألوان وتدرجات للكثافة والنسب) · الرموز المتدرجة (<code>Graduated Symbol</code>) · الكثافة النقطية (<code>Dot Density</code>) · العرض ثلاثي الأبعاد (<code>3D / DEM</code>) · الرسوم البيانية (<code>Charts</code>).</li>
              <li><strong>العناصر الـ 7 الأساسية للخريطة (GIS-5 p. 12–15):</strong> (1) <strong>جسم الخريطة <code>Map Body</code> (الأهم)</strong> · (2) <strong>العنوان <code>Map Title</code> (أول حاجة تتقري)</strong> · (3) المفتاح <code>Legend</code> · (4) مقياس الرسم <code>Scale Bar</code> (بالكلمات، أو كسر تمثيلي <code>RF 1:25,000</code> حيث 25,000 هي <code>Scale Denominator</code>، أو مقياس خطي) · (5) سهم الشمال <code>North Arrow</code> · (6) الإطار <code>Border</code> · (7) المصدر <code>Source Info</code>.</li>
              <li><strong>5 طرق تصنيف (GIS-5 p. 16–17):</strong> <code>Equal Interval</code> · <code>Quantile</code> · <strong><code>Natural Breaks (Jenks)</code></strong> (يقلل التباين داخل الفئة ويعظّمه بين الفئات) · <code>Standard Deviation</code> · <code>Manual</code>.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "فصول الكتاب فقط — الفصل 6 (الإرجاع المكاني) والفصل 7 (برامج GIS) (GIS-Book p. 61–85)",
      badge: "ريكورد 6 ديسمبر ★",
      recSrc: "GIS-Book",
      recLabel: "🎙️ ترانسكريبت 6 ديسمبر",
      sections: [
        {
          heading: "الإسقاطات وUTM وGPS + ArcGIS مقابل QGIS",
          html: `
            <div class="callout callout-warn"><strong>سؤال متكرر في الامتحان (من ريكورد 6 ديسمبر — ربط الدول بالإسقاط):</strong><br/>
            • <strong>الأسطواني (<code>Cylindrical</code> — مستطيل):</strong> مصر (الوادي/البر الرئيسي)، ليبيا، السعودية، ثلثا الجزائر العلوي.<br/>
            • <strong>المخروطي (<code>Conic</code> — مثلث):</strong> <strong>سيناء</strong> (مصر بتحتاج إسقاطين!)، الأردن، فلسطين، ثلث الجزائر السفلي.<br/>
            • <strong>السمتي/المستوي (<code>Azimuthal / Planar</code> — دائري):</strong> أستراليا، قبرص، معظم الجزر.</div>
            <ul>
              <li><strong>شكل الأرض:</strong> الكرة <code>Sphere</code> (خطأ &gt; 21 كم) · الإلبسويد <code>Ellipsoid</code> (خطأ &lt; 100 م؛ إلبسويد مصر أقل من 5–6 م) · <strong>الجيويد <code>Geoid</code></strong> (الشكل الحقيقي غير المنتظم للجاذبية ومنسوب سطح البحر <code>MSL</code>).</li>
              <li><strong>كم إحداثي على سطح الأرض؟ (فخ MCQ سابق):</strong> <strong>3 إحداثيات</strong> (خط طول، دائرة عرض، <strong>والارتفاع Z</strong> عن سطح البحر) مش 2!</li>
              <li><strong>نظام UTM (GIS-Book p. 70–71):</strong> <strong>60 منطقة × 6 درجات</strong>؛ <code>False Easting = +500,000 m</code>، <code>False Northing = +10,000,000 m</code> للنصف الجنوبي.</li>
              <li><strong>نظام GPS / GNSS (GIS-Book p. 74):</strong> 24 قمر صناعي (21 عامل + 3 احتياطي)، الحد الأدنى <strong>4 أقمار</strong> للتثليث المكاني (<code>Trilateration</code>). الأنظمة: <code>GPS</code> (أمريكا)، <code>GLONASS</code> (روسيا)، <code>Galileo</code> (أوروبا).</li>
              <li><strong>ArcGIS مقابل QGIS (GIS-Book p. 76–85):</strong> <code>ArcGIS</code> تجاري بـ 3 مستويات (<code>ArcView → ArcEditor → ArcInfo</code>) و3 وحدات (<code>ArcMap, ArcCatalog, ArcToolbox</code>)؛ <strong><code>QGIS</code></strong> مجاني ومفتوح المصدر ويعمل على Windows وMac وLinux.</li>
            </ul>
          `
        }
      ]
    }
  ],
  recordings: [
    {
      title: "🔥 محاضرة ما بعد الميدتيرم (6 ديسمبر · 79 دقيقة) — الإسقاطات وUTM وGPS",
      badge: "أهم محاضرة للفاينل ★",
      recSrc: "GIS-Book",
      body: `
        <div class="callout callout-warn"><strong>اختصارات محذّر من حفظها للـ MCQ:</strong> <code>GCS</code>، <code>PCS</code>، <code>MSL</code>، <code>WGS 72</code>، <code>WGS 84</code>، <code>UTM</code>، <code>GPS</code>.</div>
        <ul>
          <li><strong>سؤال الدول والإسقاطات:</strong> أسطواني (مصر البر الرئيسي، ليبيا، السعودية) · مخروطي (<strong>سيناء</strong>، الأردن، فلسطين) · سمتي/دائري (أستراليا، قبرص، الجزر).</li>
          <li><strong>فخ MCQ منقول من الامتحان:</strong> عدد الإحداثيات على سطح الأرض = <strong>3</strong> (طول + عرض + ارتفاع Z)، مش 2!</li>
          <li><strong>تعريف الـ Geoid:</strong> مهم جداً في الامتحان (سطح غير منتظم بسبب اختلاف الجاذبية وكثافة الأرض).</li>
          <li><strong>ملغي من الامتحان:</strong> معادلات التحويل الرياضية المعقدة بين <code>GCS</code> و<code>(X, Y, Z)</code> مش جاية.</li>
        </ul>
      `
    },
    {
      title: "المحاضرة 1 (27 سبتمبر) — معايير المرجع العالمي الـ 4 والتعريفات",
      badge: "ملخص الريكورد",
      recSrc: "GIS-1",
      body: `
        <ul>
          <li><strong>سؤال امتحان سابق (Global Reference):</strong> عشان المرجع يكون عالمي لازم يحقق <strong>4 شروط: عالمي، ثابت لا يتغير، قابل للقياس، غير متكرر</strong> ← بس <strong>Lat/Long و X-Y-Z و Mercator</strong> هم اللي ينجحوا (أسماء المدن بتتكرر زي الإسكندرية 33 مرة وباريس 71 مرة!).</li>
          <li><strong>عدد الأنظمة الفرعية:</strong> العدد الكلي مفتوح، والحد الأدنى الأساسي <strong>4</strong>.</li>
          <li><strong>التعريف المطلوب:</strong> اكتب التعريف العام <strong>In General</strong> إلا لو طلب اسم عالم محدد.</li>
        </ul>
      `
    },
    {
      title: "المحاضرة 2 (4 أكتوبر) — قاعدة Mixed Pixel و What/Where/When",
      badge: "ملخص الريكورد",
      recSrc: "GIS-2",
      body: `
        <ul>
          <li><strong>سؤال بين السطور (Mixed Pixel):</strong> البيكسل يشيل قيمة واحدة بس: إما بـ <strong>قاعدة المساحة الغالبة (Dominant Area)</strong> أو <strong>نقطة المركز (Center-Point)</strong>.</li>
          <li><strong>أسئلة What / Where / When:</strong> <code>What</code> و <code>Where</code> دائماً مطلوبين، و <code>When</code> شرطي حسب تغير الظاهرة (يبقوا 2 أو 3 أسئلة).</li>
          <li><strong>جدول Raster vs Vector:</strong> مهم جداً للـ MCQ والصح والغلط.</li>
        </ul>
      `
    },
    {
      title: "المحاضرة 5 (25 أكتوبر) — الخرائط مقابل التقارير وعوامل الـ Scope",
      badge: "ملخص الريكورد",
      recSrc: "GIS-4",
      body: `
        <ul>
          <li><strong>MCQ مؤكد (Maps vs Reports):</strong> الخرائط للعلاقات الجغرافية، والتقارير للقيم الرقمية والجدولية.</li>
          <li><strong>العوامل الـ 5 المحددة للـ Scope (مهمة جداً):</strong> هدف المشروع (رقم 1)، البيانات المتاحة، المقياس المكاني، الفترة الزمنية، الدقة المطلوبة.</li>
          <li><strong>قواعد الكتابة:</strong> سؤال "اذكر/List" = عناوين فقط؛ سؤال عن نقطة واحدة = شرح كامل؛ <strong>مفيش رسم خرائط</strong>.</li>
        </ul>
      `
    },
    {
      title: "المحاضرة 6 (1 نوفمبر) — اختصارات WIMP/DTM والسيناريوهات الخارجية",
      badge: "ملخص الريكورد",
      recSrc: "GIS-4",
      body: `
        <ul>
          <li><strong>اختصارات MCQ:</strong> <code>WIMP</code> (Windows, Icons, Menus, Pointers)، <code>DTM</code>، <code>DEM</code>، <code>TIN</code>، <code>DTA</code>، <code>IR</code>، <code>DBMS</code>، <code>GUI</code>، <code>DSS</code>.</li>
          <li><strong>مبدأ أساسي:</strong> GIS والـ AI أنظمة دعم قرار (<code>DSS</code>) فقط ولا تتخذ القرار النهائي.</li>
          <li><strong>سيناريو خارجي متوقع:</strong> تحديد نوع التحليل والطبقات المطلوبة لمشكلة واقعية (مثل حزام 500م حول نهر، أو اختيار موقع مستشفى من 4 طبقات).</li>
        </ul>
      `
    }
  ]
};
