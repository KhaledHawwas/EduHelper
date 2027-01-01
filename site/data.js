window.EDU_DATA = {
  courses: [
    {
      id: "ml",
      name: "Machine Learning",
      date: "2026-12-30",
      dateLabel: "Wed, 30/12/2026",
      time: "1:00 – 3:00 PM",
      ready: true,
      note: "50 marks: 25 MCQ (write letter only) + 25 Essay/Problems (no code). Calculators allowed; NO pencil. Covers 3 textbook parts + CNN size formula & example + 140 official MCQs."
    },
    {
      id: "dv",
      name: "Data Visualization",
      date: "2026-12-31",
      dateLabel: "Thu, 31/12/2026",
      time: "1:00 – 3:00 PM",
      ready: true,
      note: "Part 1 slides 1–110 + all slide problems (Ordinal & Mixed excluded). Part 2 Python slides 1–100 (stops at Folium MarkerCluster)."
    },
    {
      id: "iot",
      name: "Internet of Things (IoT)",
      date: "2027-01-04",
      dateLabel: "Mon, 04/01/2027",
      time: "1:00 – 3:00 PM",
      ready: false,
      note: "2025 final was 40 MCQ + 5 Written from the IoT Question Bank. Remember to complete the Huawei HCIA IoT course for coursework grades."
    },
    {
      id: "gis",
      name: "GIS",
      date: "2027-01-14",
      dateLabel: "Thu, 14/01/2027",
      time: "1:00 – 3:00 PM",
      ready: true,
      note: "100% source-based guide covering GIS-1..5, Generalization (10 methods), Book Ch. 6–7 (UTM/GNSS/QGIS), visual diagrams, exact lists, comparisons & 24 MCQs."
    },
    {
      id: "mm",
      name: "Multimedia",
      date: "2027-01-17",
      dateLabel: "Sun, 17/01/2027",
      time: "1:00 – 3:00 PM",
      ready: false,
      note: "Main slides, define & compare summary, and Sections 1–5."
    },
    {
      id: "mobile",
      name: "Mobile Application",
      date: "2027-01-18",
      dateLabel: "Mon, 18/01/2027",
      time: "1:00 – 3:00 PM",
      ready: false,
      note: "Grading: Project 35 | Midterm 15 | Final 50. Covers Lectures 1–4 and core summaries."
    },
    {
      id: "trends",
      name: "New Trends in IS",
      date: "2027-01-20",
      dateLabel: "Wed, 20/01/2027",
      time: "1:00 – 3:00 PM",
      ready: false,
      note: "Knowledge Representation, Propositional Logic, Inference Rules, Knowledge Graphs, and Fuzzy Logic."
    },
    {
      id: "gp",
      name: "Graduation Project",
      date: "2027-01-21",
      dateLabel: "Thu, 21/01/2027",
      time: "10:00 AM / Supervisor-scheduled",
      ready: false,
      note: "Project 1 discussion timing and deliverables are confirmed individually by each team's supervisor."
    }
  ],

  dv: {
    lectures: [
      {
        id: "ch1",
        title: "Chapter 1 — Data Visualization Fundamentals (Slides 1–46)",
        badge: "Official Slides",
        sections: [
          {
            heading: "History, Definitions & Core Goals (pp. 6–10)",
            html: `
              <ul>
                <li><strong>History:</strong> Visualization is an old, intuitive step (graphical illustration) — e.g., <strong>Leonardo da Vinci (1452–1519)</strong> anatomical drawings.</li>
                <li><strong>1987 (NSF + ACM):</strong> NSF launched <em>"Visualization in Scientific Computing"</em>; an ACM panel coined <em>"Scientific Visualization"</em> — the use of computer graphics for the analysis and presentation of computed or measured scientific data.</li>
                <li><strong>1989 (Oxford English Dictionary):</strong> To form a mental vision, image, or picture of something not visible or abstract; to make visible to the mind or imagination.</li>
                <li><strong>1998 (Schroeder et al., The Visualization Toolkit):</strong> Visualization transforms data into images that effectively and accurately represent information about the data.</li>
                <li><strong>Core Definition:</strong> A <em>"tool to enable a User insight into Data"</em> — turning invisible into visible so people can understand intuitively. Inter-disciplinary field.</li>
                <li><strong>Three Goals of Visualization:</strong>
                  <ul>
                    <li><strong>Explore:</strong> Nothing is known → used for data exploration.</li>
                    <li><strong>Analyze:</strong> There are hypotheses → used for verification or falsification.</li>
                    <li><strong>Present:</strong> Everything is known → used for communication of results.</li>
                  </ul>
                </li>
              </ul>
            `
          },
          {
            heading: "Pipelines & Evolution of Visualization Research (pp. 11–13)",
            html: `
              <ul>
                <li><strong>A Visualization Pipeline (4 stages):</strong> <code>Data acquisition</code> (generated/collected) → <code>Data enhancement</code> (processed) → <code>Visualization mapping</code> (mapped to visual primitives: colors, geometry) → <code>Rendering (ND → 2D)</code> (images generated).</li>
                <li><strong>Data Visual Analytic Pipeline (5 stages):</strong> <code>Data acquisition</code> → <code>Data pre-processing</code> → <strong><code>Analysis</code></strong> (feature detection, structure extraction, statistical analysis) → <code>Visualization mapping</code> → <code>Rendering (ND → 2D)</code>.</li>
                <li><strong>Evolution of Visualization Research:</strong> Direct visualization → derived information visualization · Simple data → complex data · Representing data with fidelity → revealing new findings · Scientific visualization → InfoVis, bio-vis, geographical data vis, and beyond.</li>
              </ul>
            `
          },
          {
            heading: "SciVis vs. InfoVis & Data Domain (pp. 14–15, 46)",
            html: `
              <div class="table-card"><table class="data-table">
                <thead><tr><th>Aspect</th><th>Scientific Visualization (SciVis)</th><th>Information Visualization (InfoVis)</th></tr></thead>
                <tbody>
                  <tr><td>Data Space</td><td>Physical space, spatio-temporal (2–4 dimensions, 3D + time)</td><td>Abstract, high-dimensional (&gt;&gt; 4 dimensions)</td></tr>
                  <tr><td>Nature</td><td>Continuous events in continuous space, discrete (sampled) representation</td><td>Discrete in nature</td></tr>
                  <tr><td>Examples</td><td>Physics, chemistry, geo-science, medical-biological, climate, oceanography, energy</td><td>Financial, marketing, HR, statistical, social media, political</td></tr>
                  <tr><td>Features</td><td>Well-defined</td><td>Not well-defined (finding patterns, clusters, voids, outliers)</td></tr>
                  <tr><td>Data Types</td><td>Scalar, Vector-valued, Tensor</td><td>Graph, Tree, Hierarchy, Unstructured, Text</td></tr>
                </tbody>
              </table></div>
              <p style="margin-top:0.75rem;"><strong>Data Representation (p. 46):</strong> Scientific data has domain <code>3D + time (n &lt; 4)</code> with scalar/vector/tensor values; Information data has <code>nD (n &gt; 3)</code> with heterogeneous values.</p>
            `
          },
          {
            heading: "Using Colors Wisely & Luminance Contrast (pp. 16–31)",
            html: `
              <ul>
                <li><strong>Transfer Function Color Scales:</strong> Gray scale · Intensity interpolation · Saturation interpolation · Two-color interpolation · Rainbow scale · Heated object interpolation · Blue-White-Red.</li>
                <li><strong>Core Color Scale Rule:</strong> Given any 2 colors, make it intuitively obvious which represents <em>"higher"</em> and which represents <em>"lower"</em> — and match the <strong>dynamic range</strong> to your data.</li>
                <li><strong>Pre-Established Color Meanings (do not fight them):</strong>
                  <strong>Red</strong> (Stop, Off, Dangerous, Hot, High stress, Oxygen, Shallow, Money loss) ·
                  <strong>Green</strong> (On, Plants, Carbon, Moving, Money) ·
                  <strong>Blue</strong> (Cool, Safe, Deep, Nitrogen).
                </li>
                <li><strong>Luminance Contrast:</strong> Color alone doesn't cut it — luminance contrast is crucial: <code>Y = 0.3R + 0.59G + 0.11B</code>, with recommended contrast <code>ΔL* ≈ 0.40</code> or higher.</li>
                <li><strong>Device &amp; Perception Rules:</strong> Account for different <strong>Color Gamuts</strong> across monitors/projectors · Limit total number of colors · Perception changes with surrounding color, proximity, viewing duration, and sudden intensity changes · Beware of <strong>Mach Banding</strong>, <strong>Color Vision Deficiencies (CVD)</strong>, and <strong>Color Pollution</strong>.</li>
              </ul>
            `
          },
          {
            heading: "10 Principles for Plots (pp. 32–45)",
            html: `
              <ul>
                <li><strong>Improve Vision (5):</strong>
                  (1) Reduced clutter, make data stand out ·
                  (2) Visually prominent graphical elements (lines shouldn't obscure points; separate overlapping/superposed datasets into adjacent plots if needed) ·
                  (3) Proper scale lines &amp; data rectangle (2 scale lines per axis, margins, 3–10 outward tick marks per axis) ·
                  (4) Reference lines, labels, notes, keys only when necessary without obscuring data ·
                  (5) Superposed datasets must have separable symbols.
                </li>
                <li><strong>Improve Understanding (5):</strong>
                  (1) Provide explanations &amp; draw conclusions ·
                  (2) Use all available space (fill data rectangle; only start from zero if needed) ·
                  (3) Align juxtaposed plots (matching scales &amp; aligned axes) ·
                  (4) Use log scales when appropriate (percentage change, multiplicative factors, skewness) ·
                  (5) Bank to 45° (optimize aspect ratio).
                </li>
              </ul>
            `
          }
        ]
      },
      {
        id: "ch2_1",
        title: "Chapter 2.1 — Data Objects & Attribute Types (Slides 47–57)",
        badge: "Official Slides",
        sections: [
          {
            heading: "Types of Data Sets & Characteristics of Structured Data (pp. 48–52)",
            html: `
              <ul>
                <li><strong>(1) Record Data:</strong> Relational records/tables · Data matrix (numerical matrix, crosstabs) · Transaction data (TID + items) · Document data (term-frequency vector/matrix).</li>
                <li><strong>(2) Graphs &amp; Networks:</strong> Transportation networks · World Wide Web · Molecular structures · Social or information networks.</li>
                <li><strong>(3) Ordered Data:</strong> Video data (sequence of images) · Temporal data (time-series) · Sequential data (transaction sequences) · Genetic sequence data.</li>
                <li><strong>(4) Spatial, Image &amp; Multimedia Data:</strong> Spatial (maps), Image, Video.</li>
                <li><strong>4 Characteristics of Structured Data:</strong> <strong>Dimensionality</strong> (curse of dimensionality) · <strong>Sparsity</strong> (only presence counts) · <strong>Resolution</strong> (patterns depend on scale) · <strong>Distribution</strong> (centrality and dispersion).</li>
                <li><strong>Data Objects:</strong> Represent entities (customers, patients, students) — also called samples, examples, instances, data points, objects, tuples. Database <strong>rows = data objects</strong>; <strong>columns = attributes</strong>.</li>
              </ul>
            `
          },
          {
            heading: "Attribute Types & Discrete vs. Continuous (pp. 54–57)",
            html: `
              <div class="table-card"><table class="data-table">
                <thead><tr><th>Attribute Type</th><th>Official Slide Definition</th><th>Examples</th></tr></thead>
                <tbody>
                  <tr><td><strong>Nominal</strong></td><td>Categories, states, or "names of things" (no order)</td><td>Hair color, marital status, occupation, ID numbers, zip codes</td></tr>
                  <tr><td><strong>Binary</strong></td><td>Nominal with 2 states (0, 1): <strong>Symmetric</strong> (both outcomes equally important) vs. <strong>Asymmetric</strong> (outcomes not equal; assign 1 to most important)</td><td>Symmetric: gender · Asymmetric: medical test (HIV positive = 1)</td></tr>
                  <tr><td><strong>Ordinal</strong></td><td>Meaningful order (ranking), magnitude between successive values unknown</td><td>Size {small, medium, large}, grades, army rankings, {freshman..senior}</td></tr>
                  <tr><td><strong>Interval</strong></td><td>Equal-sized units, ordered, <strong>no true zero-point</strong></td><td>Temperature in °C or °F, calendar dates</td></tr>
                  <tr><td><strong>Ratio</strong></td><td><strong>Inherent zero-point</strong> (order of magnitude / "twice as high" valid)</td><td>Kelvin (10°K = 2×5°K), length, counts, monetary quantities</td></tr>
                </tbody>
              </table></div>
              <ul style="margin-top:0.75rem;">
                <li><strong>Slide Check Questions (p. 54):</strong> Student ID → <strong>Nominal</strong> · Eye color → <strong>Nominal</strong> · Color in physics spectrum → <strong>Ratio</strong> (wavelength).</li>
                <li><strong>Discrete vs. Continuous (p. 57):</strong> <strong>Discrete</strong> has finite or countably infinite values (zip codes, profession, words; integer variables; <em>binary is a special case of discrete</em>). <strong>Continuous</strong> has real numbers (temperature, height, weight; floating-point variables with finite digits).</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "ch2_2",
        title: "Chapter 2.2 — Basic Statistical Descriptions & Plots (Slides 58–76)",
        badge: "Official Slides",
        sections: [
          {
            heading: "Central Tendency, Skewness & Dispersion (pp. 59–66)",
            html: `
              <ul>
                <li><strong>Mean (algebraic measure):</strong> Sample <code>x̄ = (1/n) Σ xᵢ</code> · Population <code>μ = (Σ x)/N</code> · Weighted mean <code>(Σ wᵢxᵢ)/(Σ wᵢ)</code> · <strong>Trimmed mean</strong> chops extreme values (e.g., Olympics gymnastics scoring).</li>
                <li><strong>Median:</strong> Middle value (odd) or average of middle two (even). For grouped data: <code>L₁ + ((n/2 − (Σfreq)ₗ) / freq_median) × width</code>.</li>
                <li><strong>Mode:</strong> Most frequent value (unimodal, bimodal, trimodal). Unimodal empirical formula: <code>mean − mode = 3 × (mean − median)</code>.</li>
                <li><strong>Symmetric vs. Skewed:</strong> Symmetric (<code>mean = median = mode</code>) · Positively skewed (right tail: <code>mode &lt; median &lt; mean</code>) · Negatively skewed (left tail: <code>mean &lt; median &lt; mode</code>).</li>
                <li><strong>Variance &amp; SD:</strong> Algebraic, scalable (can be computed incrementally from <code>Σ xᵢ</code> and <code>Σ xᵢ²</code>). Sample uses <code>n − 1</code> (<code>s², s</code>); Population uses <code>N</code> (<code>σ², σ</code>).</li>
              </ul>
            `
          },
          {
            heading: "Graphic Displays of Basic Statistical Descriptions (pp. 67–76)",
            html: `
              <ul>
                <li><strong>Five-Number Summary &amp; Boxplot (p. 68):</strong> <code>min, Q₁ (25th), median (Q₂), Q₃ (75th), max</code>. <code>IQR = Q₃ − Q₁</code> (box height). Whiskers extend to min/max; <strong>outliers</strong> beyond <code>1.5 × IQR</code> plotted individually.</li>
                <li><strong>Histogram vs. Bar Chart (p. 70):</strong>
                  <ul>
                    <li>Histograms show <strong>distributions</strong> of binned quantitative data; Bar charts <strong>compare</strong> categorical variables.</li>
                    <li>Bars can be reordered in bar charts, <strong>not</strong> in histograms.</li>
                    <li>In histograms, <strong>bar area</strong> denotes value (crucial when bin widths aren't uniform), whereas in bar charts <strong>bar height</strong> denotes value.</li>
                  </ul>
                </li>
                <li><strong>Histograms Often Tell More than Boxplots (p. 71):</strong> Two datasets can have identical five-number summaries (same boxplot) but very different underlying distributions.</li>
                <li><strong>Quantile Plot (p. 72):</strong> Displays <em>all</em> sorted data <code>xᵢ</code> paired with <code>fᵢ</code> (~<code>100·fᵢ%</code> of data ≤ <code>xᵢ</code>), showing both overall behavior and unusual occurrences.</li>
                <li><strong>Quantile-Quantile (Q-Q) Plot (p. 73):</strong> Graphs quantiles of one univariate distribution against another to check for a shift (e.g., Branch 1 vs. Branch 2 unit prices).</li>
                <li><strong>Scatter Plot (pp. 74–76):</strong> First look at bivariate data for clusters, outliers, and positive / negative / zero correlation.</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "ch2_3",
        title: "Chapter 2.3 — Categorization of Visualization Methods (Slides 77–93)",
        badge: "Official Slides",
        sections: [
          {
            heading: "Why Data Visualization & The 5 Method Categories (pp. 78–93)",
            html: `
              <p><strong>Why Data Visualization (p. 78):</strong> Gain insight by mapping data onto graphical primitives · Qualitative overview of large datasets · Search for patterns, trends, structure, irregularities, relationships · Find interesting regions &amp; parameters for quantitative analysis · Visual proof of computer representations.</p>
              <ul>
                <li><strong>1. Pixel-Oriented (pp. 79–80):</strong> For <code>m</code> dimensions, create <code>m</code> windows; record's <code>m</code> values map to <code>m</code> pixels at corresponding positions (color = value). <strong>Circle Segments</strong> save space and show connections across dimensions (~265,000 50-D items).</li>
                <li><strong>2. Geometric Projection (pp. 81–85):</strong> Direct visualization (ribbons with twists) · <strong>Scatterplot Matrices</strong> (<code>k(k−1)/2</code> distinct scatterplots) · <strong>Landscapes</strong> (3D perspective terrain after 2D spatial transform) · Projection pursuit · Prosection views · Hyperslice · <strong>Parallel Coordinates</strong> (<code>n</code> equidistant axes scaled to <code>[min, max]</code>; each item = polygonal line).</li>
                <li><strong>3. Icon-Based (pp. 86–87):</strong> <strong>Chernoff Faces</strong> (maps variables to 10 facial features, e.g., eyebrow slant, eye size, nose size, mouth shape) · Stick Figures · Shape coding · Color icons · Tile bars (document retrieval feature vectors).</li>
                <li><strong>4. Hierarchical (pp. 88–91):</strong> <strong>Dimensional Stacking</strong> (n-D space partitioned into stacked 2D subspaces; important attributes on outer levels; good for low-cardinality ordinal; hard beyond ~9 dims) · Worlds-within-Worlds · <strong>Tree-Map</strong> (screen-filling, alternating x/y partitioning) · Cone Trees · <strong>InfoCube</strong> (3D nested semi-transparent cubes).</li>
                <li><strong>5. Complex Data &amp; Relations (pp. 92–93):</strong> <strong>Tag Cloud</strong> (user-generated tags; importance = font size/color) · <strong>Social &amp; Information Networks</strong> (non-numerical network structures).</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "ch2_4",
        title: "Chapter 2.4 — Measuring Similarity & Dissimilarity (Slides 94–110)",
        badge: "Official Slides",
        sections: [
          {
            heading: "Proximity, Matrices, Standardization & Metrics (pp. 95–108)",
            html: `
              <ul>
                <li><strong>Similarity vs. Dissimilarity (p. 95):</strong> Similarity ∈ <code>[0,1]</code> (higher = more alike); Dissimilarity/distance ∈ <code>[0,1]</code> or <code>[0,∞)</code> (0 = identical). <strong>Proximity</strong> refers to either.</li>
                <li><strong>Data Matrix (<code>n × l</code>) vs. Dissimilarity Matrix (<code>n × n</code>) (p. 96):</strong> Dissimilarity matrix stores pairwise distances <code>d(i,j)</code>; symmetric with zero diagonal (triangular matrix).</li>
                <li><strong>Standardizing Numeric Data (p. 97):</strong> Z-score <code>z = (x − μ)/σ</code>, or <strong>Mean Absolute Deviation (MAD)</strong> <code>z_if = (x_if − m_f)/s_f</code> where <code>s_f = (1/n) Σ |x_if − m_f|</code> — <em>using MAD is more robust than standard deviation</em>.</li>
                <li><strong>Minkowski Distance (pp. 99–101):</strong> Metric properties = <strong>Positivity</strong>, <strong>Symmetry</strong>, <strong>Triangle Inequality</strong>. Special cases: <code>p=1</code> Manhattan (e.g., Hamming distance), <code>p=2</code> Euclidean, <code>p→∞</code> Supremum (max component difference).</li>
                <li><strong>Binary Attributes (pp. 102–103):</strong> Symmetric <code>(r+s)/(q+r+s+t)</code> · Asymmetric <code>(r+s)/(q+r+s)</code> · <strong>Jaccard Coefficient</strong> (similarity, same as coherence) <code>q/(q+r+s)</code>.</li>
                <li><strong>Categorical / Nominal (p. 104):</strong> Method 1: Simple matching <code>(p − m)/p</code> · Method 2: Create a binary attribute for each of the <code>M</code> nominal states.</li>
                <li><strong>Cosine Similarity (pp. 107–108):</strong> <code>cos(d₁, d₂) = (d₁ · d₂) / (||d₁|| × ||d₂||)</code> for term-frequency / gene-feature vectors.</li>
              </ul>
              <div class="callout callout-warn"><strong>Excluded from Exam:</strong> Ordinal (p. 105) and Mixed-Type (p. 106) dissimilarity formulas are excluded.</div>
            `
          }
        ]
      }
    ],

    recordings: [
      {
        title: "Lecture 1 — Verbal Exam Hints & Real-World Explanations (Sept 29 · 33:43)",
        badge: "Transcribed & Explained",
        body: `
          <div class="callout callout-warn"><strong>Explicit Exam Scope Rule:</strong> Any slides skipped or passed over quickly in lecture (such as detailed CRT/LED color gamut triangle technicalities) will <strong>NOT</strong> appear in the exam — focus on what was actively explained.</div>
          <h4>Heavily Emphasized Topics</h4>
          <ul>
            <li><strong>3 Core Goals (heavily stressed):</strong>
              <strong>Explore</strong> (inspect data intent, detect noise/redundancy/correlation, preprocess — e.g., student GPA/grades dataset) ·
              <strong>Analyze</strong> (form &amp; test a hypothesis, check accuracy/error — e.g., verifying an MRI brain tumor hypothesis against algorithm outputs) ·
              <strong>Present</strong> (communicate insights via dashboards — only meaningful if the input data is clean and you understand the figures).
            </li>
            <li><strong>4-Stage Pipeline with Real-World Examples:</strong>
              <ul>
                <li><strong>Acquisition:</strong> <em>Real-time</em> (sensors are noisy — e.g., eye blinks/room lights corrupting EEG biosignals; car sensors misreading speed bumps as collisions) vs. <em>Offline</em> (CSV, Kaggle, lab datasets).</li>
                <li><strong>Enhancement:</strong> Removing noise/outliers (e.g., invalid GPA like <code>4.5</code> or negative values), normalizing to <code>[0, 1]</code>, removing redundancy, filling missing values with averages — don't blindly copy-paste generic preprocessing code.</li>
                <li><strong>Mapping:</strong> Encoding classes into colors/labels/numbers (e.g., disease map where <code>1</code> = infected, <code>0</code> = healthy).</li>
                <li><strong>Rendering:</strong> Projecting 3D (X,Y,Z) or 4D (X,Y,Z + Time) onto a 2D screen (e.g., PlayStation, VR headsets).</li>
              </ul>
            </li>
            <li><strong>SciVis vs. InfoVis (quizzed twice in class):</strong> <strong>SciVis</strong> = Spatio-Temporal (Space + Time), continuous/spectral data (MRI, X-Ray, astronomy, solar cells, earthquakes — converting to plain numbers loses accuracy). <strong>InfoVis</strong> = discrete, sampled tabular data (CSV, tables, histograms).</li>
            <li><strong>Luminance / Eye Comfort:</strong> <code>59% Green + 30% Red + 11% Blue</code> — human eyes are most comfortable with Green and least sensitive to Blue.</li>
            <li><strong>Spotting Bad Visuals:</strong> Bad color scale (same/similar color for highest &amp; lowest mortality, or harsh black-to-light jumps) · Truncated axis (starting at <code>316</code> instead of <code>0</code>) · Overplotting/clutter (normalize and enlarge scale so points don't stick together).</li>
          </ul>
        `
      },
      {
        title: "Lecture 2 — Verbal Exam Hints & Real-World Explanations (Oct 6 · 32:47)",
        badge: "Transcribed & Explained",
        body: `
          <div class="callout callout-warn"><strong>Direct Exam Hint:</strong> A single numerical dataset problem can be given in the exam requiring you to calculate <strong>everything end-to-end</strong>: Mean, Median, Mode, Quartiles, Five-Number Summary, IQR, Variance, and Standard Deviation.</div>
          <h4>Key Clarifications &amp; Memorable Analogies</h4>
          <ul>
            <li><strong>Graph/Network Data (Netflix vs. Search):</strong> Basic search matches keywords, whereas Netflix's graph recommender tracks actors, movies, and pages you interact with and computes distances/similarities to recommend new titles.</li>
            <li><strong>Ordered / Genomic &amp; Signal Data:</strong> Egypt's National Genome Project analyzes DNA sequences (<code>T, G, A, C</code>) to spot defects and predict diseases (e.g., cancer) 10–20 years ahead; ECG/EEG signal peaks reveal anomalies like epilepsy or heart attacks.</li>
            <li><strong>Resolution &amp; Distribution:</strong> MRI scans enhanced with image processing illustrate resolution; GPA capped at <code>4.0</code> illustrates why out-of-scale values must be normalized to a consistent range.</li>
            <li><strong>Symmetric vs. Asymmetric Binary (heavily stressed):</strong> <code>Male/Female</code> in patient records = Symmetric (both equal); <code>Positive/Negative</code> in a disease test = Asymmetric (Positive is far more critical).</li>
            <li><strong>Interval vs. Ratio:</strong> Core distinction is the <strong>true zero point</strong> (Interval like °C/°F has no true zero; Ratio has an inherent zero).</li>
            <li><strong>Continuous Signals in Practice:</strong> Raw continuous signals are discretized before analysis because continuous streams are too hard to analyze directly and contain extreme values.</li>
            <li><strong>Skewness Analogies:</strong>
              <ul>
                <li><strong>Positively Skewed (Right Tail):</strong> Salaries — most people earn 5,000–20,000 EGP while a few earn 100,000+, pulling the mean right (<code>Mode &lt; Median &lt; Mean</code>).</li>
                <li><strong>Negatively Skewed (Left Tail):</strong> Easy exam — almost everyone scores 95–100 while 1–2 students score 20–40, pulling the mean left (<code>Mean &lt; Median &lt; Mode</code>).</li>
              </ul>
            </li>
            <li><strong>Empirical Rule (Q&amp;A Clarification):</strong> Fixed normal distribution percentages: <code>μ ± 1σ = 68%</code>, <code>μ ± 2σ = 95%</code>, <code>μ ± 3σ = 99.7%</code>, plus <code>Mean − Mode ≈ 3(Mean − Median)</code>.</li>
          </ul>
        `
      }
    ],

    python: [
      {
        title: "Best Practices, Data Prep & Choosing Charts (Slides 1–22 + Section 3)",
        body: `
          <ul>
            <li><strong>Best Practices (p. 6):</strong> Choose the right visualization for your data type · Keep visuals simple (clear labels, titles, legends) · Consider your audience · Avoid clutter.</li>
            <li><strong>Darkhorse Analytics' Effective Approach (p. 9):</strong> Less is more <strong>effective</strong> · Less is more <strong>attractive</strong> · Less is more <strong>impactful</strong>.</li>
            <li><strong>Preparing Data in Python (Section 3):</strong>
              (1) Inspect: <code>head()</code>, <code>info()</code>, <code>isnull().sum()</code> ·
              (2) Handle missing values: <code>fillna()</code>, <code>dropna()</code> ·
              (3) Encode categorical variables and scale numeric features if needed.
            </li>
            <li><strong>Official Plot Use Cases (pp. 14–22 &amp; Section 3):</strong>
              <ul>
                <li><strong>Line plot:</strong> Trends over time, continuous independent variable, cause-and-effect.</li>
                <li><strong>Bar plot:</strong> Compare discrete categories, rank/order categories, part-to-whole contribution.</li>
                <li><strong>Scatter plot:</strong> Relationship between 2 continuous variables, patterns, clusters, outliers.</li>
                <li><strong>Box plot:</strong> Distribution across groups, quartiles (five-number summary), spread, skewness, outliers.</li>
                <li><strong>Histogram:</strong> Distribution shape, skewness, variability &amp; spread (choose bin size carefully).</li>
                <li><strong>Pie chart:</strong> Proportions of a whole (limit to 4–6 slices with percentages).</li>
                <li><strong>Heatmap:</strong> Multi-variable correlation matrix (annotate values for precision).</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        title: "🔥 High-Yield Exam Code: 4-Panel Subplots & Multi-Country Plots (df_canada)",
        body: `
          <div class="callout callout-warn"><strong>Last Lecture Exam Hint:</strong> If code appears on the final, expect a <strong>4-panel subplot figure</strong> (<code>plt.figure()</code> + <code>add_subplot(2, 2, i)</code>) where each quadrant draws a different chart type — or plotting multiple countries from <code>df_canada</code> (Line / Bar / Histogram). You don't need verbatim syntax; showing clear understanding counts!</div>
<pre><code>import matplotlib.pyplot as plt
import numpy as np

# Pattern A: 4-Panel Subplotting (2x2 figure with 4 different chart types)
fig = plt.figure(figsize=(12, 8))

ax1 = fig.add_subplot(2, 2, 1)  # Top-Left: Line Plot
df_ci.plot(kind='line', ax=ax1)
ax1.set_title('Line Plot')

ax2 = fig.add_subplot(2, 2, 2)  # Top-Right: Bar Plot
df_ci.plot(kind='bar', ax=ax2)
ax2.set_title('Bar Plot')

ax3 = fig.add_subplot(2, 2, 3)  # Bottom-Left: Histogram
df_ci.plot(kind='hist', ax=ax3)
ax3.set_title('Histogram')

ax4 = fig.add_subplot(2, 2, 4)  # Bottom-Right: Pie or Box Plot
df_ci.plot(kind='box', ax=ax4)
ax4.set_title('Box Plot')

plt.tight_layout()
plt.show()

# Pattern B: Past Final Exam Q3 — Multi-Country Immigration (df_canada)
years = list(map(str, range(1980, 2014)))
df_multi = df_canada.loc[['Afghanistan', 'Albania'], years].transpose()

# Line plot for multiple countries on same graph
df_multi.plot(kind='line', figsize=(10, 5))
plt.title('Immigration from Afghanistan and Albania (1980-2013)')
plt.xlabel('Years'); plt.ylabel('Number of Immigrants')
plt.show()

# Bar plot / Histogram for multiple countries on same graph
df_multi.plot(kind='bar', figsize=(10, 5))
plt.show()

count, bin_edges = np.histogram(df_multi, 15)
df_multi.plot(kind='hist', xticks=bin_edges, alpha=0.6, figsize=(10, 5))
plt.show()</code></pre>
        `
      },
      {
        title: "Matplotlib & Pandas Plotting (Slides 36–99)",
        body: `
          <p class="muted">Core plotting patterns from the official Python slides (Immigration to Canada dataset &amp; Matplotlib):</p>
<pre><code>import matplotlib.pyplot as plt
import numpy as np

# 1. Line Plot
df_country.plot(kind='line')
plt.title('Immigration Trend')
plt.xlabel('Years')
plt.ylabel('Number of Immigrants')
plt.show()

# 2. Histogram (aligned bins with NumPy, p. 66)
count, bin_edges = np.histogram(df['2013'])
df['2013'].plot(kind='hist', xticks=bin_edges)
plt.title('Histogram of Immigration in 2013')
plt.xlabel('Number of Immigrants')
plt.ylabel('Number of Countries')
plt.show()

# 3. Bar Plot
df_country.plot(kind='bar', figsize=(10, 6))
plt.title('Immigrants by Year')
plt.xlabel('Year')
plt.ylabel('Number of Immigrants')
plt.show()

# 4. Pie Chart
df_continents['Total'].plot(kind='pie', autopct='%1.1f%%', startangle=90)
plt.title('Immigration by Continent')
plt.axis('equal')
plt.show()

# 5. Box Plot (Five-Number Summary, p. 83)
df_japan.plot(kind='box', figsize=(8, 6))
plt.title('Box Plot of Immigrants')
plt.ylabel('Number of Immigrants')
plt.show()</code></pre>
        `
      },
      {
        title: "Waffle Chart & Seaborn Special Plots",
        body: `
          <div class="callout callout-ok"><strong>Scope Focus:</strong> Waffle chart (one code), Seaborn regression &amp; categorical plots, and Folium maps with markers &amp; <code>MarkerCluster</code>.</div>
<pre><code># Waffle Chart
from pywaffle import Waffle
plt.figure(
    FigureClass=Waffle,
    rows=10,
    values=df_dsn['Total'],
    labels=list(df_dsn.index),
    legend={'loc': 'upper left', 'bbox_to_anchor': (1, 1)}
)
plt.show()

# Seaborn — Regression &amp; Categorical Plots
import seaborn as sns
sns.regplot(x='year', y='total', data=df_tot, color='green', marker='+')
sns.catplot(x='Category', y='Value', data=df, kind='box')</code></pre>
        `
      },
      {
        title: "Folium Maps — Markers, Labels & Multiple Markers (Exact Cutoff Slide)",
        body: `
          <div class="callout callout-warn"><strong>Exact Cutoff Slide:</strong> <code>Multiple markers</code> using <code>MarkerCluster</code> — nothing after this slide is required.</div>
<pre><code>import folium
from folium.plugins import MarkerCluster

world_map = folium.Map(location=[latitude, longitude], zoom_start=12)

# Single labeled marker
folium.Marker(location=[lat, lng], popup='Label Text').add_to(world_map)

# Multiple markers (MarkerCluster)
marker_cluster = MarkerCluster().add_to(world_map)
for lat, lng, label in zip(df.Y, df.X, df.Category):
    folium.Marker(location=[lat, lng], popup=label).add_to(marker_cluster)

world_map</code></pre>
        `
      }
    ],

    formulas: [
      { name: "Luminance & Contrast (Ch. 1, pp. 25–27)", expr: "Y = 0.3R + 0.59G + 0.11B   |   ΔL* = |Y₁ − Y₂| ≥ 0.40", note: "R, G, B ∈ [0,1]. Green contributes 59% (brightest), Red 30%, Blue 11%." },
      { name: "Sample, Population & Weighted Mean (p. 61)", expr: "x̄ = (1/n) Σ xᵢ   |   μ = (Σ x)/N   |   x̄_w = (Σ wᵢxᵢ)/(Σ wᵢ)", note: "Algebraic measure; sensitive to outliers (use trimmed mean to remove extremes)." },
      { name: "Grouped Data Median (p. 62)", expr: "Median = L₁ + [ (n/2 − (Σfreq)ₗ) / freq_median ] × width", note: "L₁ = lower limit of median interval; width = L₂ − L₁." },
      { name: "Empirical Skewness Formula (p. 63)", expr: "mean − mode = 3 × (mean − median)", note: "Unimodal distributions. Mean is pulled toward the tail." },
      { name: "Sample & Population Variance / SD (p. 66)", expr: "s² = Σ(xᵢ − x̄)² / (n − 1)   |   σ² = Σ(xᵢ − μ)² / N", note: "SD = √Variance. Scalable & incrementally computable via Σxᵢ and Σxᵢ²." },
      { name: "IQR & Outlier Threshold (p. 68)", expr: "IQR = Q₃ − Q₁   |   Outlier: < Q₁ − 1.5·IQR  or  > Q₃ + 1.5·IQR", note: "Five-number summary: min, Q₁, median (Q₂), Q₃, max." },
      { name: "Scatterplot Matrix & Pair Count (p. 83)", expr: "Distinct scatterplots / pairs = k(k − 1) / 2", note: "For k-dimensional data (or n objects in a dissimilarity matrix)." },
      { name: "Z-Score Standardization (p. 97)", expr: "z = (x − μ) / σ", note: "Distance from population mean in standard deviation units." },
      { name: "MAD Standardization (p. 97)", expr: "s_f = (1/n) Σ |xᵢf − m_f|   |   z_if = (x_if − m_f) / s_f", note: "More robust to outliers than standard deviation." },
      { name: "Minkowski Distance Lₚ (pp. 99–100)", expr: "d(i,j) = ( Σ |xᵢf − xⱼf|ᵖ )^(1/p)", note: "p=1 Manhattan (Hamming) · p=2 Euclidean · p→∞ Supremum (max |Δ|)." },
      { name: "Symmetric Binary Distance (p. 102)", expr: "d(i,j) = (r + s) / (q + r + s + t)", note: "Both 1 and 0 outcomes equally important (e.g., gender)." },
      { name: "Asymmetric Binary & Jaccard (p. 102)", expr: "d(i,j) = (r + s) / (q + r + s)   |   Jaccard = q / (q + r + s)", note: "Ignores t (both 0). Jaccard = similarity (= coherence); d = 1 − Jaccard." },
      { name: "Nominal Simple Matching (p. 104)", expr: "d(i,j) = (p − m) / p", note: "m = number of matching attributes, p = total nominal variables." },
      { name: "Cosine Similarity (p. 107)", expr: "cos(d₁, d₂) = (d₁ · d₂) / (||d₁|| × ||d₂||)", note: "Dot product divided by product of vector lengths." }
    ],

    problems: [
      {
        title: "📋 Full Exam Answer Board — 2026 Midterm (Question 3 · 15 Marks)",
        tag: "Full Model Board ★",
        body: `
          <p><a class="btn btn-primary btn-sm" href="board.html">🎨 Open Excalidraw-Style Visual Whiteboard (with Drawn Diagrams) ↗</a></p>
          <h4>1. Asymmetric Binary / Jaccard Dissimilarity (Anna, Ben, Clara)</h4>
          <p><strong>Encoding (<code>Y, P = 1</code>, <code>N = 0</code>):</strong></p>
          <div class="table-card"><table class="data-table">
            <thead><tr><th>Name</th><th>Smoking</th><th>Allergy</th><th>Symptom-A</th><th>Symptom-B</th><th>Symptom-C</th></tr></thead>
            <tbody>
              <tr><td><strong>Anna</strong></td><td>Y (1)</td><td>N (0)</td><td>P (1)</td><td>P (1)</td><td>N (0)</td></tr>
              <tr><td><strong>Ben</strong></td><td>N (0)</td><td>Y (1)</td><td>N (0)</td><td>P (1)</td><td>P (1)</td></tr>
              <tr><td><strong>Clara</strong></td><td>Y (1)</td><td>Y (1)</td><td>P (1)</td><td>N (0)</td><td>N (0)</td></tr>
            </tbody>
          </table></div>
          <p style="margin-top:0.65rem;"><strong>A. Formula:</strong> <code>d(i, j) = (r + s) / (q + r + s)</code> <em>(ignore <code>t</code> where both = 0)</em></p>
          <ul>
            <li><strong>Anna – Ben:</strong> <code>q = 1</code> (Sym-B), <code>r = 2</code>, <code>s = 2</code> → <code>d = (2 + 2) / (1 + 2 + 2) = 4 / 5 = <strong>0.80</strong></code></li>
            <li><strong>Anna – Clara:</strong> <code>q = 2</code> (Smoking, Sym-A), <code>r = 1</code>, <code>s = 1</code>, <code>t = 1</code> → <code>d = (1 + 1) / (2 + 1 + 1) = 2 / 4 = <strong>0.50</strong></code></li>
            <li><strong>Ben – Clara:</strong> <code>q = 1</code> (Allergy), <code>r = 2</code>, <code>s = 2</code> → <code>d = (2 + 2) / (1 + 2 + 2) = 4 / 5 = <strong>0.80</strong></code></li>
          </ul>
          <p><strong>B. Pairwise Dissimilarity Matrix:</strong> <em>(Anna &amp; Clara are most similar with <code>d = 0.50</code>)</em></p>
          <div class="table-card"><table class="data-table">
            <thead><tr><th></th><th>Anna</th><th>Ben</th><th>Clara</th></tr></thead>
            <tbody>
              <tr><td><strong>Anna</strong></td><td>0</td><td></td><td></td></tr>
              <tr><td><strong>Ben</strong></td><td>0.80</td><td>0</td><td></td></tr>
              <tr><td><strong>Clara</strong></td><td>0.50</td><td>0.80</td><td>0</td></tr>
            </tbody>
          </table></div>

          <h4>2. Describe Graphic Displays of Basic Statistical Descriptions (Slides pp. 67–74)</h4>
          <ol>
            <li><strong>Boxplot:</strong> Graphic display of the five-number summary (<code>min, Q₁, median, Q₃, max</code>); box ends at <code>Q₁</code> and <code>Q₃</code> (height = <code>IQR</code>), median line inside, whiskers to min/max, outliers beyond <code>1.5 × IQR</code> plotted individually.</li>
            <li><strong>Histogram:</strong> Graphical display of tabulated frequencies of binned quantitative data; x-axis = values, y-axis = frequencies, <strong>bar area</strong> denotes value.</li>
            <li><strong>Quantile Plot:</strong> Displays all sorted data values <code>xᵢ</code> paired with <code>fᵢ</code> (~<code>100·fᵢ%</code> of data ≤ <code>xᵢ</code>).</li>
            <li><strong>Quantile-Quantile (Q-Q) Plot:</strong> Graphs quantiles of one univariate distribution against the corresponding quantiles of another to check for a shift.</li>
            <li><strong>Scatter Plot:</strong> Each pair of values is plotted as coordinates <code>(x, y)</code> to inspect bivariate correlation, clusters, and outliers.</li>
          </ol>

          <h4>3. Distance on Numeric Data &amp; Special Cases of Minkowski Distance (Slides pp. 99–100)</h4>
          <div class="formula-expr">Minkowski (Lₚ):  d(i, j) = ( |xᵢ₁ − xⱼ₁|ᵖ + |xᵢ₂ − xⱼ₂|ᵖ + … + |xᵢₗ − xⱼₗ|ᵖ )^(1/p)</div>
          <p><strong>Metric Properties:</strong> (1) <strong>Positivity:</strong> <code>d(i,j) &gt; 0</code> if <code>i ≠ j</code>, <code>d(i,i) = 0</code> · (2) <strong>Symmetry:</strong> <code>d(i,j) = d(j,i)</code> · (3) <strong>Triangle Inequality:</strong> <code>d(i,j) ≤ d(i,k) + d(k,j)</code>.</p>
          <ul>
            <li><strong>p = 1 (L₁) — Manhattan (City Block):</strong> <code>d(i, j) = |xᵢ₁ − xⱼ₁| + |xᵢ₂ − xⱼ₂| + … + |xᵢₗ − xⱼₗ|</code> <em>(e.g., Hamming distance)</em></li>
            <li><strong>p = 2 (L₂) — Euclidean:</strong> <code>d(i, j) = √( (xᵢ₁ − xⱼ₁)² + (xᵢ₂ − xⱼ₂)² + … + (xᵢₗ − xⱼₗ)² )</code></li>
            <li><strong>p → ∞ (L∞ / Lmax) — Supremum:</strong> <code>d(i, j) = max_f |xᵢf − xⱼf|</code> <em>(maximum difference across any attribute)</em></li>
          </ul>
        `
      },
      {
        title: "Board Task 1 — Central Tendency, Five-Number Summary, IQR, Variance & SD",
        tag: "Official Task",
        body: `
          <p><strong>Given sorted data (n = 8):</strong> <code>[2, 4, 5, 7, 8, 10, 12, 16]</code></p>
          <ol>
            <li><strong>Mean:</strong> <code>x̄ = 64 / 8 = 8.0</code></li>
            <li><strong>Median (even n=8):</strong> <code>(7 + 8) / 2 = 7.5</code></li>
            <li><strong>Quartiles &amp; Five-Number Summary:</strong> <code>Q₁ = (4+5)/2 = 4.5</code>, <code>Q₃ = (10+12)/2 = 11.0</code> → <code>[Min=2, Q₁=4.5, Median=7.5, Q₃=11.0, Max=16]</code>.</li>
            <li><strong>IQR &amp; Outliers:</strong> <code>IQR = 11.0 − 4.5 = 6.5</code>; fences <code>[-5.25, 20.75]</code> → no outliers.</li>
            <li><strong>Sample Variance &amp; SD:</strong> <code>Σ(xᵢ − 8)² = 146</code> → <code>s² = 146 / 7 ≈ 20.86</code>, <code>s ≈ 4.57</code>.</li>
          </ol>
        `
      },
      {
        title: "Board Task 3 — Data Matrix, Euclidean Dissimilarity Matrix & Symmetry",
        tag: "Official Task",
        body: `
          <p><strong>Given 3 students [Programming, Database]:</strong> A=(80, 70), B=(90, 80), C=(60, 50).</p>
          <ol>
            <li><strong>Euclidean Distances:</strong> <code>d(A,B) = √200 ≈ 14.14</code> · <code>d(A,C) = √800 ≈ 28.28</code> · <code>d(B,C) = √1800 ≈ 42.43</code>.</li>
            <li><strong>Dissimilarity Matrix (3×3):</strong> Zero diagonal; symmetric (<code>d(i,j)=d(j,i)</code>), so a triangular matrix suffices.</li>
            <li><strong>Interpretation:</strong> A &amp; B are closest (<code>14.14</code>); B &amp; C are farthest (<code>42.43</code>).</li>
          </ol>
        `
      },
      {
        title: "Slide Example (pp. 98 & 101) — Minkowski L₁, L₂, L∞ Dissimilarity Matrices",
        tag: "Official Slide Example",
        body: `
          <p><strong>Given 4 points:</strong> <code>x1(1,2), x2(3,5), x3(2,0), x4(4,5)</code></p>
          <div class="table-card"><table class="data-table">
            <thead><tr><th>Metric</th><th>x1–x2</th><th>x1–x3</th><th>x1–x4</th><th>x2–x3</th><th>x2–x4</th><th>x3–x4</th></tr></thead>
            <tbody>
              <tr><td><strong>Manhattan (L₁)</strong></td><td>5</td><td>3</td><td>6</td><td>6</td><td>1</td><td>7</td></tr>
              <tr><td><strong>Euclidean (L₂)</strong></td><td>3.61</td><td>2.24</td><td>4.24</td><td>5.10</td><td>1.00</td><td>5.39</td></tr>
              <tr><td><strong>Supremum (L∞)</strong></td><td>3</td><td>2</td><td>3</td><td>5</td><td>1</td><td>5</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        title: "Slide Example (p. 103) — Asymmetric Binary Dissimilarity (Jack / Mary / Jim)",
        tag: "Official Slide Example",
        body: `
          <p><strong>Setup:</strong> Exclude Gender (symmetric). Let <code>Y, P = 1</code> and <code>N = 0</code> across Fever, Cough, Test-1..4. Apply <code>d(i,j) = (r+s)/(q+r+s)</code>:</p>
          <ul>
            <li><code>d(Jack, Mary) = (0+1)/(2+0+1) = 1/3 ≈ 0.33</code> (most similar)</li>
            <li><code>d(Jack, Jim) = (1+1)/(1+1+1) = 2/3 ≈ 0.67</code></li>
            <li><code>d(Jim, Mary) = (1+2)/(1+1+2) = 3/4 = 0.75</code></li>
          </ul>
        `
      },
      {
        title: "Slide Example (p. 108) — Cosine Similarity of Document Vectors",
        tag: "Official Slide Example",
        body: `
          <p><strong>Given:</strong> <code>d₁ = (5,0,3,0,2,0,0,2,0,0)</code>, <code>d₂ = (3,0,2,0,1,1,0,1,0,1)</code></p>
          <ol>
            <li><strong>Dot product:</strong> <code>d₁ · d₂ = 15 + 6 + 2 + 2 = 25</code></li>
            <li><strong>Vector lengths:</strong> <code>||d₁|| = √42 ≈ 6.48</code> · <code>||d₂|| = √17 ≈ 4.12</code></li>
            <li><strong>Cosine similarity:</strong> <code>25 / (6.481 × 4.12) = 0.94</code></li>
          </ol>
        `
      }
    ],

    qa: [
      { id: 1, tier: "past", q: "Compare between the basic statistical graphic displays (Boxplot, Histogram, Quantile, Q-Q, Scatter) and Histogram vs. Bar Chart.", a: "<strong>Boxplot:</strong> 5-number summary (min, Q₁, median, Q₃, max, IQR, outliers). <strong>Histogram:</strong> binned quantitative distribution (bar area = value, bars cannot be reordered). <strong>Bar Chart:</strong> categorical comparison (bar height = value, bars can be reordered). <strong>Quantile plot:</strong> all sorted data xᵢ paired with fᵢ. <strong>Q-Q plot:</strong> quantiles of one distribution vs. another to detect shifts. <strong>Scatter plot:</strong> bivariate points for correlation, clusters, outliers." },
      { id: 2, tier: "past", q: "Define the Quantile Plot and the Q-Q Plot.", a: "<strong>Quantile Plot (p. 72):</strong> Displays all sorted data xᵢ paired with fᵢ, indicating roughly 100·fᵢ% of data are ≤ xᵢ. <strong>Q-Q Plot (p. 73):</strong> Graphs quantiles of one univariate distribution against the corresponding quantiles of another to see if there is a shift between distributions." },
      { id: 3, tier: "past", q: "Explain the Visualization Pipeline vs. the Data Visual Analytic Pipeline.", a: "<strong>Visualization Pipeline (p. 11):</strong> Data acquisition → Data enhancement → Visualization mapping (visual primitives) → Rendering (ND → 2D). <strong>Data Visual Analytic Pipeline (p. 12):</strong> Adds an <strong>Analysis</strong> stage (feature detection, structure extraction, statistical analysis) between pre-processing and visualization mapping." },
      { id: 4, tier: "prof", q: "Define Data Visualization and state its three goals.", a: "Transforms data into images that effectively and accurately represent information (Schroeder et al., 1998) — a tool enabling user insight into data. <strong>3 Goals (p. 9):</strong> Explore (nothing known → data exploration), Analyze (hypotheses → verification/falsification), Present (everything known → communication of results)." },
      { id: 5, tier: "prof", q: "Compare Scientific Visualization (SciVis) vs. Information Visualization (InfoVis).", a: "<strong>SciVis (p. 14):</strong> Physical spatio-temporal space (2–4D), continuous events sampled discretely, well-defined features, scalar/vector/tensor data. <strong>InfoVis (p. 15):</strong> Abstract high-dimensional data (&gt;&gt;4D), discrete in nature, features not well-defined (patterns, clusters, voids, outliers), graphs/trees/hierarchies/text." },
      { id: 6, tier: "prof", q: "List the 4 types of data sets and the 4 characteristics of structured data.", a: "<strong>Data sets (pp. 48–51):</strong> Record · Graphs &amp; Networks · Ordered · Spatial, Image &amp; Multimedia. <strong>Characteristics (p. 52):</strong> Dimensionality (curse of dimensionality), Sparsity (only presence counts), Resolution (scale-dependent patterns), Distribution (centrality &amp; dispersion)." },
      { id: 7, tier: "prof", q: "Explain all 5 attribute types and compare Discrete vs. Continuous.", a: "<strong>Nominal</strong> (categories, no order) · <strong>Binary</strong> (2 states: symmetric vs. asymmetric) · <strong>Ordinal</strong> (ordered, unknown gaps) · <strong>Interval</strong> (equal units, no true zero: °C) · <strong>Ratio</strong> (true zero: Kelvin, length). <strong>Discrete:</strong> finite/countably infinite (integers; binary is a special case). <strong>Continuous:</strong> real numbers (floating-point)." },
      { id: 8, tier: "prof", q: "Compare Symmetric Binary vs. Asymmetric Binary attributes.", a: "<strong>Symmetric (p. 55, 102):</strong> Both outcomes equally important (gender); d = (r+s)/(q+r+s+t). <strong>Asymmetric:</strong> Outcomes unequal; assign 1 to most important outcome (HIV positive); ignore t: d = (r+s)/(q+r+s), Jaccard similarity = q/(q+r+s)." },
      { id: 9, tier: "prof", q: "Compare Symmetric, Positively Skewed, and Negatively Skewed distributions.", a: "<strong>Symmetric:</strong> mean = median = mode. <strong>Positively skewed:</strong> right tail, mode &lt; median &lt; mean. <strong>Negatively skewed:</strong> left tail, mean &lt; median &lt; mode. Unimodal empirical formula: mean − mode = 3 × (mean − median)." },
      { id: 10, tier: "high", q: "State the Five-Number Summary, IQR, and Outlier rule.", a: "<strong>Five-number summary (p. 68):</strong> Minimum, Q₁ (25th percentile), Median (Q₂), Q₃ (75th percentile), Maximum. <strong>IQR = Q₃ − Q₁.</strong> Outliers are values beyond 1.5 × IQR from Q₁ or Q₃." },
      { id: 11, tier: "high", q: "Explain the 5 categories of visualization techniques (pp. 78–93).", a: "1) <strong>Pixel-oriented</strong> (m dims → m windows, Circle Segments) · 2) <strong>Geometric projection</strong> (scatterplot matrices k(k−1)/2, landscapes, parallel coordinates) · 3) <strong>Icon-based</strong> (Chernoff faces, stick figures, tile bars) · 4) <strong>Hierarchical</strong> (dimensional stacking, tree-map, InfoCube) · 5) <strong>Complex data &amp; relations</strong> (tag cloud, social networks)." },
      { id: 12, tier: "high", q: "Compare Data Matrix vs. Dissimilarity Matrix and explain Standardization (Z-score vs. MAD).", a: "<strong>Data matrix (p. 96):</strong> n×l original attribute values. <strong>Dissimilarity matrix:</strong> n×n symmetric pairwise distances with zero diagonal. <strong>Standardization (p. 97):</strong> Z-score uses SD σ; MAD uses mean absolute deviation s_f = (1/n)Σ|xᵢf − m_f|, which is more robust to outliers." },
      { id: 13, tier: "bonus", q: "List the key rules for using colors wisely & the 10 plot principles.", a: "<strong>Colors (pp. 16–31):</strong> Intuitive higher/lower scale, proper dynamic range, pre-established meanings, luminance contrast (Y = 0.3R + 0.59G + 0.11B, ΔL* ≥ 0.40), color gamut, Mach banding, CVD, avoid color pollution. <strong>Plots (p. 45):</strong> 5 Vision (reduce clutter, prominent elements, scale lines/data rectangle, reference lines, separable superposed) + 5 Understanding (explanations/conclusions, use all space, align juxtaposed, log scales, bank to 45°)." }
    ],

    quiz: [
      { q: "Which stage is added in the Data Visual Analytic Pipeline compared to the basic Visualization Pipeline?", opts: ["Rendering", "Analysis (feature detection / statistical analysis)", "Data acquisition", "Color mapping"], ans: 1, exp: "The Analytic Pipeline (p. 12) adds the Analysis stage before Visualization Mapping." },
      { q: "In the luminance equation Y = 0.3R + 0.59G + 0.11B, which color contributes the most to perceived brightness?", opts: ["Red (30%)", "Blue (11%)", "Green (59%)", "All contribute equally"], ans: 2, exp: "Green contributes 59% to human luminance perception." },
      { q: "According to p. 54, what attribute type is 'Student ID'?", opts: ["Ratio", "Interval", "Ordinal", "Nominal"], ans: 3, exp: "Student ID is an identifier with no meaningful order or arithmetic — Nominal." },
      { q: "What attribute type is 'Color in the color spectrum of physics'?", opts: ["Nominal", "Ordinal", "Interval", "Ratio"], ans: 3, exp: "Color in physics is measured by wavelength, which has an inherent zero — Ratio." },
      { q: "In a positively skewed distribution, what is the order of mean, median, and mode?", opts: ["mean < median < mode", "mode < median < mean", "mean = median = mode", "median < mode < mean"], ans: 1, exp: "The mean is pulled toward the right tail: mode < median < mean." },
      { q: "In a Histogram (p. 70), what denotes the value of each bar?", opts: ["Bar height only", "Bar width only", "Bar area", "Gap size"], ans: 2, exp: "In histograms, bar area denotes the value (especially crucial when bin widths vary)." },
      { q: "How many distinct 2D scatterplots are in a Scatterplot Matrix for k = 5 dimensions (p. 83)?", opts: ["5", "10", "20", "25"], ans: 1, exp: "Formula: k(k−1)/2 = 5×4 / 2 = 10 distinct scatterplots." },
      { q: "Which Minkowski distance corresponds to p → ∞ (p. 100)?", opts: ["Manhattan (L₁)", "Euclidean (L₂)", "Supremum (L∞)", "Jaccard"], ans: 2, exp: "As p → ∞, Minkowski distance becomes Supremum (Lmax / L∞) distance: max |xᵢf − xⱼf|." },
      { q: "According to p. 97, which standardization spread measure is more robust to outliers?", opts: ["Standard Deviation (σ)", "Variance (σ²)", "Mean Absolute Deviation (MAD)", "Range"], ans: 2, exp: "Slide 97 explicitly states: Using mean absolute deviation is more robust than using standard deviation." },
      { q: "Which formula gives the Asymmetric Binary Dissimilarity (p. 102)?", opts: ["(r + s) / (q + r + s + t)", "(r + s) / (q + r + s)", "q / (q + r + s)", "(p − m) / p"], ans: 1, exp: "Asymmetric binary distance ignores t: d = (r+s)/(q+r+s). q/(q+r+s) is the Jaccard similarity coefficient." },
      { q: "Which Folium plugin is the exact cutoff on slide 100 for multiple markers?", opts: ["HeatMap", "MarkerCluster", "Choropleth", "GeoJson"], ans: 1, exp: "The Multiple markers slide using folium.plugins.MarkerCluster is the exact cutoff." },
      { q: "What is Darkhorse Analytics' effective visualization principle (Python p. 9)?", opts: ["More colors = more insight", "Less is more effective, attractive, and impactful", "Always start y-axis at zero", "Use 3D pie charts"], ans: 1, exp: "Darkhorse Analytics: Less is more effective, less is more attractive, less is more impactful." }
    ],

    links: [
      { title: "Level 4 Term 1 Notion Hub", desc: "Central FCAI Level 4 official books & sections", url: "https://fcai-du-level3.notion.site/fcai-level-4-first-term" },
      { title: "Official FCAI Schedule Web App", desc: "Interactive exam schedule & committee lookup", url: "https://fcai-schedule.vercel.app/" }
    ]
  }
};
