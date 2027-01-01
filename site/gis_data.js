window.GIS_DATA = {
  chapters: [
    {
      title: "Chapter 1 — Introduction to GIS (GIS-1 pp. 1–15 · GIS-Book pp. 2–15)",
      badge: "Exact Definitions & 4 Advantages",
      recSrc: "GIS-1",
      recLabel: "🎙️ Lec 1 Transcript",
      sections: [
        {
          heading: "Official GIS Definition (Use the 'In General' Definition in Exams!)",
          html: `
            <div class="callout callout-warn"><strong>Exam Rule (GIS-1 p. 2–3):</strong> If asked to define GIS, write the <strong>In General</strong> definition (not Phillips 2002):<br/>
            <em>"A computer-based system that supports capture, management, manipulation, analysis, modeling, and display of spatially referenced data that provides planning, management, development, and humanitarian solutions."</em></div>
            <ul>
              <li><strong>Other Official Definitions (for MCQs — GIS-1 p. 2):</strong> <strong>Rhind (1989)</strong> (hardware, software, procedures for complex planning &amp; management) · <strong>USGS (1997)</strong> (assembling, storing, manipulating, displaying geographically referenced info) · <strong>Lo &amp; Yeung (2002)</strong> (managing geographic data to solve spatial problems) · <strong>Phillips (2002)</strong> (analysis and display of data with a spatial component).</li>
              <li><strong>Why Photozincography Was NOT a GIS (GIS-1 p. 4):</strong> It layered maps on film, but the maps were just <strong>images with no linked database</strong>.</li>
              <li><strong>Father of GIS (Lecture MCQ Fact):</strong> <strong>Roger Tomlinson</strong>.</li>
            </ul>
          `
        },
        {
          heading: "5 Components, 4 Functional Subsystems & Exact 4 Advantages",
          html: `
            <ul>
              <li><strong>5 Components (GIS-1 p. 7–8):</strong> Hardware · Software · <strong>Data (most important)</strong> · People · Methods/Procedures.</li>
              <li><strong>4 Functional Subsystems (GIS-1 p. 9–10):</strong> (1) Data Input · (2) Data Storage &amp; Retrieval · (3) <strong>Data Manipulation &amp; Analysis (the "heart of GIS" — distinguishes GIS from CAD/DBMS)</strong> · (4) Data Output &amp; Display.</li>
              <li><strong>Exact 4 Advantages of GIS (GIS-1 p. 12 · GIS-Book p. 13):</strong>
                <ol>
                  <li><strong>Cost Savings from Greater Efficiency</strong> (10–30% operational savings; e.g., City of Woodland)</li>
                  <li><strong>Better Decision Making</strong> (site selection, routes, evacuation; e.g., Taiwan typhoon DSS)</li>
                  <li><strong>Improved Communication</strong> (maps &amp; visual storytelling; e.g., Michels Corporation)</li>
                  <li><strong>Managing Geographically</strong> (understanding what happens in geographic space to act; e.g., Kuwait University expansion)</li>
                </ol>
              </li>
              <li><strong>4 Major Application Areas (GIS-1 p. 13–14):</strong> Natural Resources Management <em>(first)</em> · Facilities Management <em>(largest)</em> · Land Management · Street-Network Applications.</li>
              <li><strong>3 User Types (GIS-1 p. 14):</strong> Specialists · General Users · Viewers.</li>
            </ul>
            <div class="callout callout-ok"><strong>🧠 Memory Trick:</strong> 5 Components = <strong>"H-S-D-P-M"</strong> (<em>Hardware, Software, Data, People, Methods</em>) · 4 Advantages = <strong>"C-B-I-M"</strong> (<em>Cost, Better decisions, Improved communication, Managing geographically</em>).</div>
          `
        }
      ]
    },
    {
      title: "Chapter 2 — GIS Data Types & Models (GIS-2 pp. 1–16)",
      badge: "Vector vs. Raster & Topology",
      recSrc: "GIS-2",
      recLabel: "🎙️ Lec 2 & 3 Transcripts",
      sections: [
        {
          heading: "Triplex Data, Spatial Models, Topology & Relational DB (Lec 2 & 3 Traps)",
          html: `
            <div class="callout callout-warn"><strong>Lec 3 Exam Traps:</strong> (1) <strong>Natural = Raster / Human = Vector</strong> is the <em>most suitable</em> model, <strong>NOT mandatory</strong> (conversion is possible — T/F trap!). (2) <strong>Geometry fails</strong> in GIS (zooming changes area/size); <strong>Topology succeeds</strong> (adjacency &amp; connectivity stay invariant). (3) <strong>Spatial &amp; Attribute tables MUST be stored separately</strong> and linked ONLY via a <strong>Primary Key</strong>. (4) Raster vs. Vector exam comparisons are asked <strong>"من حيث"</strong> (specific criteria only).</div>
            <ul>
              <li><strong>3 "Triplex" Characteristics of GIS Data (GIS-2 p. 3):</strong> <strong>Description</strong> (attribute) · <strong>Reference</strong> (spatial location) · <strong>Time</strong> (optional — omitted for slowly changing natural phenomena, essential for dynamic human features).</li>
              <li><strong>3 Spatial Data Models (GIS-2 p. 4–5):</strong> <strong>Vector</strong> (points, lines <code>Start ≠ End</code>, polygons <code>Start == End</code>) · <strong>Raster</strong> (grid cells/pixels; Mixed Pixel rules: <em>Dominant Area</em> or <em>Center-Point</em>) · <strong>Image</strong> (<em>lacks internal formats for analysis — explicitly excluded as a deep topic in Lec 4</em>).</li>
              <li><strong>Topology (GIS-2 p. 12–13):</strong> Mathematical approach structuring data based on <strong>feature adjacency</strong> and <strong>feature connectivity</strong> — <em>"the way in which geographical elements are linked together."</em> Distinguishes GIS from graphics/CAD. In arc/node topology (like Graph Theory), an <strong>isolated node</strong> represents a <strong>point feature</strong> and a closed chain of arcs = <strong>polygon</strong>.</li>
              <li><strong>Best Database Model for GIS (GIS-2 p. 10–12):</strong> Out of 5 DB types (Tabular, Hierarchical, Network, Relational, Object-Oriented), <strong>Relational DBMS</strong> is the best &amp; most widely used. <strong>4 Advantages:</strong> Simplicity · Flexibility (ad hoc joins) · Storage efficiency · Non-procedural nature. <em>(Basic relational DB theory &amp; SQL/PL-SQL criticism are NOT in the exam.)</em></li>
              <li><strong>4 Measurement Scales &amp; Labels (GIS-2 p. 15–16):</strong> Nominal (e.g., street/house numbers) · Ordinal · Interval · Ratio. Be careful when mixing Text + Numeric attributes on maps.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Chapter 3 — GIS Data Capture & Editing (GIS-3 pp. 1–11)",
      badge: "70–80% of Total Cost",
      recSrc: "GIS-3",
      recLabel: "🎙️ Lec 4 Transcript",
      sections: [
        {
          heading: "Cost, 8 Data Sources, Digitizing/Scanning & Editing (Lec 4 Traps)",
          html: `
            <div class="callout callout-warn"><strong>Lec 4 Exam Traps:</strong>
              • <strong>Cost Trap:</strong> General software top cost = <strong>Maintenance (60–80%)</strong>, whereas <strong>GIS top cost = Data Capture (70–80%, 5–10× HW/SW effort)</strong>. The <strong>USA</strong> is the only country providing free geographic data (and only to US citizens).<br/>
              • <strong>Multi-Camera Trap ("الزاوية خادعة"):</strong> Never trust a single camera/satellite — Aerial needs <strong>3–4 cameras</strong>; RS needs <strong>3 satellites</strong> (24 total = 21 active + 3 standby).<br/>
              • <strong>On-Screen Digitizing Trap:</strong> Vector format; eliminates <strong>Hardware/Transfer errors</strong>, <strong>NOT Human/User errors</strong>!
            </div>
            <ul>
              <li><strong>Definition &amp; 5-Step Workflow (GIS-3 p. 1–3):</strong> Data Identification → Analog Collection (first, because most reliable; must show <strong>Certified Authority, Creator, Reviewer, Date</strong>) → Analog Preparation → Digitizing &amp; Editing → <code>Data Correct?</code> loop → GIS DB.</li>
              <li><strong>8 GIS Data Sources — Vector vs. Raster Rule (Lec 4):</strong> <em>"Any digital image = Raster; other data = Vector is easier."</em> <strong>Vector:</strong> Analog Maps, Survey Notes, Tabular Data · <strong>Raster:</strong> Digital RS Images, Aerial Photos · <strong>Depends:</strong> GPS, Direct Import (active GIS), Existing Digital Data (non-GIS e.g. Kaggle).</li>
              <li><strong>Vector Digitizing (GIS-3 p. 4–5):</strong> Manual Table Digitizer (obsolete commercially, highest error rate; uses <strong>Affine Transformation</strong>) vs. On-Screen Digitizing.</li>
              <li><strong>Scanning / Raster Digitizing (GIS-3 p. 6–8):</strong> Flatbed (small maps, low res) vs. <strong>Drum/Roll Scanner</strong> (large maps, automatic, high res). <strong>Larger DPI = Higher Resolution, Slower Scan, Larger File.</strong> <em>3 Pros:</em> Fast, automatic, easy RS integration. <em>3 Cons:</em> High HW/SW cost (keep as slide disadvantage!), intensive prep, no selective digitizing.</li>
              <li><strong>7 Vector Editing Problems (GIS-3 p. 9):</strong> Polygon misclosures · Overshoots/undershoots · Polygon labels · Knots/backtracks/wild lines · Slivers &amp; gaps · Map sheet combination · Line generalization.</li>
              <li><strong>5 Raster Editing Problems (GIS-3 p. 10):</strong> Noise removal <em>(digital filtering)</em> · Line thinning <em>(1 pixel wide)</em> · Gap removal <em>(average scan lines)</em> · Stray pixel removal · Re-assigning <em>(resampling)</em>.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Topic 4 — Generalization in GIS (Generalization in GIS.pdf pp. 1–7 · GUARANTEED EXAM Q ★)",
      badge: "10 Operators ★",
      recSrc: "GIS-3",
      recLabel: "🎙️ Lec 4 Generalization",
      sections: [
        {
          heading: "Guaranteed Exam Question Format & The 10 Generalization Methods",
          html: `
            <div class="callout callout-warn"><strong>🔥 GUARANTEED EXAM QUESTION (Lec 4):</strong> Professor explicitly stated: <em>"التعميم جزء أساسي في المقرر، ولن يخلو منه امتحان!!"</em><br/>
            <strong>Exact Format:</strong> You will be given <strong>two images</strong> (Original vs. Generalized) and asked: <strong>Which generalization operation occurred, and define/comment on it?</strong><br/>
            <strong>Scope Rule:</strong> Some books list 13 operations, but <strong>we are ONLY responsible for these 10 operations</strong>. Generalization creates <strong>Virtual</strong> (approximated) data, NOT 100% literal reality — valid as long as it preserves core features.</div>
            <p><strong>Definition (p. 1):</strong> The process of simplifying geographic data to make maps clearer and easier to read at <strong>smaller scales</strong>, while preserving the most important geographic characteristics.</p>
            <div class="table-card"><table class="data-table">
              <thead><tr><th>#</th><th>Method</th><th>Purpose</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><strong>Simplification</strong></td><td>Remove unnecessary vertices/details</td><td>Simplify jagged coastline</td></tr>
                <tr><td>2</td><td><strong>Smoothing</strong></td><td>Soften sharp angles into smooth curves</td><td>Smooth winding river/road</td></tr>
                <tr><td>3</td><td><strong>Aggregation</strong></td><td>Combine nearby point/small features into one area</td><td>Group of small buildings → 1 built-up area</td></tr>
                <tr><td>4</td><td><strong>Amalgamation</strong></td><td>Merge adjacent polygons into a larger polygon</td><td>Merge adjacent parcels/islands</td></tr>
                <tr><td>5</td><td><strong>Displacement</strong></td><td>Move overlapping features apart for clarity</td><td>Shift parallel road &amp; railway slightly apart</td></tr>
                <tr><td>6</td><td><strong>Exaggeration</strong></td><td>Enlarge small important features so they stay visible</td><td>Widen narrow highway or harbor entrance</td></tr>
                <tr><td>7</td><td><strong>Selection &amp; Omission</strong></td><td>Keep major features, drop minor ones</td><td>Show main highways, omit side alleys</td></tr>
                <tr><td>8</td><td><strong>Typification</strong></td><td>Replace dense pattern with fewer representative symbols</td><td>Show fewer evenly spaced buildings</td></tr>
                <tr><td>9</td><td><strong>Classification</strong></td><td>Group values into broader categories</td><td>Group 10 land-use classes into 3</td></tr>
                <tr><td>10</td><td><strong>Symbolization</strong></td><td>Replace detailed geometry with simple symbols</td><td>City polygon → single dot at small scale</td></tr>
              </tbody>
            </table></div>
            <div class="callout callout-ok"><strong>🧠 Memory Trick:</strong> Split the 10 into 3 groups: <strong>Lines (2):</strong> Simplification, Smoothing · <strong>Merging/Filtering (4):</strong> Aggregation, Amalgamation, Selection/Omission, Typification · <strong>Visual Fixes (4):</strong> Displacement, Exaggeration, Classification, Symbolization.</div>
          `
        }
      ]
    },
    {
      title: "Chapter 4 — GIS Spatial Data Analysis (GIS-4 pp. 1–22)",
      badge: "8 Analysis Types & 10 Ops",
      recSrc: "GIS-4",
      recLabel: "🎙️ Lec 5 & 6 Transcripts",
      sections: [
        {
          heading: "Core Questions, 4 Functions & 7-Step Procedure",
          html: `
            <ul>
              <li><strong>Core Questions (GIS-4 p. 2, 11):</strong> Description = <em>"where?"</em> · Analysis = <em>"why is it there?"</em> · Retrieval/Selection = <em>"what is where?"</em>.</li>
              <li><strong>4 Functions of Analysis Sub-Component (p. 8):</strong> Selection · Manipulation (aggregation, buffering, overlay, interpolation) · <strong>Exploration / ESDA</strong> (<em>"let the data speak for themselves"</em> — <strong>Moran's I</strong> &amp; <strong>G statistics</strong>) · Confirmation (models, simulation, forecasting).</li>
              <li><strong>7-Step Procedure (p. 8–9):</strong> Establish objectives/criteria → Prepare data for spatial ops → Perform spatial ops → Prepare derived data for tabular analysis → Perform tabular analysis → Evaluate &amp; interpret → Refine &amp; repeat.</li>
            </ul>
          `
        },
        {
          heading: "8 Types of GIS Analysis & 10 Key Operations (pp. 10–22)",
          html: `
            <ul>
              <li><strong>1. Spatial Measurements &amp; Statistical Analysis</strong></li>
              <li><strong>2. Information Retrieval / Selection:</strong> By Attribute (<code>Find</code>, DBMS ops), By Geography (buffering), Query Interface (WIMP, GUI, SQL, macros: Avenue, MapBasic, AML).</li>
              <li><strong>3. Spatial Overlay:</strong> 4 set operations — <strong>Intersection</strong> (AND), <strong>Union</strong> (OR), <strong>Difference</strong> (A − B), <strong>Complement</strong> (NOT).</li>
              <li><strong>4. Boundary Analysis / Districting</strong> · <strong>5. Buffer Analysis</strong> (e.g., 500 m river buffer).</li>
              <li><strong>6. Neighborhood Operations (5):</strong> Search functions · Line/Point-in-polygon · Topographic (slope/aspect from DTM) · Interpolation · Contour generation (<em>contours</em> = elevation, <em>bathymetric</em> = depth, <strong>isobars</strong> = barometric pressure, <em>isothermal</em> = temperature).</li>
              <li><strong>7. Connectivity Operations (4):</strong> Contiguity measures · Proximity (buffering) · <strong>Visibility</strong> (viewshed from DTM) · <strong>Network Analysis</strong> (shortest/least-cost path, impedance, resource allocation/service zones).</li>
              <li><strong>8. Digital Terrain Analysis:</strong> DTM/DEM (x,y,z), TIN, point-of-view analysis.</li>
              <li><strong>10 Key Operations (p. 19–20):</strong> Query · Buffer · <strong>Clip</strong> (extract data inside a boundary, e.g., roads inside a city) · Intersect · Union · Spatial Join · Density Analysis · Interpolation · Network Analysis · Suitability Analysis (e.g., 4-layer hospital suitability).</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Chapter 5 — Data Visualisation & Map Production (GIS-5 pp. 1–17 · Post-Midterm ★)",
      badge: "Post-Midterm Focus",
      sections: [
        {
          heading: "6 Visualization Types, 5 Production Stages & 7 Map Elements",
          html: `
            <ul>
              <li><strong>Tables vs. Charts (p. 1):</strong> Tables = lookup a specific measure; Charts = see patterns/relationships.</li>
              <li><strong>6 Types of Visualization (pp. 4–8):</strong> Thematic Maps · <strong>Choropleth Maps</strong> (colors/shades for density, %, rates) · Graduated Symbol Maps (symbol sizes) · Dot Density Maps (1 dot = N units) · 3D Visualization (DEM, height/perspective) · Charts &amp; Graphs (Bar, Pie, Line, Histogram).</li>
              <li><strong>5 Map Production Stages (pp. 9–15):</strong> Data Collection → Data Preparation → Layer Selection → Symbolization (Points, Lines, Polygons) → Layout, Design &amp; Exporting (PDF, PNG, JPEG, Web).</li>
              <li><strong>7 Core Map Elements (pp. 12–15):</strong> <strong>Map Body</strong> <em>(most important; + Inset Map)</em> · <strong>Map Title</strong> <em>(first thing read)</em> · Legend · Scale Bar · North Arrow (compass rose) · Map Border/Frame · Source Info/Acknowledgement.</li>
              <li><strong>3 Ways to Express Map Scale (pp. 14–15):</strong> Words · Representative Fraction (RF, e.g., <code>1:25,000</code> where <code>25,000</code> = <strong>scale denominator</strong>) · Bar/Graphic Scale.</li>
              <li><strong>8 Principles of Good Map Design (pp. 15–16):</strong> Clarity · Simplicity · Balance · Colour Selection · Accuracy · Consistency · Readability · Visual Hierarchy.</li>
              <li><strong>5 Classification Methods (pp. 16–17):</strong> Equal Interval · Quantile · <strong>Natural Breaks (Jenks)</strong> <em>(minimizes within-class &amp; maximizes between-class differences)</em> · Standard Deviation · Manual.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Book-Only Chapters — Ch. 6 Spatial Referencing & Ch. 7 GIS Software (GIS-Book pp. 61–85)",
      badge: "Post-Midterm Book",
      recSrc: "GIS-Book",
      recLabel: "🎙️ Dec 6 Transcript",
      sections: [
        {
          heading: "Ch. 6: Projections, CRS, UTM, Datums & GNSS (pp. 61–75)",
          html: `
            <ul>
              <li><strong>Reference Surface:</strong> Plane (≤ 1 km) vs. Curved Earth (&gt; 1 km).</li>
              <li><strong>3 Projection Families:</strong> Cylindrical · Conical · Planar. <strong>3 Distortions:</strong> Angular conformity · Distance · Area.</li>
              <li><strong>Geographic vs. Projected CRS:</strong> Geographic uses lat/lon (WGS 84; 1° lat = 60 NM; 1" at equator = 30.87624 m); Projected uses flat X,Y (Eastings/Northings).</li>
              <li><strong>UTM (pp. 70–71):</strong> <strong>60 zones × 6° wide</strong>. 3 parameters: Central Meridian · False Easting (<code>+500,000 m</code>) · False Northing (<code>+10,000,000 m</code> in Southern Hemisphere).</li>
              <li><strong>On-The-Fly Projection (p. 72):</strong> Software automatically reprojects layers with different CRSs to align on screen.</li>
              <li><strong>GNSS (pp. 73–75):</strong> GPS (USA, 21–24 satellites, minimum <strong>4 satellites</strong> for <strong>trilateration</strong>) · GLONASS (Russia) · Galileo (EU).</li>
            </ul>
          `
        },
        {
          heading: "Ch. 7: GIS Software — ArcGIS vs. QGIS (pp. 76–85)",
          html: `
            <ul>
              <li><strong>Major Vendors:</strong> ESRI (~1/3 market, ArcInfo 1981) · MapInfo · Intergraph (GeoMedia = first true Windows GIS) · Bentley · Autodesk (AutoCAD Map 1996) · QGIS.</li>
              <li><strong>ArcGIS:</strong> 3 tiered products (<strong>ArcView → ArcEditor → ArcInfo</strong>) · 3 desktop modules (<strong>ArcMap</strong> [Data &amp; Layout View], <strong>ArcCatalog</strong>, <strong>ArcToolbox</strong>).</li>
              <li><strong>QGIS (Quantum GIS):</strong> Free &amp; open-source, "all ensuite". <strong>5 Reasons to use QGIS:</strong> (1) Free of cost · (2) Free as in liberty (open source) · (3) Constantly developing · (4) Extensive documentation &amp; help · (5) Cross-platform (Windows, macOS, Linux).</li>
            </ul>
          `
        }
      ]
    }
  ],

  recordings: [
    {
      title: "🔥 Post-Midterm Lecture (Dec 6 · 79 min) — Spatial Referencing, Projections, UTM & GPS",
      badge: "HIGHEST EXAM VALUE ★",
      recSrc: "GIS-Book",
      body: `
        <div class="callout callout-warn"><strong>Frequent Exam Question — Country-to-Projection Matching:</strong>
          <ul>
            <li><strong>Cylindrical (Rectangular):</strong> Egypt (mainland), Libya, Saudi Arabia, Arabian Peninsula, Algeria (upper 2/3)</li>
            <li><strong>Conic (Triangular):</strong> <strong>Sinai</strong> <em>(Egypt needs 2 projections: Cylindrical mainland + Conic Sinai!)</em>, Jordan, Palestine, Algeria (lower 1/3)</li>
            <li><strong>Azimuthal / Planar (Circular):</strong> Australia, Cyprus, most islands</li>
          </ul>
        </div>
        <ul>
          <li><strong>Quoted Past MCQ Trick:</strong> <em>"How many coordinates on Earth's surface?"</em> → <strong>3</strong> (Latitude, Longitude, and <strong>Elevation Z</strong> relative to MSL = 0), <strong>NOT 2!</strong> (2D is only for flat maps.)</li>
          <li><strong>Memorize All Abbreviations (Explicitly Warned):</strong> <code>GCS</code>, <code>PCS</code>, <code>MSL</code>, <code>WGS 72</code>, <code>WGS 84</code>, <code>UTM</code>, <code>GPS</code>.</li>
          <li><strong>Earth Shape Models:</strong> <strong>Geoid</strong> (explicitly flagged exam definition — true irregular gravity/MSL surface) · <strong>Spheroid/Sphere</strong> (&gt;21 km error) · <strong>Ellipsoid</strong> (&lt;100 m error; Isaac Newton first proved oblate ellipsoid; Egyptian King Farouk ellipsoid &lt;5–6 m error).</li>
          <li><strong>5 Projection Distortions:</strong> Area, Distance, Direction, Angle, Shape (no projection preserves all 5). <strong>Mercator &amp; UTM</strong> (60 zones × 6°, Easting &amp; Northing only, no negatives, False Easting 500,000 m, ~4/10,000 distortion) flagged as likely exam topic.</li>
          <li><strong>GPS / GNSS:</strong> 24 satellites (21 active + 3 spare, 6 orbits × 4, 11h 58m orbit); 3 Segments (Space, Control: Master in Colorado + 4 monitoring stations, User); 3 systems: <strong>GPS</strong> (USA), <strong>GLONASS</strong> (Russia), <strong>Galileo</strong> (EU).</li>
          <li><strong>Excluded from Exam:</strong> Complex mathematical transformation equations between GCS and Cartesian <code>(X, Y, Z)</code> will NOT be on the exam.</li>
        </ul>
      `
    },
    {
      title: "Lecture 1 (Sep 27 · 65 min) — Global Reference Criteria, Tools vs. Technology & Foundations",
      badge: "Transcribed & Summarized",
      recSrc: "GIS-1",
      body: `
        <div class="callout callout-warn"><strong>Past Exam Question Style — Global Location Reference:</strong> Given street address, ZIP code, city name, and Lat/Long — which qualifies as a <strong>Global Reference</strong> and why? Must satisfy <strong>4 criteria: Global, Unchanging/Static, Measurable, Unrepeated</strong> → only <strong>Lat/Long, X-Y-Z, and Mercator</strong> pass! <em>(Place names repeat: Alexandria = 33 worldwide, Paris = 71!)</em></div>
        <ul>
          <li><strong>GIS Definition Rule:</strong> Write the <strong>final/general ("In General")</strong> definition unless a specific author/year (USGS, 1989, 2002) is asked.</li>
          <li><strong>Subsystems Count Trick:</strong> Total number of GIS subsystems is <strong>open</strong> (not fixed); <strong>minimum essential = 4</strong> (Input, Storage &amp; Retrieval, Analysis, Output).</li>
          <li><strong>Tools vs. Technology:</strong> Storage/retrieval only = <strong>Tools</strong>; Analysis + decision support = <strong>Technology</strong> (true GIS).</li>
          <li><strong>History Milestone:</strong> <strong>Roger Tomlinson (1968)</strong> — <em>"A Geographic Information System for Regional Planning"</em> = <strong>Father of GIS</strong>.</li>
          <li><strong>Procedures = Methods</strong> (synonymous in the 5 circular GIS components). No single individual Owner/Customer in GIS because GIS is typically public/global.</li>
        </ul>
      `
    },
    {
      title: "Lecture 2 (Oct 4 · 70 min) — Mixed Pixel 2 Rules, What/Where/When & Raster vs. Vector",
      badge: "Transcribed & Summarized",
      recSrc: "GIS-2",
      body: `
        <div class="callout callout-warn"><strong>"Between-the-Lines" Exam Favorite — Mixed Pixel Conflict (2 Rules):</strong> A raster pixel holds <strong>only 1 value</strong> (cannot be split). When two phenomena overlap in one pixel:<br/>
          <strong>1) Dominant Area / Majority Rule</strong> (most common) · <strong>2) Center-Point Rule</strong> (value at exact pixel center, even if smaller area).
        </div>
        <ul>
          <li><strong>What / Where / When Exam Question:</strong> <code>What</code> (Value) and <code>Where</code> (Location) are always required; <code>When</code> (Time) is conditional (required for dynamic human phenomena, omitted for slow natural changes like coastal erosion → <strong>2 or 3 questions</strong>).</li>
          <li><strong>Raster vs. Vector Table:</strong> Explicitly flagged as very important for <strong>MCQ &amp; True/False</strong> (Raster = large storage, faster matrix overlay <code>A[i][j]</code>, continuous/natural; Vector = small storage, discrete/human, hardcopy maps). Conversion between Raster &amp; Vector is allowed.</li>
          <li><strong>Verbal Extras:</strong> Sea level = <code>0</code> (negative elevation example: Qattara Depression); <strong>Digitizer</strong> traces paper maps into Vector; <strong>Fractals</strong> (natural shapes have fractional dimensions vs. integer for human-made shapes).</li>
        </ul>
      `
    },
    {
      title: "Lecture 3 (Oct 11 · 53 min) — Geometry vs. Topology, 'من حيث' Rule & Relational DB",
      badge: "Transcribed & Summarized",
      recSrc: "GIS-2",
      body: `
        <div class="callout callout-warn"><strong>Verbal Exam Traps (Lec 3):</strong>
          • <strong>Raster vs. Vector ("من حيث" Rule):</strong> Professor will NOT ask for all 13 points blindly — he asks to compare <em>"in terms of"</em> specific criteria; answer <strong>only</strong> what's requested.<br/>
          • <strong>Natural = Raster / Human = Vector:</strong> This is <em>"most suitable"</em>, <strong>NOT mandatory</strong> (classic True/False trap!).<br/>
          • <strong>Spatial &amp; Attribute Tables MUST Be Separate:</strong> Never put them in one table — store separately and link via <strong>Primary Key</strong>.
        </div>
        <ul>
          <li><strong>Geometry vs. Topology:</strong> <strong>Geometry fails</strong> in GIS (zooming changes size/area), while <strong>Topology succeeds</strong> because adjacency &amp; connectivity stay invariant regardless of scale.</li>
          <li><strong>Best DB for GIS:</strong> Out of 5 models (Tabular, Hierarchical, Network, Relational, OODB), <strong>Relational</strong> is explicitly best (4 reasons: Simple, Flexible, Storage Efficiency, Non-procedural).</li>
          <li><strong>Skipped / NOT in Exam:</strong> Basic Relational DB theory (already taken in DB courses) and SQL/Oracle PL-SQL criticism are explicitly <strong>excluded</strong>.</li>
        </ul>
      `
    },
    {
      title: "🔥 Lecture 4 (Oct 18 · 72 min) — GUARANTEED Generalization Q, 8 Sources & Digitizing Traps",
      badge: "GUARANTEED EXAM Q ★",
      recSrc: "GIS-3",
      body: `
        <div class="callout callout-warn"><strong>🔥 GUARANTEED EXAM QUESTION — Map Generalization (التعميم):</strong> <em>"التعميم جزء أساسي في المقرر، ولن يخلو منه امتحان!!"</em><br/>
        <strong>Exact Format:</strong> Two images (Original vs. Generalized) → identify which of the <strong>10 operations</strong> (only 10, NOT 13!) occurred and define/comment on it. Produces <strong>Virtual</strong> (approximated) data, not 100% literal reality.</div>
        <ul>
          <li><strong>Cost/Time Trap:</strong> General software top cost = <strong>Maintenance (60–80%)</strong> · <strong>GIS top cost = Data Capture (70–80%, 5–10× effort)</strong>. Only the <strong>USA</strong> provides free geographic data (to US citizens only).</li>
          <li><strong>8 Sources (Vector vs. Raster Rule):</strong> Digital images = <strong>Raster</strong> (RS, Aerial); Analog maps, Survey notes, Tabular = <strong>Vector</strong>; GPS / Direct GIS Import / Existing Digital Data (e.g. Kaggle) depend on format.</li>
          <li><strong>4 Analog Map Trust Criteria:</strong> Certified Authority, Creator(s), Reviewer(s), Date.</li>
          <li><strong>Multi-Camera Trap ("الزاوية خادعة"):</strong> Aerial needs <strong>3–4 cameras</strong>; Satellite RS needs <strong>3 different satellites</strong> (24 total = 21 active + 3 standby).</li>
          <li><strong>Digitizing &amp; DPI Traps:</strong> <strong>On-Screen Digitizing</strong> (Vector) eliminates <strong>Hardware/Transfer errors</strong>, <strong>NOT Human errors</strong>. <strong>Larger DPI</strong> = Higher Resolution, Slower Scan, Larger File. <strong>Image Model</strong> is excluded from the course.</li>
        </ul>
      `
    },
    {
      title: "Lecture 5 (Oct 25 · 79 min Complete) — Maps vs. Reports, 5 Scope Factors & Analysis Process",
      badge: "Transcribed & Summarized",
      recSrc: "GIS-4",
      body: `
        <div class="callout callout-warn"><strong>Explicitly Flagged MCQ / T-F — Maps vs. Reports:</strong> <strong>Maps</strong> are best for showing geographic <strong>relationships</strong>; <strong>Reports</strong> are best for summarizing <strong>numeric/tabular data &amp; calculated values</strong>.</div>
        <ul>
          <li><strong>Analytical Problem-Solving Question (Likely in Final):</strong> Given a real-world scenario, define its <strong>Scope (5 questions)</strong>, workflow steps, and appropriate spatial analysis methods.</li>
          <li><strong>5 Factors Determining Scope (Heavily Emphasized):</strong> <strong>Project Objective (#1)</strong>, Available Data, Spatial Scale, Time Period, Required Accuracy.</li>
          <li><strong>Exam Writing Rules:</strong> <em>"List"</em> = titles only; single item = full detail; <strong>no map drawing</strong> required.</li>
          <li><strong>Trap Alerts:</strong> GIS Analysis ≠ Statistics (Statistics is only a minor subset for attributes). <strong>Query by Attribute</strong> acts like a plain DB (returns names without map locations), whereas <strong>Query by Location</strong> links data directly to place.</li>
        </ul>
      `
    },
    {
      title: "Lecture 6 (Nov 1 · 76 min) — 8 Analysis Types, WIMP/DTM Abbreviations & Unseen Scenarios",
      badge: "Transcribed & Summarized",
      recSrc: "GIS-4",
      body: `
        <div class="callout callout-warn"><strong>Abbreviations Warned for MCQs:</strong> Memorize <code>WIMP</code> (Windows, Icons, Menus, Pointers), <code>DTM</code>, <code>DEM</code>, <code>TIN</code>, <code>DTA</code>, <code>IR</code>, <code>DBMS</code>, <code>GUI</code>, <code>DSS</code>.</div>
        <ul>
          <li><strong>GIS &amp; AI = DSS (Core Principle):</strong> GIS (and AI) only <em>supports</em> human decision-making and never makes the final decision.</li>
          <li><strong>Unseen External Scenarios:</strong> Exam may give an external scenario and ask which analysis type, input layers, and workflow steps fit (practice: 500 m River Buffer · 4-Layer Hospital Suitability · 125 Housing Units Overlay).</li>
          <li><strong>4 Causes of Missing Data (Interpolation):</strong> Human digitization error, scanning error, generalization, satellite/aerial noise.</li>
          <li><strong>Network Analysis:</strong> Most used connectivity operation in Computer Science (shortest/best path, tied to Graphs &amp; Operations Research).</li>
          <li><strong>Pre-Analysis Accuracy:</strong> Spatial measurements require <strong>≥ 99.9%</strong> map accuracy (0.5 cm shift in boundary arbitration = huge area).</li>
        </ul>
      `
    }
  ],

  diagrams: [
    {
      title: "1. Vector (Object-Based) vs. Raster (Field-Based) Data Models",
      caption: "GIS-2 pp. 1–9: Vector uses exact X,Y coordinates (Points, Lines, Polygons); Raster divides space into a regular grid of pixels/cells.",
      svg: `
        <svg viewBox="0 0 640 210" style="width:100%;max-width:640px;display:block;margin:0 auto;">
          <!-- Vector Box -->
          <rect x="10" y="12" width="290" height="186" rx="12" fill="rgba(99,102,241,0.08)" stroke="#6366f1" stroke-width="2"/>
          <text x="155" y="36" text-anchor="middle" fill="#a5b4fc" font-size="15" font-weight="700">VECTOR (Object-Based)</text>
          <circle cx="65" cy="85" r="7" fill="#22d3ee"/>
          <text x="80" y="90" fill="#e2e8f0" font-size="12">Point (x, y) — Tree / Well</text>
          <polyline points="45,135 110,118 175,142 245,120" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
          <text x="55" y="158" fill="#fbbf24" font-size="12">Line (Arcs/Nodes) — Road / River</text>
          <polygon points="180,58 265,65 250,104 170,96" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="2.5"/>
          <text x="218" y="86" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Polygon</text>
          <text x="155" y="184" text-anchor="middle" fill="#94a3b8" font-size="11">Sharp boundaries · Small files · Topology</text>

          <!-- Raster Box -->
          <rect x="340" y="12" width="290" height="186" rx="12" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-width="2"/>
          <text x="485" y="36" text-anchor="middle" fill="#67e8f9" font-size="15" font-weight="700">RASTER (Field-Based Grid)</text>
          <g transform="translate(405,52)">
            <rect x="0" y="0" width="32" height="28" fill="#1e293b" stroke="#475569"/>
            <rect x="32" y="0" width="32" height="28" fill="#0ea5e9" stroke="#475569"/>
            <rect x="64" y="0" width="32" height="28" fill="#0284c7" stroke="#475569"/>
            <rect x="96" y="0" width="32" height="28" fill="#1e293b" stroke="#475569"/>
            <rect x="128" y="0" width="32" height="28" fill="#10b981" stroke="#475569"/>
            <rect x="0" y="28" width="32" height="28" fill="#1e293b" stroke="#475569"/>
            <rect x="32" y="28" width="32" height="28" fill="#38bdf8" stroke="#475569"/>
            <rect x="64" y="28" width="32" height="28" fill="#10b981" stroke="#475569"/>
            <rect x="96" y="28" width="32" height="28" fill="#10b981" stroke="#475569"/>
            <rect x="128" y="28" width="32" height="28" fill="#059669" stroke="#475569"/>
            <rect x="0" y="56" width="32" height="28" fill="#0ea5e9" stroke="#475569"/>
            <rect x="32" y="56" width="32" height="28" fill="#10b981" stroke="#475569"/>
            <rect x="64" y="56" width="32" height="28" fill="#059669" stroke="#475569"/>
            <rect x="96" y="56" width="32" height="28" fill="#f59e0b" stroke="#475569"/>
            <rect x="128" y="56" width="32" height="28" fill="#f59e0b" stroke="#475569"/>
            <rect x="0" y="84" width="32" height="28" fill="#1e293b" stroke="#475569"/>
            <rect x="32" y="84" width="32" height="28" fill="#1e293b" stroke="#475569"/>
            <rect x="64" y="84" width="32" height="28" fill="#f59e0b" stroke="#475569"/>
            <rect x="96" y="84" width="32" height="28" fill="#d97706" stroke="#475569"/>
            <rect x="128" y="84" width="32" height="28" fill="#1e293b" stroke="#475569"/>
          </g>
          <text x="485" y="184" text-anchor="middle" fill="#94a3b8" font-size="11">Continuous data (DEM, Temp) · Pixel resolution</text>
        </svg>
      `
    },
    {
      title: "2. Spatial Overlay (4 Set Ops) + Buffer & Clip",
      caption: "GIS-4 pp. 13–20: Remember Intersection (AND), Union (OR), Difference (A − B), Buffer (distance zone), and Clip (cookie-cutter inside boundary).",
      svg: `
        <svg viewBox="0 0 660 175" style="width:100%;max-width:660px;display:block;margin:0 auto;">
          <!-- Intersect -->
          <g transform="translate(15,18)">
            <circle cx="42" cy="58" r="34" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-width="2"/>
            <circle cx="78" cy="58" r="34" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="2"/>
            <path d="M60,30 A34,34 0 0,1 60,86 A34,34 0 0,1 60,30" fill="#10b981" opacity="0.8"/>
            <text x="60" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Intersection (A ∩ B)</text>
            <text x="60" y="133" text-anchor="middle" fill="#94a3b8" font-size="10">Common overlap only</text>
          </g>
          <!-- Union -->
          <g transform="translate(175,18)">
            <circle cx="42" cy="58" r="34" fill="rgba(16,185,129,0.55)" stroke="#10b981" stroke-width="2"/>
            <circle cx="78" cy="58" r="34" fill="rgba(16,185,129,0.55)" stroke="#10b981" stroke-width="2"/>
            <text x="60" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Union (A ∪ B)</text>
            <text x="60" y="133" text-anchor="middle" fill="#94a3b8" font-size="10">All features combined</text>
          </g>
          <!-- Buffer -->
          <g transform="translate(345,18)">
            <rect x="20" y="34" width="90" height="48" rx="24" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
            <line x1="36" y1="58" x2="94" y2="58" stroke="#22d3ee" stroke-width="4"/>
            <text x="65" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Buffer Zone</text>
            <text x="65" y="133" text-anchor="middle" fill="#94a3b8" font-size="10">Fixed distance (e.g. 500m)</text>
          </g>
          <!-- Clip -->
          <g transform="translate(505,18)">
            <line x1="12" y1="32" x2="128" y2="84" stroke="#475569" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="35" y="28" width="70" height="60" rx="8" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-width="2.2"/>
            <line x1="35" y1="42" x2="105" y2="74" stroke="#10b981" stroke-width="4"/>
            <text x="70" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Clip (Boundary Cut)</text>
            <text x="70" y="133" text-anchor="middle" fill="#94a3b8" font-size="10">Keep roads inside city</text>
          </g>
        </svg>
      `
    },
    {
      title: "3. Anatomy of a Map — The 7 Core Map Elements (GIS-5 pp. 12–15)",
      caption: "Map Title = first thing read · Map Body = most important element · Always include Legend, Scale Bar, North Arrow, Border, and Source Info.",
      svg: `
        <svg viewBox="0 0 600 260" style="width:100%;max-width:600px;display:block;margin:0 auto;">
          <!-- 6. Border/Frame -->
          <rect x="12" y="10" width="576" height="240" rx="8" fill="rgba(15,23,42,0.5)" stroke="#94a3b8" stroke-width="3"/>
          <text x="24" y="28" fill="#94a3b8" font-size="10">6. Map Border / Frame</text>
          <!-- 2. Title -->
          <rect x="150" y="20" width="300" height="30" rx="6" fill="rgba(99,102,241,0.25)" stroke="#6366f1" stroke-width="1.8"/>
          <text x="300" y="40" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">2. MAP TITLE (First Thing Read)</text>
          <!-- 1. Map Body -->
          <rect x="28" y="60" width="380" height="145" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.2"/>
          <text x="218" y="130" text-anchor="middle" fill="#34d399" font-size="15" font-weight="700">1. MAP BODY (Most Important)</text>
          <rect x="315" y="145" width="82" height="50" rx="5" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="1.5"/>
          <text x="356" y="174" text-anchor="middle" fill="#67e8f9" font-size="10">Inset Map</text>
          <!-- 5. North Arrow -->
          <rect x="424" y="60" width="148" height="56" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="498" y="84" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="700">↑ N</text>
          <text x="498" y="104" text-anchor="middle" fill="#e2e8f0" font-size="11">5. North Arrow</text>
          <!-- 3. Legend -->
          <rect x="424" y="126" width="148" height="79" rx="6" fill="rgba(99,102,241,0.16)" stroke="#6366f1" stroke-width="1.8"/>
          <text x="498" y="148" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="700">3. Legend</text>
          <rect x="440" y="158" width="14" height="10" fill="#10b981"/><text x="460" y="167" fill="#e2e8f0" font-size="10">Forest</text>
          <line x1="440" y1="184" x2="454" y2="184" stroke="#f59e0b" stroke-width="3"/><text x="460" y="188" fill="#e2e8f0" font-size="10">Road</text>
          <!-- 4. Scale Bar & 7. Source -->
          <rect x="28" y="214" width="240" height="26" rx="5" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" stroke-width="1.5"/>
          <text x="148" y="231" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">4. Scale Bar (Words / RF 1:25,000 / Bar)</text>
          <rect x="280" y="214" width="292" height="26" rx="5" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="426" y="231" text-anchor="middle" fill="#cbd5e1" font-size="11">7. Source Info / Acknowledgements</text>
        </svg>
      `
    }
  ],

  comparisons: [
    {
      title: "1. Raster Data vs. Vector Data (Official 12-Point Comparison — GIS-2 pp. 8–9)",
      html: `
        <div class="table-card"><table class="data-table">
          <thead><tr><th>Aspect</th><th>Raster Data (Field-Based)</th><th>Vector Data (Object-Based)</th></tr></thead>
          <tbody>
            <tr><td><strong>Representation</strong></td><td>Grid of cells / pixels (rows &amp; columns)</td><td>Points, Lines (arcs), Polygons (X,Y coordinates)</td></tr>
            <tr><td><strong>Examples</strong></td><td>Elevation (DEM), temperature, satellite images</td><td>Roads, buildings, parcels, utility networks</td></tr>
            <tr><td><strong>Geometry</strong></td><td>Continuous surface divided into equal squares</td><td>Discrete objects with sharp boundaries</td></tr>
            <tr><td><strong>Resolution</strong></td><td>Fixed cell size (smaller cell = higher detail, larger file)</td><td>Independent of scale (precise coordinates)</td></tr>
            <tr><td><strong>File Size</strong></td><td>Large (stores every cell)</td><td>Compact / smaller</td></tr>
            <tr><td><strong>Analysis Strengths</strong></td><td>Overlay, surface/terrain modeling, math on cells</td><td>Network analysis, topology, accurate measurement</td></tr>
            <tr><td><strong>Formats</strong></td><td>GeoTIFF, IMG, JPEG, PNG</td><td>Shapefile (.shp), GeoJSON, KML, GPKG</td></tr>
            <tr><td><strong>Limitations</strong></td><td>Blocky edges, poor network/topology support</td><td>Complex data structure, poor for continuous fields</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: "2. Graticule vs. Grid (GIS-Book pp. 59–60) & Geographic vs. Projected CRS (pp. 66–71)",
      html: `
        <div class="table-card"><table class="data-table">
          <thead><tr><th>Feature</th><th>Graticule (Geographic CRS)</th><th>Grid (Projected CRS)</th></tr></thead>
          <tbody>
            <tr><td><strong>Lines</strong></td><td>Curved latitude &amp; longitude lines (meridians converge at poles)</td><td>Straight, parallel &amp; orthogonal Eastings / Northings</td></tr>
            <tr><td><strong>Units</strong></td><td>Degrees, minutes, seconds (e.g., WGS 84)</td><td>Meters / linear units (e.g., UTM: 60 zones × 6°)</td></tr>
            <tr><td><strong>Surface</strong></td><td>3D Ellipsoid / Sphere (&gt; 1 km curved surface)</td><td>2D Flat projected plane</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: "3. Editing Modes & Scanner Types (GIS-3 pp. 6–10)",
      html: `
        <div class="table-card"><table class="data-table">
          <thead><tr><th>Comparison</th><th>Option A</th><th>Option B</th></tr></thead>
          <tbody>
            <tr><td><strong>Scanners (p. 6–7)</strong></td><td><strong>Flatbed Scanner:</strong> Document lies flat on glass; good for small/rigid maps</td><td><strong>Drum Scanner:</strong> Document wraps around rotating drum; high precision for large maps</td></tr>
            <tr><td><strong>Editing Mode (p. 8–9)</strong></td><td><strong>Batch Mode:</strong> Automatic software rules applied to whole dataset at once</td><td><strong>Interactive Mode:</strong> Operator inspects and edits errors manually on screen</td></tr>
            <tr><td><strong>Editing Problems</strong></td><td><strong>Vector (7):</strong> Misclosures, overshoots/undershoots, labels, knots, slivers/gaps, sheet merge, generalization</td><td><strong>Raster (5):</strong> Noise (digital filter), line thinning (1 px), gap removal (avg scan lines), stray pixels, resampling</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: "4. ArcGIS vs. QGIS (GIS-Book pp. 76–85)",
      html: `
        <div class="table-card"><table class="data-table">
          <thead><tr><th>Feature</th><th>ArcGIS (ESRI)</th><th>QGIS (Quantum GIS)</th></tr></thead>
          <tbody>
            <tr><td><strong>License &amp; Cost</strong></td><td>Commercial / Proprietary (~1/3 market share)</td><td>Free &amp; Open-Source (free cost + free liberty)</td></tr>
            <tr><td><strong>Architecture</strong></td><td>3 tiers (ArcView → ArcEditor → ArcInfo); 3 modules (ArcMap, ArcCatalog, ArcToolbox)</td><td>"All ensuite" unified desktop interface</td></tr>
            <tr><td><strong>Platform</strong></td><td>Primarily Windows</td><td>Cross-platform (Windows, macOS, Linux)</td></tr>
          </tbody>
        </table></div>
      `
    }
  ],

  lists: [
    { title: "5 Components of GIS (GIS-1 p. 7–8)", mnemonic: "H-S-D-P-M", items: ["Hardware", "Software", "Data (most important component)", "People", "Methods / Procedures"] },
    { title: "4 Functional Subsystems of GIS (GIS-1 p. 9–10)", mnemonic: "I-S-M-O", items: ["Data Input", "Data Storage & Retrieval", "Data Manipulation & Analysis (heart of GIS)", "Data Output & Display"] },
    { title: "4 Official Advantages of GIS (GIS-1 p. 12 · Book p. 13)", mnemonic: "C-B-I-M (Stick strictly to these 4!)", items: ["Cost Savings from Greater Efficiency (10–30% savings)", "Better Decision Making", "Improved Communication", "Managing Geographically"] },
    { title: "7 Vector Editing Problems (GIS-3 p. 9)", mnemonic: "M-O-L-K-S-C-G", items: ["Polygon misclosures", "Overshoots and undershoots", "Polygon labels", "Knots, backtracks, and wild lines", "Slivers and gaps", "Map sheet combination", "Line generalization"] },
    { title: "5 Raster Editing Problems (GIS-3 p. 10)", mnemonic: "N-L-G-S-R", items: ["Noise removal (digital filtering)", "Line thinning (reduce to 1 pixel wide)", "Gap removal (averaging scan lines)", "Stray pixel removal", "Re-assigning (resampling)"] },
    { title: "8 Types of GIS Spatial Analysis (GIS-4 pp. 10–19)", mnemonic: "M-R-O-B-B-N-C-T", items: ["Spatial Measurements & Statistical Analysis", "Information Retrieval / Selection (Attribute & Geography)", "Spatial Overlay (Intersection, Union, Difference, Complement)", "Boundary Analysis / Districting", "Buffer Analysis", "Neighborhood Operations (Search, Point-in-polygon, Topographic, Interpolation, Contours)", "Connectivity Operations (Contiguity, Proximity, Visibility/Viewshed, Network Analysis)", "Digital Terrain Analysis (DTM/DEM, TIN)"] },
    { title: "7 Core Map Elements (GIS-5 pp. 12–15)", mnemonic: "B-T-L-S-N-F-S", items: ["Map Body (most important; + Inset Map)", "Map Title (first thing read)", "Legend", "Scale Bar (Words, RF, Graphic Bar)", "North Arrow (Compass Rose)", "Map Border / Frame", "Source Info / Acknowledgements"] },
    { title: "8 Principles of Good Map Design (GIS-5 pp. 15–16)", mnemonic: "C-S-B-C-A-C-R-V", items: ["Clarity", "Simplicity", "Balance", "Colour Selection", "Accuracy", "Consistency", "Readability", "Visual Hierarchy"] },
    { title: "5 Map Classification Methods (GIS-5 pp. 16–17)", mnemonic: "E-Q-N-S-M", items: ["Equal Interval", "Quantile", "Natural Breaks (Jenks — min within-class, max between-class variance)", "Standard Deviation", "Manual Classification"] },
    { title: "5 Reasons to Use QGIS (GIS-Book p. 83–85)", mnemonic: "Free · Free · Dev · Docs · Cross", items: ["Free of cost", "Free as in liberty (open source)", "Constantly developing", "Extensive documentation & help", "Cross-platform (Windows, macOS, Linux)"] }
  ],

  mcqs: [
    { q: "Which definition of GIS is attributed to Phillips (2002)?", opts: ["Managing geographic data to solve spatial problems", "A computer system that allows the analysis and display of data with a spatial component", "Hardware, software, and procedures for complex planning", "Photographic layering linked to a relational database"], ans: 1, exp: "GIS-1 p. 2: Phillips (2002) defines GIS as 'a computer system that allows the analysis and display of data with a spatial component'." },
    { q: "Which functional subsystem is called the 'heart of a GIS' and distinguishes it from CAD/DBMS?", opts: ["Data Input", "Data Storage & Retrieval", "Data Manipulation & Analysis", "Data Output & Display"], ans: 2, exp: "GIS-1 p. 10: Data Manipulation & Analysis is the heart of a GIS." },
    { q: "Why was photozincography NOT considered a true GIS?", opts: ["It could not print layers", "It only used plastic film", "The maps were just images with no linked database", "It lacked contour lines"], ans: 2, exp: "GIS-1 p. 4: Photozincography produced layered images but had no linked database." },
    { q: "What is the typical operational cost saving reported from implementing GIS?", opts: ["1–5%", "10–30%", "50–60%", "70–80%"], ans: 1, exp: "GIS-1 p. 12: Cost Savings from Greater Efficiency typically yields 10–30% operational savings." },
    { q: "Which spatial model treats space as continuous (e.g., temperature, elevation)?", opts: ["Object-based (vector)", "Field-based (raster)", "Relational model", "Arc/node model"], ans: 1, exp: "GIS-2 p. 1–2: Field-based (raster) models represent continuous phenomena across space." },
    { q: "How does Image data differ from Raster data in GIS?", opts: ["Image data uses points and polygons", "Image data lacks internal formats required for analysis and modeling", "Image files are always smaller than vector files", "Image data requires arc/node topology"], ans: 1, exp: "GIS-2 p. 5: Image data lacks the internal formats needed for GIS analysis and modeling." },
    { q: "In arc/node topology, what does an isolated node represent?", opts: ["A polygon", "A dangling arc", "A point feature", "A raster pixel"], ans: 2, exp: "GIS-2 p. 12: An isolated node in arc/node topology represents a point feature." },
    { q: "How does a GIS link separately stored spatial data and attribute data?", opts: ["Raster matrix", "Primary key", "Affine transformation", "Digital filtering"], ans: 1, exp: "GIS-2 p. 10–11, 16: Spatial and attribute tables are linked via a shared Primary Key." },
    { q: "What share of total GIS setup cost goes into building the database (data capture & editing)?", opts: ["10–30%", "40–50%", "70–80%", "90–95%"], ans: 2, exp: "GIS-3 p. 1: Data capture and editing accounts for 70–80% of total GIS cost (5–10× HW/SW cost)." },
    { q: "During manual digitizing, map mounting converts table coordinates to map coordinates using:", opts: ["Digital filtering", "Affine transformation", "Scan-line averaging", "Relational join"], ans: 1, exp: "GIS-3 p. 4: Affine transformation transforms digitizer table coordinates into map coordinates." },
    { q: "In raster editing, how is noise removal performed?", opts: ["Averaging scan lines", "Digital filtering", "Batch polygon closure", "Line thinning"], ans: 1, exp: "GIS-3 p. 10: Raster noise removal uses digital filtering (whereas gap removal averages scan lines)." },
    { q: "Representing a group of small buildings as a single built-up area is which generalization method?", opts: ["Amalgamation", "Typification", "Aggregation", "Symbolization"], ans: 2, exp: "Generalization p. 3, 7: Aggregation combines nearby small features (like buildings) into one built-up area." },
    { q: "GIS data description answers 'where?', whereas GIS data analysis answers:", opts: ["'who owns it?'", "'why is it there?'", "'how big is the file?'", "'which scanner captured it?'"], ans: 1, exp: "GIS-4 p. 2: Description = 'where?'; Analysis = 'why is it there?'." },
    { q: "Which of the following is NOT one of the 4 official advantages of GIS in Sec. 1.7?", opts: ["Cost Savings from Greater Efficiency", "Better Decision Making", "Improved Communication", "Automatic Hardware Replacement"], ans: 3, exp: "GIS-Book p. 13: The 4th official advantage is 'Managing Geographically'." },
    { q: "Which statistical tools are used in Exploratory Spatial Data Analysis (ESDA)?", opts: ["SQL and Avenue", "Moran's I and G statistics", "Affine and Resampling", "TIN and RF"], ans: 1, exp: "GIS-4 p. 8: ESDA ('let the data speak for themselves') uses Moran's I and G statistics." },
    { q: "Which spatial operation extracts data inside a specific boundary (e.g., roads inside a city)?", opts: ["Buffer", "Clip", "Union", "Dissolve"], ans: 1, exp: "GIS-4 p. 19: Clip acts like a cookie-cutter to extract features within a boundary." },
    { q: "Contour lines connecting points of equal barometric pressure are called:", opts: ["Bathymetric lines", "Isothermal lines", "Isobars", "Graticules"], ans: 2, exp: "GIS-4 p. 16: Isobars connect equal barometric pressure (isothermal = temperature, bathymetric = water depth)." },
    { q: "Which connectivity operation determines all points visible from a specific location on a DTM?", opts: ["Contiguity", "Visibility function (viewshed modeling)", "Buffering", "Districting"], ans: 1, exp: "GIS-4 p. 17: Visibility (viewshed modeling) computes visible areas from a point on a DTM." },
    { q: "Which visualization uses colors or shades to represent density, percentages, or rates across regions?", opts: ["Dot density map", "Graduated symbol map", "Choropleth map", "Topographic contour map"], ans: 2, exp: "GIS-5 p. 5: Choropleth maps use colors/shades to show density, percentages, or rates." },
    { q: "Which map element is the MOST important part of a map containing the map information?", opts: ["Map title", "Legend", "Map body", "Scale bar"], ans: 2, exp: "GIS-5 p. 12: Map Body is the most important element (while Map Title is the first thing read)." },
    { q: "In the Representative Fraction (RF) scale 1:25,000, what is 25,000 called?", opts: ["Numerator", "Scale denominator", "False Easting", "Zone width"], ans: 1, exp: "GIS-5 p. 14: In RF 1:25,000, 25,000 is the scale denominator." },
    { q: "Which classification method minimizes within-class differences and maximizes between-class differences?", opts: ["Equal Interval", "Quantile", "Natural Breaks (Jenks)", "Manual"], ans: 2, exp: "GIS-5 p. 17: Natural Breaks (Jenks) minimizes variance within classes and maximizes it between classes." },
    { q: "How is the UTM coordinate system divided globally?", opts: ["36 zones of 10° each", "60 zones of 6° each", "24 zones of 15° each", "180 zones of 2° each"], ans: 1, exp: "GIS-Book p. 70–71: UTM divides the Earth into 60 zones, each 6° wide." },
    { q: "What is the minimum number of GPS satellites required for trilateration?", opts: ["2 satellites", "3 satellites", "4 satellites", "6 satellites"], ans: 2, exp: "GIS-Book p. 74: GPS requires a minimum of 4 satellites for 3D position + time trilateration." }
  ]
};
