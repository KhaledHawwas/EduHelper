# IS427 GIS — Exam-Focused Study Guide: Chapters 4, 5 & GIS Book Highlights (Ch. 1, 6, 7)

> **Sources:** `GIS-4.pdf` (pp. 1–22), `GIS-5.pdf` (pp. 1–17), and `GIS-Book.pdf` (pp. 1–85).  
> Every definition, list, and comparison below is verified directly against the official course PDFs.  
> *Note:* Items labeled **[Memory Aid]** are study mnemonics added for exam recall and are not part of the textbook text.

---

## Part 1: GIS Book — Chapter 1 Key Exam Definitions & The 4 Advantages (`GIS-Book.pdf`)

### 1.1 Exact "In General" Definition of GIS (`GIS-Book p. 3–4`)
> **Exact Exam Definition ("In general"):**  
> *"In general it can be defined as a **computer-based system that support capture, management, manipulation, analysis, modeling, and display of spatially referenced data that provides planning, management, development and humanitarian solutions**."* (`GIS-Book p. 3–4`)

#### Supporting Author Definitions (`GIS-Book p. 2–3`)
| Source / Author | Core Focus of Definition | Citation |
|---|---|---|
| **Preamble ("In a general sense")** | Any information system that **integrates, stores, edits, analyzes, shares, and displays** geographic information; transforms data with a spatial component (the "where") via structuring, formatting, conversion, and modeling. | `GIS-Book p. 2–3` |
| **Rhind (1989)** | A system of **hardware, software, and procedures** designed to support capture, management, manipulation, analysis, modeling, and display of spatially referenced data for solving complex planning & management problems. | `GIS-Book p. 3` |
| **USGS (1997)** | A computer system capable of **assembling, storing, manipulating, and displaying** geographically referenced information. | `GIS-Book p. 3` |
| **Lo & Yeung (2002)** | A set of computer-based systems for **managing geographic data** and using those data to **solve spatial problems**. | `GIS-Book p. 3` |
| **Phillips (2002)** | A computer system that allows the **analysis and display** of data with a spatial component. | `GIS-Book p. 3` |

**[Memory Aid] — "C-M-M-A-M-D → P-M-D-H":**  
**C**apture, **M**anagement, **M**anipulation, **A**nalysis, **M**odeling, **D**isplay → **P**lanning, **M**anagement, **D**evelopment, **H**umanitarian solutions.

---

### 1.2 Exact 4 Advantages of GIS (`GIS-Book p. 13`, Section 1.7)
1. **Cost Savings from Greater Efficiency:** Typical implementations yield **10% to 30% savings** in operational expenses (reduced fuel use and staff time, improved customer service, more efficient scheduling). *Example:* City of Woodland fleet scheduling. (`GIS-Book p. 13`)
2. **Better Decision Making:** Go-to technology for location decisions (real estate site selection, route/corridor selection, evacuation planning, conservation, natural resource extraction). *Example:* Taiwan typhoon disaster decision support system. (`GIS-Book p. 13`)
3. **Improved Communication:** GIS-based maps and visualizations assist in understanding situations and storytelling across teams, departments, disciplines, organizations, and the public. *Example:* Michels Corporation. (`GIS-Book p. 13`)
4. **Managing Geographically:** Essential to understanding what is happening and what will happen in geographic space so organizations can prescribe action. *Example:* Kuwait University multibillion-dollar expansion. (`GIS-Book p. 13`)

**[Memory Aid] — "C-B-I-M" (Can Build Improved Management):**  
**C**ost savings · **B**etter decisions · **I**mproved communication · **M**anaging geographically.

---

## Part 2: Chapter 4 — GIS Spatial Data Analysis (`GIS-4.pdf` & `GIS-Book pp. 44–53`)

### 2.1 Core Definitions & Communication of Results (`GIS-4 p. 1–2, 4`)
* **Geographical Analysis:** Studying real-world processes by developing and applying models to illuminate underlying trends in geographical data and make new information available. (`GIS-4 p. 1`)
* **GIS Spatial Data Analysis:** The process of examining geographic data to identify spatial patterns, relationships, distributions, and trends, and to solve problems related to location—combining geographic information, statistical methods, mathematical operations, and computer-based tools. (`GIS-4 p. 2`)
* **GIS Analysis:** Deriving information from one or more layers of spatial data; *"perhaps the most important capability of a GIS."* (`GIS-4 p. 4`)
* **Key Question Distinction (`GIS-4 p. 2`):**
  * **GIS Data Description** answers **"where?"**
  * **GIS Data Analysis** answers **"why is it there?"**
  * **Information Retrieval / Selection** answers **"what is where?"** (`GIS-4 p. 11`)
