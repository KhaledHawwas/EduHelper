# Data Visualization — Lecture 1 Transcript (Sept 29)

> **Audio Duration:** ~33:43 (6 chunks × 6 minutes)  
> **Note:** Faithful transcript preserving Egyptian Arabic and English technical terms as spoken in the lecture. Personal names have been omitted.

---

## [00:00 – 06:00] Course Introduction, Project Expectations & What is Data Visualization

*[00:00 – 00:46 — Students settling in and ambient classroom noise before the lecture begins.]*

**Lecturer:**  
بصوا يا شباب، هناخد كورس الـ Visualization الترم ده إن شاء الله. المفروض إن إحنا بس نعرف يعني إيه Visualization، نبص على أنواع الداتا اللي إحنا نقدر نعمل عليها Visualize، إيه المشاكل اللي إحنا ممكن نشوفها، كلمة Visualization يعني إيه، وبعدين هتستخدموا Python أو هتشتغلوا على مكتبات الـ Python في السكشن.

كل واحد يجيب نوع — المفروض يعني يا ريت ما يبقاش CSV file. ناس تختار Image، ناس تختار Signal، أي نوع من أنواع الداتا، ونقدر إن إحنا نعمل لها حاجات الـ Machine Learning بأكتر من Algorithm، ونرسم أو نعمل Dashboard في الآخر بعد ما ناخد الـ Python. إن إحنا نعمل Interactive Dashboard، والـ Dashboard دي يبقى فيها أكتر من حاجة Real-time، ترسم لي أو تعمل لي Visualize للـ Classification بأكتر من شكل.

كورس الـ Data Visualization إنتم بتتعلموا إزاي لما بيديكم Figure، أو تقدروا إن إنتم تعملوا له Explore أو Analysis، وتقولوا: "آه، ده الشكل ده أنا عندي Noise هنا، في مشكلة هنا عندي مثلاً في الـ Correlation بتاع الداتا، الداتا دي شكلها مش كلها على بعضها Correlated / Uncorrelated"، وهكذا.

هو مش صعب خالص على فكرة. يعني إحنا هناخد في الأول ده، بناخد Data Matrix، بناخد شوية حاجات رياضة مسألة، وناخد... ممكن الناس بتوع AI أخذوا حاجات شوية كده معايا، هبقى أتأكد منهم هنا، بس الجزء ده اللي إحنا هنبدأ فيه إنتوا مفيش... إنتوا أول مرة AI وهما أول مرة ياخدوه معايا.

وهناخد جزء فيه Python، كل الـ Python Libraries بتاعة الـ Matplotlib، هنرسم بأكتر من حاجة بالـ Seaborn، الحاجات اللي بترسم بتاعة الـ Python. ما رسمتوش قبل كده؟ إنتوا ما أخدتوش حاجة... دول أخدوا معايا كتير.

*[Student asks a question about the Dashboard / practical project.]*

**Lecturer:**  
أيوة طبعاً، أمال أنا بقول إيه! هنعمل Dashboard، Interactive Dashboard، نـ Run مثلاً الـ Algorithm أو نـ Run الحاجة نلاقيها Real-time نعمل Dashboard، بأكتر من Figure للـ Classification أو Regression.

طب أخدتوا أي حاجة في الـ Python في الكلية دي؟  
*[Students respond: "أخدنا..."]*  
ولا أخدتوا Machine Learning ولا أخدتوا Regression؟ آه، ما عملتوش لسه الحاجات دي قبل كده أصلاً. طب نحطكم مع بعض... لأن دول أخدوا معايا كتير قوي السنة اللي فاتت.

يعني إحنا عايزين نعمل إن إنتوا ترسموا وتعملوا Run وترسموا Classification لداتا على طول مرسومة. المفروض هناخد بعد الجزء ده هناخد جزء Python، نعمل Dashboard تبقى Interactive وتبقى Online Real-time، بترسم لي الداتا وهي بتطلع وتنزل بأكتر من مكتبة وأكتر من Library.

بس خير إن شاء الله، الأول بسيط خالص وبعدين شوية مسائل، والجزء بتاعنا إن شاء الله كويس.

Data Visualization — لو إحنا نيجي نقول يا شباب كلمة Data Visualization، لو إحنا نيجي نبص على التعريف بتاعها، شايفين شوية الرسومات وشوية الـ Figures والحاجات اللي عندي؟ فإحنا المفروض إن إحنا هنتكلم عن Data Visualization: إزاي إن أنا أعمل Figure — يعني إيه أعمل Figure؟ أعمل رسمة، أعمل Visualize، عشان أـ Explore الداتا، عشان أـ Analyze الداتا.