* **Communicating Results (`GIS-4 p. 2`):**
  * **Map:** Best for displaying **geographical relationships**.
  * **Report:** Most appropriate for summarizing **tabular data** and documenting **calculated values**.
  * **Charts:** Can also be used.

---

### 2.2 Objectives of Spatial Data Analysis (`GIS-4 p. 2–3`) — Exact 7-Item List
1. Identify geographic patterns and distributions.
2. Measure distances and areas.
3. Analyze relationships between geographic features.
4. Detect spatial clusters and anomalies.
5. Predict future geographic changes.
6. Support planning and decision-making.
7. Find suitable locations for facilities and services.

---

### 2.3 Scope of Analysis in GIS (`GIS-4 p. 5–8`)
* **Definition:** The range of tasks, methods, geographic areas, datasets, and questions included in a spatial analysis project. It depends on: **project objectives, available data, spatial scale, time period, and required accuracy**. (`GIS-4 p. 5`)

#### A. Five Main Components of the Scope of GIS Analysis (`GIS-4 p. 5–7`)
| # | Component | What It Defines | Examples (`GIS-4 p. 5–7`) |
|---|---|---|---|
| 1 | **Geographic Scope** | Geographical area covered | Building, neighborhood, city, governorate, country, watershed |
| 2 | **Data Scope** | Spatial datasets required | Satellite images, elevation models, roads, rivers, population, administrative boundaries |
| 3 | **Methodological Scope** | Analytical methods and operations | Buffering, overlay, interpolation, network analysis, spatial statistics |
| 4 | **Temporal Scope** | Time period examined | Urban growth 2010–2025; annual vegetation changes |
| 5 | **Analytical & Output Scope** | Questions to answer & results to produce | Risk maps, statistical tables, suitability maps, recommended locations |

**[Memory Aid] — "G-D-M-T-A":** **G**eographic · **D**ata · **M**ethodological · **T**emporal · **A**nalytical & Output.

#### B. Four Important Functions of the Analysis Sub-Component (`GIS-4 p. 8`)
1. **Selection:** Simple operation, but critical because all subsequent work depends on its results.
2. **Manipulation:** Aggregation, buffering, overlaying, and interpolation.
3. **Exploration:** First step in discovering new patterns or clusters. **Explorative Spatial Data Analysis (ESDA)** works inductively (*"we let the data speak for themselves"*). Key tools: **Moran's I** and **G statistics**.
4. **Confirmation:** Tools for estimation of process models, simulation, and forecasting.

> **How GIS Analysis Differs from Standard Statistical Analysis (`GIS-4 p. 8`):** Attribute data have established links to maps for visual analysis, so any statistic automatically carries geographic properties and can be placed on a map for visual processing.

**[Memory Aid] — "S-M-E-C":** **S**election · **M**anipulation · **E**xploration (ESDA) · **C**onfirmation.

---

### 2.4 Basic Procedure for Geographical Analysis (`GIS-4 p. 8–9`) — Exact 7 Steps
1. **Establish the objectives and criteria** for the analysis (define problem & sequence of operations).
2. **Prepare the data for spatial operations** (prepare map coverages; add needed attributes).
3. **Perform the spatial operations** (combine coverages: buffering, manipulating features, polygon overlay).
4. **Prepare the derived data for tabular analysis** (ensure feature attribute table has all needed items).
5. **Perform the tabular analysis** (calculate and query the relational database using the Step 1 model).
6. **Evaluate and interpret the results** (check validity using simple map displays and reports).
7. **Refine the analysis** if needed and repeat.

**[Memory Aid] — "E-P-S-P-T-E-R":** **E**stablish → **P**repare spatial → **S**patial ops → **P**repare tabular → **T**abular ops → **E**valuate → **R**efine.

---

### 2.5 Types of GIS Analysis (`GIS-4 p. 10–19`)