*[03:54 – 04:39 — Brief administrative interruption about latecomers, course registration, and 4th-year students' schedule.]*

**Lecturer:**  
طيب، أنا بعمل Visualization، بعمل Dashboard، بقدر إن أنا أرسم شوية Figures عشان أـ Explore الداتا، عشان أعمل Analysis. الداتا بتبقى معمولة لها Analysis فانا عايز أعرف شوية Features وحاجات، Explore إن أنا أبص على كل الداتا، كل حاجة طالعة عندي أفهم الـ Intent بتاعها.

أنا واحد بتاع شركة وشغال بيعمل مثلاً في البورصة، شغال في Whatever، بدل ما يقعد يشوف أرقام ويشوف حاجات كتيرة، بيبقى عايز يشوف أربع خمس ست رسومات: السهم ده طلع، السهم ده نزل، And whatever.

أنا واحد في AI وعايز أرسم وأعمل Classification على System، بدل ما يقعد يجيب لي الأرقام، لا أنا عايز إن أنا أشوف قدامي كذا رسمة، والرسمة دي أفهمها.

فكلمة Visualize هي عبارة عن Figure بتعمل لي Visualization، أو تقدر إن هي تـ Explore وتوضح لي الحاجات تبقى بسيطة على الـ User، أو أسهل للـ User إن هو يفهمها أحسن ما يقعد يكتب أرقام.

وفي شوية كده حاجات لازم ناخد بالنا منها وإحنا بنرسم، وفي شوية يعني المفروض إن إحنا نعرفها أو نعملها في الكورس. خلاص؟

تعالوا بقى نبدأ من هنا: كلمة Visualization لما نيجي نقول، طب تعرفوا إيه الرسمة دي؟ أو إيه الـ Visualization ده؟  
*[Student replies briefly]*  
دي حاجة بتاعة الـ Astronomy، حاجات بتاعة الـ Space وبتاعة الـ Physics يعني. فالرسمة بتاعتها أو الناس اللي هي بتيجي تذاكرها صعبة قوي قوي قوي يعني إن هما يفهموها، فهما بيرسموا حاجة اسمها Spectral Analysis...

---

## [06:00 – 12:00] Spectral / Spatio-Temporal Data, Signals, and Explore → Analyze → Present

**Lecturer:**  
...أو Special / Spatial Time. يعني إيه؟ الرسمة دي أو الفرق بينها وبين الحاجات التانية إن فيها Time وفيها كمان Frequency.

يعني إحنا لما بنيجي نرسم، أو إنتوا تيجوا تشتغلوا على داتا على CSV file — الـ CSV file ده داتا Discrete ولا داتا عادية؟ الأرقام اللي عندكم دي داتا إيه؟ Discrete! بنرسم وبنكتب وبنعمل عليها حاجات. لكن هنا لما بنيجي نرسم ونعمل حاجة زي دي، المفروض يبقى عندنا الداتا بتاعتنا فيها Frequency وفيها Time كمان. ما بقدرش إن أنا أرسمها زي الداتا العادية، فلازم إن أنا عشان أرسم وأوضح الحاجات اللي إنتوا شايفينها دي بتبقى صعبة قوي.

فالناس بتوع علم الفيزياء، الـ Quantum، الناس دي بتضطر تعمل الـ Figures دي عشان توضح الداتا اللي المفروض إن هي معاها. عشان أرسم حاجة زي دي، أو الشكل ده مثلاً، معناها إن هي حاجة عندهم مثلاً في الفيزياء صعب قوي بالأرقام إن بني آدمين يفهموها، أو مثلاً هيحصل إزاي أماكن الزلزال، أماكن البركانيات، الكلام ده كله.

فإن أنا أعملها في Figure، وإن أنا أرسم حاجات الـ Astronomy، حاجات بتاعة الـ Solar Cell، إن أنا أرسم حاجات الـ Quantum والـ Physics بتبقى أسهل كتير في الفهم. بس عشان أقدر أرسم وأعمل كده... زي مثلاً عندي صور 2D، صور 3D، عندي صور فيها Frequency وTime، في حاجات بس بتستخدم الـ Discrete data والـ Tables، فبتفرق قوي إن أنا أشتغل على حسب نوع الداتا.

عشان كده بقولكم لو كل واحد هيعمل مشروع، يا ريت يعني مثلاً: خلينا في تالتة لو هيستخدموا CSV file ولسه أول مرة يعملوا على Algorithms مفيش مشكلة. إنتوا الناس القديمة اللي معايا واشتغلنا، تشتغلوا على Image، تشتغلوا على Signal، تجيبوا الداتا بتاعة صوت، تجيبوها صور، هيبقى أفضل كتير.

معايا؟ طيب، الداتا اللي عندنا دي شايفينها دي إيه؟ CSV أو Discrete file عادي. الداتا اللي هنا دي؟ دي عندي الداتا دي المفروض إن هي Signal، هي جاية Waves عندي موجودة، إن أنا أقدر أعمل إن هي تبقى Continuous، إن أنا إزاي إن أنا أشتغل أصلاً مع Signal Processing، وأقدر إن أنا أقطع الـ Signal وأفهم معنى الـ Signal ده إيه.

طب هو أنا هرسم وخلاص؟ لا! أنا كـ Computer Science أو كـ حد فاهم، المفروض إن أنا لما برسم، بفهم الرسمة دي يعني إيه. أنا عندي مثلاً Signal زي دي، الـ Signal دي ليها Amplitude وليها Frequency. يعني إيه Amplitude ويعني إيه Frequency؟  
يعني عندي الطول بتاع الموجة بتاعتها (اللي هي العلامة دي/الارتفاع) اسمه Amplitude، والـ Frequency بتتكرر قد إيه. فأنا لما بعمل الـ Value وبشوف شكل الداتا، لازم أبقى فاهم شكل الرسمة طالع عندي إزاي.

*[08:37 – 09:16 — Brief classroom interruption / attendance or student coming in.]*

**Lecturer:**  
عشان نشتغل في الـ Visualization، في ثلاث حاجات عندي مهمين قوي قوي:
1. الأول نعمل إيه؟ **Explore**
2. بعدين نعمل إيه؟ **Analyze** (Analysis)
3. وبعدين نعمل إيه؟ **Present**

**Explore يعني إيه؟**  
بشوف الـ Intent بتاعة الداتا. الداتا دي فيها Noise؟ الداتا دي لازم أشيل الـ Noise بتاعها؟ أعمل لها Augmentation لو عددها قليل؟ الداتا دي Correlated ولا لا؟ أفهم الـ Intent ومعنى إيه الداتا دي عشان أعرف أنا هشتغل عليها إزاي.

جايبة طالب، جايبة درجاته والـ GPA بتاعه، جايبة الدكاترة بتوعه والمرشدين. طب ما أنا هشوف الـ GPA، هيسجل مواد إيه، هعرف الـ GPA بتاعه دوت في أنهي سنة كان أحسن عشان أشوفه اتخصص... فإنتوا لازم تـ Explore يعني تبصوا في الداتا قوي من جواها وتشوفوا الداتا دي مفهومة ولا لا، تشيلوا منها الـ Noise، تعملوا الـ Average، تعملوا الـ Scaling، تعملوا الحاجات بتاعة الـ Preprocessing، فلازم إن إنتوا تـ Explore للداتا الأول، تفهموا الداتا دي عاملة إزاي.

**تاني حاجة المفروض إن إحنا نعملها مين؟ Analysis.**  
يعني إيه Analysis؟ في Hypothesis يعني في افتراضات، وفي إن شكل الداتا ده هيديك حاجة معينة أو لا، والافتراض دوت ممكن يبقى صح أو لا. فإحنا نعمل Analysis يعني بنحللها، وبنطلع منها نتائج وبنقعد نجربها: وهل اللي إحنا بنقوله ده هيطلع صح ولا لا؟

هل الراجل دوت عنده مرض؟ هل الراجل دوت الرسمة بتاعة الـ MRI بتقول إن في الـ Brain هنا في Tumor؟ وهل لما أنا أشتغل على الداتا وأطلع بالأرقام فعلاً مطابقة للرسمة ولا لا؟

فإحنا عندنا عشان نشتغل Visualization:
- لازم أـ Explore: أشوف الـ Intent اللي جوه الداتا، أفهمها، أشوف الداتا فيها Noise، أعمل Reduction للحاجات اللي هي Redundant. معايا يا شباب؟ دي كلمة Explore.
- بعدين أعمل Analysis: إن إحنا بنحلل البيانات، فأنا بحط افتراض عندي أو Hypothesis وأشوف إيه الافتراض، الرسمة دي عندي بتقول إن في ورم في الأشعة دي، هل الأرقام اللي أنا حللتها والـ Algorithm اللي شغلتها قالت كده ولا لا؟ إيه نسبة الـ Accuracy، إيه الـ Error بتاعتي، وهكذا.
- بعد كده أعمل مين؟ **Present**.

**Present:** أنا كدكتورة عايزة أعمل لكم Presentation أو أعمل... فهعمل Presentation عشان أشرح لكم المحاضرة بتاعتي. إنتوا هتشتغلوا مثلاً وتعملوا Presentation، هتعملوا Presentation مثلاً عندكم بالبرنامجين — مين اللي إنتوا بتحبوا تعملوا بيهم Dashboard على طول؟  
**Students:** Tableau و Power BI!  
**Lecturer:** Tableau و Power BI.  
Dependent على إيه؟ أرقام Statistics، وإنتوا مطلعين أصلاً الداتا ومرتبينها، وعاملين أكتر من Vector عندكم وحاطين Features، وفي الآخر Power BI بيرسم، صح ولا لا؟ بس Already الداتا اللي هتديها له دي لازم تديها له نضيفة، لازم مفيهاش Redundancy، لازم الداتا تكون فاهم معناها، وإنتوا فاهمين لما أطلع الـ Dashboard أقول لك ده يعني إيه الـ Figure ده، مش مطلعين لي Dashboard وخلاص!

بس ففي الـ Visualization إن أنا أعمل حاجة زي دي: ناس بتشتغل على Signal، ناس بتشتغل على Image، الناس اللي بتشتغل على Spectral Analysis والحاجات بتاعة الـ Astronomy اللي إحنا شايفينها، ناس بتشتغل Statistically على...

---

## [12:00 – 18:00] The Data Visualization Pipeline: Acquisition, Enhancement, Mapping, Rendering

**Lecturer:**  
...الـ Data والـ Dashboard والكلام ده كله. خلاص؟

دي معنى الـ Data Visualization والـ Steps اللي إحنا لازم ناخد بالنا منها إن إحنا نقدر نقول إن إحنا...

في **Pipeline**، في Flow كده بنمشي فيها لما نعمل Data Visualization. إيه أول حاجة؟
1. **Acquisition**
2. **Enhancement**
3. **Mapping**
4. وبعدين بنعمل مين؟ **Rendering** بتاعتي.

### 1. Data Acquisition
يعني إيه Data Acquisition؟ بالعربي كده... إزاي إن أنا أجمع الداتا.

بعمل Acquisition بحاجتين: يا **Real-time** يا **Offline**.
- **Real-time:** بلبس Sensor، عندي Sensor بيجيب لي الداتا. بس هي رخمة قوي قوي قوي وحلوة — اشتغلت Signal وشغلت على حاجات كتيرة قوي — بس بيبقى فيها تشويش، بيبقى فيها Noise. لو النور مفتوح أصلاً وحد بيعمل Blinking بالعين، هلاقي الـ Signal كلها طالعة بره غلط! فأنا Already عشان أعمل الـ Experiment ده عايزة معمل، عايزة حد يكون متخصص، عايزة Specialist أو دكتور أو حد يكون شاطر أصلاً فاهم معنى الـ Signal دي إيه، والدكتور قاعد يقول لي: "لا دي غلط، الراجل ده مثلاً اتحرك، أو النور مفتوح وعمال يرمش بعينه".
  فـ Already إن أنا أعمل Acquisition Real-time رخم بالأجهزة، بس طبعاً مفيدة وأحسن لو في Sensors والحاجات دي عشان بعمل قراية الداتا في نفس اللحظة. والنقل بتاعها بقى وإن إحنا نرفعها على Server وإن إحنا نعمل Transmission ليها بتبقى فيها مشاكل.
- **Offline:** طب إيه الطريقة التانية إن أنا أعمل Acquisition؟ Offline! باخد CSV file، باخد Dataset الناس كلها اشتغلت عليها وزيه... أي طالب في الدراسات العليا أو كلنا في مصر بيقعدوا في الحتة دي، بدل ما أقعد أشتغل Real-time وأعمل معمل ألاقي إن في Datasets موجودة. باخد بقى Dataset Already موجودة على Kaggle أو Dataset من جامعة معينة أو Lab تاني عملوا Experiment وأنا باخد الداتا بتاعتهم وأشتغل عليها. بتريحني كتير.

أنا لازم عشان أقيس الداتا وأعمل لها Acquisition تبقى مظبوطة. مش معناها إن هي من غير Noise فمش هعرف أشيلها، لا، إن الداتا Already صح. فاهمين قصدي؟

زي مثلاً زي عربيات الفولفو (Volvo) — مش هو بيقعد يسجل وعنده Sensors وبيقعد ياخد على طول القرايات؟ ممكن أصلاً للأسف في العربيات اللي بره والألماني والحاجات دي الـ Sensors بتاعتها بتعمل إن إنت لا قدر الله خبطت حد أو إن إنت في مطب أو حاجة وتطلع القراية بتاعتها غلط. فهي Already Real-time إن أنا أـ Process عليها وآخد منها Prediction صعبة جداً، بس في الـ Acquisition أهم حاجة إن أنا أجمع الداتا صح.

*[14:20 – 14:48 — Brief pause / classroom chatter.]*

### 2. Data Enhancement
**Lecturer:**  
تاني حاجة عندنا إيه؟ Data إيه؟ **Enhancement**! يعني إيه Data Enhancement؟

الداتا دي فيها Noise أو فيها مثلاً Peaks أو الداتا بتاعتي دي كلها... أنا باخد الـ GPA بتاعكم من كام؟ يعني خلينا نقول من 1 لحد كام؟ من 0 لـ 4. آه، في حد بيجيب 4؟ أيوة، واحد وأربعة... لحد كام؟ الشاطر قوي 3.9 أو 3.8.

طيب أنا لو هاخد الـ Dataset بتاعتي ولقيت الـ Dataset بتاعتي فيها ناس واصلة لأربعة ونص، والـ GPA بتاعتي فيها بالسالب! ينفع أشتغل على الداتا دي؟  
يا إما أعمل لها **Normalization** (تبقى بين 0 و 1)، يا إما أشيل الحاجات اللي هي بالغلط (Outliers / Errors)، يا إما لو لقيت حاجات Redundant أشيلها، يا إما الـ Missing الفاضي أعمل له **Fill** عن طريق الـ Average بتاع الداتا كلها.

فأنا لازم أول ما أخد الـ Acquisition، لازم إن أنا أشتغل عليها أنا كـ Software Engineer أو Data/Feature Engineer، أعدل بقى الداتا زي ما إنتوا عايزين.

اسم الله عليكم إنتوا بتعملوا ده طبعاً في كل الكورسات بتاعتكم... كلكم على Python بتاخدوا Copy و Paste الكود بتاع الـ Preprocessing وتحطوه على كل الداتا! هو يعني مش صح قوي، المفروض تبقى فاهم قوي وتشتغل صح على الداتا بتاعتك، على حسب الداتا. ماشي؟

### 3. Visualization Mapping
بعدين عندنا مين؟ **Mapping**! يعني إيه Visualization Mapping؟

ناس عندها كورونا وناس ما عندهاش. أنا جاية أعمل خريطة، أو بعمل حاجة Mapping مثلاً، فأنا عايزة إن أنا أقول الناس دي عندها والناس دي ما عندهاش، فبرسم شوية حاجات كده عشان أعرف بيها بالـ Color: الناس اللي عندهم مرض أوصفهم في الـ Mapping بـ 1، واللي ما عندهمش أخليهم كام؟ 2 (أو 0). ده Label أو Code.

أنا بعمل Mapping للـ Features: Vector بعمله Mapping لكل واحد منهم، فأنا كده بقدر بسهولة أعمل Mapping ليهم، يا برسمة يا بـ Color يا بأرقام، Whatever. دي كلمة Mapping.

في الـ Classification لما بنرسم الـ Classifier، بيجيب لي كل الناس دي في Class 1 ودول في Class 2، الناس دي 0 ولا 1، الناس دي عندها أو ما عندهاش، أحط ألوان. بأي طريقة ما بعمل Mapping للداتا بتاعتي.

*[16:56 – 17:45 — Brief chat with students about what courses they are taking this semester (Machine Learning, etc.).]*

**Lecturer:**  
فاهمين الـ Mapping؟ إزاي إن إحنا بنعمل Mapping للداتا، الناس اللي عندها مثلاً حاجة نعملها بلون معين، أو نعملها على رسمة معينة.

### 4. Rendering
وبعدين عندي مين في الآخر؟ **Rendering**!  
Rendering يعني إيه؟ أكيد عارفين Rendering يعني إيه، Gaming بقى وبتاع. Render يعني إيه؟

*[Student responds: "المنظر أو الرسم النهائي"]*  
**Lecturer:**  
Render يعني أنا عايزة الصورة...

---

## [18:00 – 24:00] Rendering (Dimensions), Scientific Visualization vs. Information Visualization

**Lecturer:**  
...أعرضها! لو هي 2D أو هي 3D أو حاجة أحولها لـ 2D. Rendering يعني أنا عندي أكتر من كام؟ كلمة Render إن الشاشة اللي قدامي تقدر إن هي تشوف الحاجة بالـ Level بتاع الـ X والـ Y.

إحنا عندنا 2D، وفي عندنا 3D، وفي عندنا One-dimensional (1D) عادي.  
- الـ 2D فيها مين؟ X و Y.
- الـ 3D فيها X و Y و Z.
- وفي عندنا كمان الـ 4D: يبقى X و Y و Z وفي عندنا Time!

فـ Rendering إن أنا أي حاجة أكبر عندي من 2D، أخليها في الشاشة أشوفها قدام عيني بأي Technique بقى: في الـ Gaming بقى عندكم، في العرض بقى في PlayStation، بتقدروا إن إنتوا الشاشة تشوفوا حاجات مختلفة بنضارة (VR) أو Whatever.

يبقى إحنا عندنا في الـ Visualization الأربع مراحل دول عشان أعمل Visualize للحاجة في الـ Pipeline بتاعتي:
**Acquisition → Enhancement → Mapping → Rendering**. خلاص؟

*[18:52 – 19:08 — Brief remark to a late student.]*

**Lecturer:**  
بصوا إحنا بندردش معاكم النهاردة: يعني إيه Visualize، يعني إيه Spectrum / Spectral Map، يعني إيه مثلاً حاجة فيها Time، يعني إيه Spectral Analysis.

Spectral مثلاً لما يجيب لكم Brain (المخ)، أو يجيب لكم حاجات Phenomena طبيعية، أو الفيضانات، أو الـ Astronomy، أو الـ Quantum بتاعة الفيزياء — فالحاجات دي لما الناس بتيجي ترسمها بترسمها في 3D أو 4D، وبتعمل فيها Frequency و Time.

الداتا الـ CSV، الداتا بتاعتنا، الأرقام العادية، كل ده بيتعامل عادي خالص بالـ Plot اللي إنتوا عارفينه، بكل اللي إنتوا بترسموه في الـ Graph، بنحط أرقام عادية وهكذا.

فالرسمة اللي عندي دي اللي مهتم بيها أو بيعملها:
- دي **Info Visualization** (Information Visualization — InfoVis)
- ودي **Scientific Visualization** (SciVis)

فالناس العلماء بتوع الفيزياء وبتوع الـ Astronomy والـ Space والقصص دي كلها بيهتموا بالحاجة اللي اسمها **Spatio-Temporal**. إيه Spatio-Temporal دي؟  
*[Student answers: "مهتم بالمكان والزمان"]*  
اللي فيها حاجتين: حيز أو مكان (**Spatial**) و **Temporal** اللي هو الزمن (Time). لكن أنا لو Info (Information Visualization) بتبقى أرقام وجداول عادية.

*[20:30 – 21:47 — Administrative discussion about WhatsApp/Telegram group, lecture timing, and projector/smartboard issues earlier that morning.]*

**Lecturer:**  
إيه الفرق بين الاتنين؟ قلت دي اسمها إيه ودي اسمها إيه؟  
دي **Scientific Visualization** ودي مين؟ **Info Visualization**.
- **Scientific Visualization:** مهتمة بالـ Spatio-Temporal، أو Spectral Analysis، أو الصور اللي هي أصلاً فيها حيز (Space) وفيها Time.
- **Info Visualization:** ها؟ الداتا الـ Sampled، الـ Discrete، الداتا العادية، اللي هي الجدول اللي فيه بيانات وأرقام. خلاص؟

فعشان نيجي نهتم بده: في ناس بتهتم بالـ Medical، في ناس في حاجات الـ MRI (عارفين الـ MRI الرنين؟) والـ X-Ray. الحاجات دي ما أقدرش أترجمها أو أحولها لأرقام غير في حالات بسيطة؛ الأحسن فيها إن أنا أشتغل عليها كـ Image Processing أو Spatio-Temporal Analysis، أقوم محولاها لحاجة شبه الحاجات دي لأن النقط عندهم هي ليها معنى وأنا عندي ليها معنى. لكن لو حاجة علمية كلها بتتحول لـ Pixels وأرقام ما بتبقاش صحيحة قوي بالذات في الحاجات اللي معدية الـ 2D.

فهنا الناس دي اللي بتشتغل في الـ Visualization لازم تبقى عايزة إن هي ترسم حاجة زي دي وتبقى فاهماها. أنا نفسي إن إنتوا تشتغلوا على داتا Spatio-Temporal زي دي، سنة رابعة عملوها. معلش تالتة عشان لسه أول مرة ياخدوا معايا، خليكوا إنتوا CSV file عادي نشتغل Visualization بتاعتنا، والباقي يا Signal يا Image!

اتفقنا؟ تجيبوا لي Dataset يا Signal يا تجيبوا Dataset Image، وهنعمل Dashboard — Online Dashboard — بعد ما أخلص لكم الـ Matplotlib والـ Seaborn في الـ Python، هنعمل Real-time Dashboard إن إحنا لما بنعمل حاجة تطلع لي الـ Visualization بتاعتها. هتنفعكم في مشروع التخرج وهتنفعكم في حاجات كتيرة. و Already السكشن هيبقى زيه، يعني أنا هشرح Python وهشرح لكم الـ Libraries بتاعته. خلاص؟

*[23:37 – 23:45 — Brief side conversation among students.]*

**Lecturer:**  
طب حد يقول لي **Structured** و **Unstructured** و **Hierarchical / Tree**... إيه الفرق لما برسمهم؟ أقولك أنا رسمت Structured Data، واشتغلت على Text — تعرفوا الفرق بينهم؟

---

## [24:00 – 30:00] Data Types (Structured, Unstructured, Hierarchical), Color Scales, Luminance Equation & Chart Design

**Lecturer:**  
كل واحد يقول لي حاجة: **Structured Data** زي إيه؟  
**Students:** زي الـ Database، الـ CSV، Tables.  
**Lecturer:** Structured Data حاجة Structured زي الـ Database، أي File عندك CSV، أي Table إن شاء الله.

**الـ Unstructured؟**  
*[Student: "أي حاجة مش منظمة، زي الفيديو والصوت"]*  
**Lecturer:** زي السوشيال ميديا، الفيسبوك، ملفات الفيديو والصوت. ما أقدرش إن أنا أشتغل على Unstructured Data بسهولة! حتى الـ LLMs، الناس اللي بتشتغل معايا رسائل ماستر على ChatGPT وكده، قول لحد بس يعمل لك Analysis عليها — صعبة جداً!  
فالـ Unstructured أصعب كتير من الـ Structured، لأن الـ Unstructured: Unlabeled، فيها أكتر من Type، بتبقى صعبة قوي قوي.

فإنتوا عندكم Structured، Unstructured، وفي حاجة اسمها **Semi-structured** (زي XML و JSON) و **Hierarchical**!  
**Hierarchical يعني إيه؟**  
*[Student: "زي الـ Tree، حاجة جوه حاجة، هرمي"]*  
**Lecturer:** دي الـ Structure زي الـ Tree اللي بتعمل Parsing، بيعمل بيه NLP، بيعمل Parsing لحاجة لازم أوصل للـ Root. الـ Hierarchy دي فيها Histogram وفيها الحاجات اللي فيها مقارنات وفيها الجزء زي ما هو بيقول ممكن إن إحنا نشتغل على حاجات Tree / هرمية.

*[25:47 — Lecturer shows a visualization slide (a mortality / map visualization with a flawed color scale).]*

**Lecturer:**  
طب حد يعرف الرسمة دي فيها غلط إيه؟ Visualize إيه الـ Wrong اللي فيها؟  
مش Noise، بصوا عليها من حتة تانية... قولوا لي كده إيه المشكلة في الرسمة؟  
*[Student whispers: "الألوان، الـ Top والـ Bottom زي بعض"]*  
**Lecturer:** بصوا كده: الـ Top أهو وعندي مين الـ Bottom! هل ينفع إن أنا أعمل Visualize للوفيات، أكبر عدد يزيد وأقل عدد يتحط له نفس الـ Color؟!  
هل ينفع إن أنا أعمل من أول الـ Black الغامق الـ Dark ده، وبعدين اللي بعده على طول أقوم عاملة لون فاتح؟  
فإنت كـ Visualization لما تيجي ترسم وتعمل الـ Color، لازم تراعي وإنت بتعمل حاجة زي دي إن تدرج الألوان يكون سهل للـ User، العين تقدر تفرق بينه وهكذا.

دي زي Heat Map كده، زي الـ Heat Map اللي إحنا بنطلعها.  
ودي الـ Grayscale بقى، الناس اللي شغالين UI / UX بيستخدموا Palette معينة ويقولوا لي يا دكتور هنعمل في الموبايل ودي الـ Degree بتاعتنا، بنحط ألوان معينة.

مين أكتر حاجة شغالين بيها أو الناس بتشتغل بيها؟ الـ **RGB** (Red, Green, Blue) وفي حاجة اسمها الـ **CMYK / HSV / CIE**... شايفين دول؟ اللي فيهم الـ Palette بتاعة الألوان اللي هما أصلاً الناس بتختار يا إما RGB يا إما كذا، وبيختاروا الـ Colors الموجودة عندهم على حسب درجات الألوان.

هنا بيقولك دي مش واضحة أو مش حلوة، لما غيرنا الـ Visualization في الألوان بقت أحسن.

دي **معادلة (Equation)** بتاعة إن العين تبقى مرتاحة (Luminance / Eye Comfort): لو إنت حطيت الأخضر أكتر بنسبة كام؟ **59%** (0.59 Green).  
دايماً لما بتحط اللون الـ **Green** أكتر، والـ **Blue** بياخد **11%** (0.11 Blue)، والـ **Red** بياخد **30%** (0.30 Red).

*[27:33 – 27:49 — Brief pause while switching slides.]*

**Lecturer:**  
بيقولك هنا مثلثات إن العين بتبقى مرتاحة عند أنهي درجة: الـ **CRT** دي اللي هي شاشات الكاثود القديمة قوي، درجة الـ Green والـ Red والـ Blue عند أنهي درجات، إن أنا إزاي أعمل بس كل درجة وكل لون على حسب العين على حسب CRT أو LED. كلها حاجات في الـ Visualization.

> **ملاحظة مهمة من الدكتورة:**  
> بصوا، اللي أنا بعمله Skip أو مش مهم يعني **مش هيجي منه سؤال**. اللي أنا شرحته وقلته ده اللي [مهم/معانا]. يعني الـ Slides اللي أنا شايفة مش فيها حاجة مهمة وعديتها خلاص.

### Chart & Plot Comparisons (Good vs. Bad Visualization)
إيه الفرق بين الاتنين دول مثلاً يعني؟ إيه الفرق بين ده وده؟  
*[Student: "الـ Grid موجودة"]*  
**Lecturer:** الـ Grid موجودة! طيب مين أحسن: اللاين ده ولا ده؟ هو مش فارق قوي بينهم يعني، بس لو أنا مثلاً بصيت على حاجة زي كده *[switches to next slide with two scatter/line plots]*...

مين أحسن ومين أوحش؟ أحسن واحد اللي على الشمال ولا اللي على اليمين؟  
*[Students answer]*  
ليه؟ لأن هو Already مديني نفس القراية، ده لو عندي داتا كتيرة قوي وعندي الداتا بالمنظر ده (مكدسة/ملزقة في بعض) ما أعرفش أعمل لها Explore ولا أعرف المشكلة فين. فخليني أرسم نفس البيانات وهي Normalized وعندي الـ X والـ Y متوزعة بالشكل ده، هتكون واضحة خالص.

ودي برضه هنا بيقولك مين الأحسن: لما تعمل Visualize لأي رسمة، تحتاج تعمل Grid ولا لا؟ تخلي اللاين بتاعك... ده غلط: ما تبدأش من 316! الأحسن إن أنا أبدأ من مين؟ من أول الـ Figure أو أخليه يبدأ من عندي من الـ **Zero Scale**. لو أنا عملت Zero Scale أو بدأت من الأول أحسن ما أعمله مقصوص كده.

لو أنا هعمل بيانات معينة وهي Correlated أو Non-correlated أو جنب بعض، ما أعملهاش لازقة في بعض — أكبر الـ Grid بتاعتي، أكبر الـ Scale بتاعتي، وهكذا. هو بيقولك بس إزاي تـ Visualize الحاجة كويس.

---

## [30:00 – 33:43] Improving Visualization Efficiency, Upcoming Topics (Chapter 2 & SNA) & Wrap-up

**Lecturer:**  
الرسمة دي ولا دي أحسن؟ اللي فوق ولا اللي تحت؟ بس اللي تحت إنت حاسس أصلاً إن الـ X بتاعتي... هي دي نفس الداتا بس لو واحد مهم قوي إن هو يعرف هنا القيم عاملة إيه.

*[30:30 – 30:58 — Brief interruption from someone entering the hall / passing by.]*

**Lecturer:**  
بصوا: **Improving Efficiency** وإزاي نعمل **Improve للـ Understanding** — إزاي إن أنا أخلي الرسمة بتاعتي كويسة؟
- **Reduce Clutter / Noise:** يعني إحنا نقلل الحاجات اللي عندي اللي بتشتت أو الزيادات.
- الـ Visualization بتاعتي تشتغل على Graphical Elements كويسة.
- نستخدم Scale كويس، Reference Grid تبقى واضحة وهكذا.
- إزاي إن أنا أـ Understand كويس الـ Explanation بتاعتي، الداتا أعمل لها Scaling صح، أعمل Alignment فيها، وهكذا.  
يعني دي حاجات عادية زي Summary للـ Slides اللي فاتت.

*[31:43 — Shows a diagram / figure to test understanding.]*  
ده إيه؟ ده إيه يا شباب؟ الرسمة دي بتقول إيه؟  
من اللي أنا قلته مش فاهمينها؟ أي حاجة في الـ 3D بقى... طب بصوا عليها وهتفكروا فيها المرة الجاية، تاخدوا فكرة بس عن الرسمة دي.

معلش نشوف بس حاجة مهمة، ده **Chapter 2**:  
- ده الـ Types بتاعة الـ Data، وإيه الفرق بينها.
- ده **Social Network Analysis (SNA)** — أخدتوا Social Network Analysis ولا ما أخدتوهاش معايا؟ هناخدها حلوة قوي، إزاي إنت على الفيسبوك عارفين بعض، إزاي بتعمل Neighbors وتعمل Node و Edges زي ما إنتوا شايفين، ترسم حاجات زي Graphs، واللي بعد كده اسمها **GNN** (Graph Neural Networks).
- ده Chapter 2 بقى: إيه أنواع الداتا، Attributes يعني إيه... أخدتوا معايا ده؟  
*[Students: "أيوة!"]*  
طب عموماً هنشوف أخدنا ده ولا لا وناخده إن شاء الله المرة الجاية نكمله، ولسه في مسألة هنديها لكم.

*[33:22 – 33:43 — Taking attendance and answering a quick question about sections/schedule. Lecture ends.]*