#### 1. Spatial Measurements & Spatial Statistical Analysis (`GIS-4 p. 10`)
* **Spatial Measurements:** Distance between two points, area of a polygon, length of a line/boundary (simple on one map, or complex overlapping areas on multiple maps).
* **Spatial Statistical Analysis:** Uses statistical methods to identify clusters, spatial autocorrelation, and geographic patterns (e.g., identifying areas with unusually high crime rates).

#### 2. Information Retrieval / Selection (`GIS-4 p. 11–12`)
Answers **"what is where?"** via an embedded or linked **DBMS**.
* **a) Searches by Attribute (Selection by Attribute):** Controlled by the relational DBMS. **`Find`** is the basic attribute search (retrieves a single record via browse or search). Data reorganization examples: `show attributes`, `show records`, `generate a report`, `find`, `recode`, `select`, `renumber`, `sort`, `compute` (creates new attributes from calculated values), `restrict`, `join`, `replace`. *Limitation:* Poor for indicating location—work as "humble assistants" in geographic search.
* **b) Searches by Geography (Spatial Selection):** Extracts features based on location. Most common form is **buffering** (spatial retrieval around points, lines, or areas based on distance).
* **c) The Query Interface (Query):** Integrated with **WIMP** (*Windows, Icons, Menus, Pointers*) and **GUI**; supports menu queries, **SQL** (Standard Query Language), and macro/scripting languages for automating repetitive tasks (e.g., ArcView's **Avenue**, MapInfo's **MapBasic**, Arc/Info's **AML**).

#### 3. Spatial Overlay (`GIS-4 p. 12–13`)
* Joins and views together two or more separate layers sharing all or part of the same area to produce a new dataset showing spatial relationships (e.g., agricultural land within suitable soil areas).
* Applies **4 set-theoretic operations:** **Intersection, Union, Difference, and Complement**.

#### 4. Boundary Analysis / Districting (`GIS-4 p. 13–14`)
* Identifies, examines, compares, and analyzes limits separating geographic areas; often called **districting**.
* Iterative process defining regions by specific criteria (e.g., demographic characteristics, or determining how many schools belong to each city district).

#### 5. Buffer Analysis (`GIS-4 p. 14–15`)
* Creates a zone at a specified distance around a geographic feature (point, line, or polygon), then selects features falling inside or outside the buffer to identify neighborhood (e.g., buildings within 500 m of a river).

#### 6. Neighborhood Operations (`GIS-4 p. 15–16`) — 5 Functions
Evaluate characteristics of the area surrounding a specific location:
1. **Search functions:** Retrieve features within a search window (rectangle, circle, or polygon).
2. **Line-in-polygon & Point-in-polygon:** Determine whether a linear/point feature lies inside a polygon or report which polygon(s) contain it.
3. **Topographic functions:** Compute **slope** or **aspect** from a Digital Terrain Model (DTM).
4. **Interpolation functions:** Predict/estimate unknown values using known values at neighboring locations (e.g., estimating rainfall where no weather stations exist).
5. **Contour generation functions:** Connect points with the same attribute value:
   * Elevation → **Contours**
   * Depth → **Bathymetric contours**
   * Barometric pressure → **Isobars**
   * Temperature → **Isothermal lines**

#### 7. Connectivity Operations (`GIS-4 p. 16–18`) — 4 Functions
Traverse an area and accumulate values:
1. **Contiguity measures:** Evaluate spatial units connected with **unbroken adjacency** (e.g., finding a contiguous forest of a given area and shape).
2. **Proximity functions:** Best-known example is **buffer zone generation (buffering)**.
3. **Visibility functions:** Compute points visible from a given location (**viewshed modeling / viewshed mapping**) from a DTM.
4. **Network Analysis:** Analyzes movement and connectivity through roads, railways, or pipelines:
   * Finds **shortest / least-cost path** (travel time, accessibility, **impedance**).
   * Optimizes **resource allocation** by creating **areas of influence / service zones** based on impedance.
   * *Example:* Shortest route for an ambulance (follows connected roads & travel restrictions, unlike straight-line distance — `GIS-4 p. 18, 22`).

#### 8. Digital Terrain Analysis (`GIS-4 p. 18–19`)
* Uses an **x, y, z** 3D data model: **DTM / DEM** (Digital Terrain / Elevation Model), where **x, y** = horizontal plane and **z** = spot heights; also **TIN** (Triangulated Irregular Network).
* Analyzes elevation, aspect, and slope (e.g., identifying steep slopes and landslide-vulnerable areas).
* **Point-of-view analysis:** Visualizing terrain in 3D from any angle of view.

---

### 2.6 Comparison Table: 10 Important Spatial Analysis Operations (`GIS-4 p. 19–20`)
| Operation | Purpose | Official Example (`GIS-4 p. 19–20`) |
|---|---|---|
| **Query** | Select features using conditions | Schools with more than 500 students |
| **Buffer** | Create distance zones | Buildings near rivers (e.g., 500 m buffer) |
| **Clip** | Extract data within a boundary | Roads inside a city |
| **Intersect** | Find overlapping areas | Farms in flood-risk zones |
| **Union** | Combine polygon layers | Integrating two land-use maps |
| **Spatial Join** | Transfer attributes based on location | Assigning each house to a district |
| **Density Analysis** | Calculate concentration | Population density |
| **Interpolation** | Estimate unknown values | Temperature mapping / rainfall estimation |
| **Network Analysis** | Analyze routes and connectivity | Emergency vehicle routing |
| **Suitability Analysis** | Rank locations by criteria | Selecting a new hospital site |

#### Key Worked Examples (`GIS-4 p. 20–22`)
* **Buffer Analysis (River Hazard):** Load river centerline + buildings → Create 500 m buffer → Select buildings intersecting buffer → Count & map (e.g., 125 buildings).
* **Hospital Site Selection (Suitability):** Combines 4 layers: **Population density, Road network, Existing hospitals, Flood-risk areas** → produces suitability map (actual siting also needs land availability, cost, and planning constraints).
* **Overlay Analysis (Agriculture):** Input: **Soil type, slope, land use, water availability** → Intersect or weighted suitability model → classifies land into highly suitable, moderately suitable, and unsuitable.
* **Network Analysis (Ambulance/Hospital Route):** Input: **Road network + hospital locations** → finds shortest route along connected roads (accounts for connectivity & travel restrictions, unlike straight-line distance).

---

## Part 3: Chapter 5 — Data Visualisation & Map Production (`GIS-5.pdf` & `GIS-Book pp. 54–60`) — *Post-Midterm*

### 3.1 Data Visualization Concepts & Objectives (`GIS-5 p. 1–4`)
* **Definition:** Techniques used to communicate spatial and attribute data graphically by encoding it as visual objects (points, lines, bars) so geographic information is easier to understand and interpret. It is **both an art and a science**, and requires balancing **aesthetic form and functionality**. (`GIS-5 p. 1, 3–4`)
* **Tables vs. Charts (`GIS-5 p. 4`):**
  * **Tables:** Used to **look up a specific measure** of a variable.
  * **Charts:** Used to show **patterns or relationships** for one or more variables.
* **Big Data:** Data generated by internet activity and environmental sensors (satellites, traffic cameras); creates ethical and analytical challenges for visualization. (`GIS-5 p. 4`)

#### 7 Objectives of Data Visualization (`GIS-5 p. 2`)
1. Presenting geographic information clearly.
2. Identifying spatial patterns and relationships.
3. Comparing geographic phenomena between different locations.
4. Showing changes and trends over time.
5. Communicating spatial analysis results.
6. Supporting planning and decision-making.
7. Simplifying complex geographic information.

---

### 3.2 Six Types of Data Visualization in GIS (`GIS-5 p. 4–8`)
| # | Visualization Type | How It Works | Best For / Official Examples (`GIS-5 p. 4–8`) |
|---|---|---|---|
| 1 | **Thematic Maps** | Displays spatial distribution of a particular geographic phenomenon | Population, rainfall, agricultural land, soil types, unemployment rates |
| 2 | **Choropleth Maps** | Uses different **colours or shades** to represent numerical values within geographic areas (e.g., dark/medium/light red) | **Population density, percentages, and rates** |
| 3 | **Graduated Symbol Maps** | Uses **symbols of different sizes** to represent numerical values | Small / medium / large circles for city sizes |
| 4 | **Dot Density Maps** | Uses **dots** to represent distribution (e.g., 1 dot = 1,000 people) | Population distribution, livestock distribution, agricultural production |
| 5 | **3D Visualization** | Represents features using **height, depth, and perspective** | Mountains & terrain, buildings, urban development, DEM |
| 6 | **Charts & Graphs** | Represents attribute data non-spatially | **Bar** (compare cities), **Pie** (land-use %), **Line** (changes over time), **Histogram** (distribution of numerical data) |

---

### 3.3 Map Production Stages (`GIS-5 p. 8–15`)
* **Definition:** The process of designing, creating, and presenting maps (hardcopy or digital: display, PDF, images, web maps) by arranging map elements so the average person can understand the spatial information clearly without many words. Represents the **last function of GIS: output**. (`GIS-5 p. 8, 11`)

#### 5 Main Stages of Map Production (`GIS-5 p. 9–15`)
1. **Data Collection (6 Sources):** Satellite images, GPS data, aerial photographs, existing maps, field surveys, spatial databases. (`GIS-5 p. 9`)
2. **Data Preparation (5 Tasks):** Correcting geometry errors, checking coordinate reference systems (CRS), removing unnecessary data, organizing spatial layers, updating attribute information. (`GIS-5 p. 10`)
3. **Layer Selection (6 Common Layers):** Roads (transportation), Buildings (urban structures), Rivers (water features), Land use (residential/agricultural), Boundaries (administrative limits), Elevation (terrain). (`GIS-5 p. 10`)
4. **Symbolization (3 Basic Feature Types):**
   * **Points:** Schools, hospitals, airports.
   * **Lines:** Roads, rivers, railways.
   * **Polygons:** Lakes, cities, land-use areas. (`GIS-5 p. 11`)
5. **Map Layout, Design & Exporting (4 Export Formats):**
   * **PDF:** Printing and reports.
   * **PNG:** Presentations and documents.
   * **JPEG:** General image use.
   * **Web maps:** Interactive online applications. (`GIS-5 p. 12, 15`)

---

### 3.4 Common Map Elements & Map Scale (`GIS-5 p. 12–15`, `GIS-Book p. 59–60`)
#### 7 Core Elements of a Professional Map (`GIS-5 p. 12–15`)
1. **Map Body:** The **most important part** of the map—contains the actual map information. *(Also paired with Inset Map in `GIS-5 p. 12` to show the study area within a larger region.)*
2. **Map Title:** Usually the **first thing** a reader looks at; should be short and describe the subject (like a newspaper headline).
3. **Map Legend:** Key explaining all map symbols and colors.
4. **Scale Bar (Scale):** Shows the relationship between map distance and actual ground distance (in meters, feet, or degrees).
5. **North Arrow (Compass Rose):** Displays main directions (N, S, E, W) and indicates North.
6. **Map Border (Map Frame):** Line defining the exact edges of the mapped area (often carries graticule coordinate labels along it).
7. **Source Information (Acknowledgement):** Identifies data sources, data quality, how, by whom, and when the map was created.

*Optional Elements (`GIS-5 p. 12`, `GIS-Book p. 56, 59–60`):* Graticule / Grid, projection name (CRS), datum, coordinate system, dates, producer/custodian.

#### Three Ways to Express Map Scale (`GIS-5 p. 14–15`)
| Form | Description | Official Example (`GIS-5 p. 14–15`) |
|---|---|---|
| **1. Words** | Written statement of map-to-ground distance | "One millimeter on map represents a thousand meters on the ground." |
| **2. Representative Fraction (RF)** | Ratio of map distance to ground distance; bottom/right number = **scale denominator** | `1:25,000` or `1/25,000` (`25,000` = scale denominator) |
| **3. Bar Scale (Graphic Scale)** | Visual graphic bar showing measured ground distances | Graphic scale bar (`Figure 5.2`) |

#### Graticule vs. Grids (`GIS-Book p. 59–60` — Extra Detail in Book Ch. 5!)
| Feature | Graticule | Grid |
|---|---|---|
| **Line Shape** | Network of **curved lines** | Network of **parallel and orthogonal straight lines** |
| **Represents** | Earth's **parallels of latitude** and **meridians of longitude** | **Eastings and Northings** |
| **CRS Used** | **Geographic** Coordinate System | **Projected** (cylindrical) Coordinate System |

---

### 3.5 Eight Principles of Good Map Design (`GIS-5 p. 15–16`)
1. **Clarity:** Information is easy to understand.
2. **Simplicity:** Avoid unnecessary information.
3. **Balance:** Distribute map elements appropriately.
4. **Colour Selection:** Use suitable and distinguishable colours.
5. **Accuracy:** Geographic information is correct.
6. **Consistency:** Use consistent symbols and styles.
7. **Readability:** Text and symbols are clearly visible.
8. **Visual Hierarchy:** Important information stands out.

**[Memory Aid] — "C-S-B-C-A-C-R-V" (3 C's: Clarity, Colour, Consistency + S-B-A-R-V):**  
Clarity, Colour, Consistency · Simplicity, Balance, Accuracy, Readability, Visual hierarchy.

---

### 3.6 Five Classification Methods in GIS Mapping (`GIS-5 p. 16–17`)
*Classification = dividing numerical data into groups/classes for map visualization.*

| Method | How Classes Are Formed | Key Strength / Official Example (`GIS-5 p. 16–17`) |
|---|---|---|
| **1. Equal Interval** | Divides value range into classes of **equal numerical width** | Population density 0–1,000 → 5 classes of width 200 (0–200, 200–400, ..., 800–1,000) |
| **2. Quantile** | Each class has **approximately the same number of geographic features** | 100 districts in 5 classes → ~20 districts per class |
| **3. Natural Breaks (Jenks)** | Divides data according to **natural groupings** in the dataset | **Minimizes** differences within classes; **maximizes** differences between classes |
| **4. Standard Deviation** | Classifies values by their **distance from the mean** | Identifies areas with **unusually high or low values** |
| **5. Manual Classification** | Map designer sets class boundaries manually | Based on specific requirements, standards, or meaningful thresholds |

---

## Part 4: Extra Chapters in `GIS-Book.pdf` Beyond `GIS-1`–`GIS-5` (*Potential Post-Midterm Material*)

### Full Table of Contents of `GIS-Book.pdf` (pp. 1–85)
| Chapter | Title | PDF Pages | Covered in Separate Lecture PDF? |
|---|---|---|---|
| **1.0** | Introduction to GIS | pp. 2–15 | Yes (`GIS-1`) — check exact definitions & 4 advantages above |
| **2.0** | GIS Data Types and Models | pp. 17–32 | Yes (`GIS-2`) |
| **3.0** | GIS Data Capture and Editing | pp. 33–43 | Yes (`GIS-3`) |
| **4.0** | GIS Spatial Data Analysis | pp. 44–53 | Yes (`GIS-4`, expanded to 22 pp.) |
| **5.0** | Data Visualisation and Map Production | pp. 54–60 | Yes (`GIS-5`, expanded to 17 pp.; Book adds **Graticule vs. Grids** on pp. 59–60) |
| **6.0** | **Spatial Referencing** | **pp. 61–75** | **NO — Book Only!** |
| **7.0** | **GIS Software** | **pp. 76–85** | **NO — Book Only!** |

---

### 4.1 Book Chapter 6 — Spatial Referencing (`GIS-Book pp. 61–75`)
* **Overview (`p. 61`):** Covers Map Projection Systems, Coordinate Reference Systems (CRS), Coordinate/Datum Transformations, and Satellite-Based Positioning (GNSS/GPS).
* **Reference Surface for Mapping (`p. 61`):**
  * **Plane** for small areas (**≤ 1 km**).
  * **Curved** for large areas (**> 1 km** in length or breadth, where Earth's curvature causes errors).
* **Globes vs. Map Projections (`p. 63`):** Globes are only practical at extremely small scales (e.g., **1:100 million**), whereas typical GIS datasets have scales of **1:250,000 or greater**.
* **Three Families of Map Projections (`p. 64`):**
  1. **Cylindrical projections**
  2. **Conical projections**
  3. **Planar projections**
* **Accuracy & Distortions (`p. 65`):** No projection is perfectly accurate; every projection distorts **angular conformity (shape), distance, and/or area** (or is a compromise).

#### Geographic CRS vs. Projected CRS (`GIS-Book pp. 66–70`)
| Feature | Geographic CRS (`pp. 66–68`) | Projected (Cartesian/Rectangular) CRS (`pp. 68–70`) |
|---|---|---|
| **Units / Axes** | Degrees of **latitude & longitude** (+ optional height); 1° = 60' = 3600" (1" at equator = **30.87624 m**) | Flat **XY-plane** (or **XYZ** in 3D) at right angles; distance units (e.g., meters) |
| **Most Popular Example** | **WGS 84** | **UTM** (Universal Transverse Mercator) |
| **Latitude vs. Longitude** | **Latitude:** parallel to equator (0° to ±90°; uniform **60 nautical miles/degree**). **Longitude:** perpendicular to equator, converge at poles (Prime Meridian at Greenwich; 0° to ±180°; spacing shrinks toward poles). | Northern Hemisphere: Y increases North, X increases East. Southern Hemisphere: Y increases South, X increases West. |

* **Universal Transverse Mercator (UTM) (`pp. 70–72`):**
  * Global projection dividing the world into **60 equal zones**, each **6° wide** in longitude (Zone 1 at 180°W progressing East to Zone 60 at 180°E).
  * **3 Important Parameters:**
    1. **Central Meridian:** Longitude passing centrally through the area of interest.
    2. **False Easting:** **+500,000 m** (keeps all X coordinates positive west of the central meridian).
    3. **False Northing:** **+10,000,000 m** for Southern Hemisphere (keeps all Y coordinates positive).
* **On-The-Fly Projection (`p. 72`):** Automatically displays layers with different CRSs (e.g., UTM 35S + WGS 84) in one chosen projection so they overlay properly in the GIS map window.
* **Datum Transformations (`pp. 72–73`):** A **datum** is a mathematical model representing the Earth (examples: **WGS 1984**, Arc Datum 1960, Clarke 1880, AFREF 2015). GIS converts coordinates between datums automatically.
* **Satellite-Based Positioning — GNSS & GPS (`pp. 73–75`):**
  * **GNSS** systems: **GPS** (USA), **GLONASS** (Russia), **Galileo** (EU).
  * **GPS:** **21–24 satellites** in orbit; requires signals from **at least 4 satellites** to compute position by **trilateration**.
  * **3 Steps GPS Uses to Compute Position (`pp. 74–75`):** (1) Compute exact satellite positions in space, (2) Measure radio signal travel time, (3) Account for atmospheric delays.

---

### 4.2 Book Chapter 7 — GIS Software (`GIS-Book pp. 76–85`)
* **Main Commercial & Open-Source Players (`pp. 76–77`):**
  * **ESRI, Inc.** (market leader, ~1/3 of market; originated commercial GIS with **ArcInfo** in **1981**).
  * **MapInfo** (strong in business, site selection, marketing, telecom).
  * **Intergraph** (MGE from CAD; **GeoMedia** was the first true MS Windows-based GIS).
  * **Bentley Systems** (MicroStation GeoGraphics; "geoengineering").
  * **Autodesk** (dominant CAD; AutoCAD Map in 1996).
  * **QGIS** (Quantum GIS — free, open-source).

#### ArcGIS Architecture (`GIS-Book pp. 77–81`)
| Category | Components & Roles |
|---|---|
| **3 Tiered Products** *(increasing functionality)* | 1. **ArcView** (viewing, map production, spatial analysis, basic editing) → 2. **ArcEditor** (ArcView + specialized editing) → 3. **ArcInfo** (ArcView & ArcEditor + special analyses & conversions) |
| **3 Application Modules** | 1. **ArcMap** (primary display, map production, editing, querying, analysis, charting/reporting; has **Data View** & **Layout View**) · 2. **ArcCatalog** (browse/manage data, metadata) · 3. **ArcToolbox** (geoprocessing: data management, analysis, conversion) |
| **Extensions & Services** | **Extensions:** Spatial Analyst, 3D Analyst, Geostatistics, Business Analyst · **ArcObjects:** VBA customization · **Services:** ArcIMS (internet mapping), ArcSDE (database management) · **Others:** ArcScene (3D), ArcGlobe (global) |

#### QGIS Overview & 5 Reasons "Why QGIS" (`GIS-Book pp. 84–85`)
* **QGIS (Quantum GIS):** Free and open-source desktop GIS; all functionality is integrated (*"all ensuite"*, unlike ArcGIS's separate products/modules).
* **5 Reasons Why QGIS (`p. 85`):**
  1. **It's free** (zero initial or recurring cost).
  2. **It's free, as in liberty** (open-source—users can add or sponsor new features).
  3. **It's constantly developing** (never stagnates; community adds features rapidly).
  4. **Extensive help and documentation** (docs, user community, developers).
  5. **Cross-platform** (runs on **Windows, MacOS, and Linux**).

---

## Part 5: 12 Source-Verified Exam MCQs

1. **According to `GIS-Book`, GIS data description answers the question "where?", whereas GIS data analysis answers:**
   - A) "who owns it?"
   - B) "why is it there?"
   - C) "what format is it in?"
   - D) "how much does it cost?"
   - **Answer: B** (`GIS-4 p. 2`; `GIS-Book p. 44`)

2. **Which of the following is NOT one of the 4 advantages of GIS listed in `GIS-Book` Section 1.7?**
   - A) Cost Savings from Greater Efficiency
   - B) Better Decision Making
   - C) Improved Communication
   - D) Automatic Hardware Replacement
   - **Answer: D** — The 4th advantage is **Managing Geographically**. (`GIS-Book p. 13`)

3. **In the Analysis sub-component of GIS software, Explorative Spatial Data Analysis (ESDA) is associated with which statistical tools?**
   - A) SQL and AML
   - B) Moran's I and G statistics
   - C) ArcSDE and ArcIMS
   - D) Jenks and Quantile
   - **Answer: B** (`GIS-4 p. 8`; `GIS-Book p. 45`)

4. **Which GIS spatial analysis operation extracts data within a specified boundary (e.g., roads inside a city)?**
   - A) Buffer
   - B) Clip
   - C) Union
   - D) Interpolation
   - **Answer: B** (`GIS-4 p. 19`)

5. **In Neighborhood Operations, contour lines connecting points of equal barometric pressure are called:**
   - A) Bathymetric contours
   - B) Isothermal lines
   - C) Isobars
   - D) Viewsheds
   - **Answer: C** (`GIS-4 p. 16`; `GIS-Book p. 51`)

6. **Which of the following is a Connectivity Operation that computes points visible from a given location using a DTM?**
   - A) Contiguity measure
   - B) Visibility function (viewshed modeling)
   - C) Districting
   - D) Spatial join
   - **Answer: B** (`GIS-4 p. 17`; `GIS-Book p. 52`)

7. **Which map visualization type uses different colours or shades to represent numerical values within geographic areas (especially population density, percentages, and rates)?**
   - A) Dot density map
   - B) Graduated symbol map
   - C) Choropleth map
   - D) 3D visualization
   - **Answer: C** (`GIS-5 p. 5`)

8. **Which map element is described as the most important part of a map because it contains the actual map information?**
   - A) Map title
   - B) Map legend
   - C) Map body
   - D) Scale bar
   - **Answer: C** (`GIS-5 p. 12`; `GIS-Book p. 56`)

9. **In the Representative Fraction (RF) scale `1:25,000`, the number `25,000` is called the:**
   - A) Graticule factor
   - B) Scale denominator
   - C) False easting
   - D) Resolution index
   - **Answer: B** (`GIS-5 p. 14`; `GIS-Book p. 59`)

10. **Which GIS classification method divides data according to natural groupings by minimizing differences within classes and maximizing differences between classes?**
    - A) Equal Interval
    - B) Quantile
    - C) Natural Breaks (Jenks)
    - D) Standard Deviation
    - **Answer: C** (`GIS-5 p. 17`)

11. **In the Universal Transverse Mercator (UTM) system, the world is divided into how many equal zones, and what is the width of each zone?**
    - A) 36 zones of 10° each
    - B) 60 zones of 6° each
    - C) 90 zones of 4° each
    - D) 180 zones of 2° each
    - **Answer: B** (`GIS-Book p. 70–71`)

12. **To compute its position by trilateration, a GPS receiver must receive signals from at least how many satellites?**
    - A) 2 satellites
    - B) 3 satellites
    - C) 4 satellites
    - D) 6 satellites
    - **Answer: C** (`GIS-Book p. 74`)
