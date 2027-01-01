# IS427 — Geographic Information Systems (GIS): Exam-Focused Study Guide (Chapters 1–3 & Generalization)

> **Source Scope:** Official course slides only — `GIS-1.pdf` (Ch. 1), `GIS-2.pdf` (Ch. 2), `GIS-3.pdf` (Ch. 3), and `Generalization in GIS.pdf`. Every definition, list, and comparison cites exact file and page numbers. Memory aids are explicitly labeled **[Memory Aid]** and are not part of the source text.

---

## Chapter 1: Introduction to GIS (`GIS-1`)

### 1.1 Preamble & Core Concepts (`GIS-1 p. 1–2`)
- **Preamble Definition (`GIS-1 p. 1`):**
  > "A geographic information system (GIS) is a computer-based system designed to capture, store, manipulate, analyze, manage, and present all types of spatial or geographical data."
- **Tool-Set View (`GIS-1 p. 1`):** An open-ended set of tools (or technology) for processing spatial data into information; includes **data input, data storage, data manipulation, and a reporting system**.
- **Academic Discipline (`GIS-1 p. 1`):** Sometimes refers to *geographical information science* or *geospatial information studies*, a large domain within **Geoinformatics**.
- **Information Systems Transformation (`GIS-1 p. 1`):** Transform data into information via **structuring, formatting, conversion, and modeling**.
- **Spatial Component (`GIS-1 p. 1–2`):** Location-based data with coordinates (`E, N, H` or Latitude and Longitude) on, below, or above Earth's surface — **"The data with the 'where'"** (`GIS-1 p. 2`).
- **Alternative Names for GIS (`GIS-1 p. 2`):** Geospatial Information Systems, Computer Aided Mapping, Automated Cartography, Land Information Systems, Environmental Information Systems.

### 1.2 Official Definitions of GIS (`GIS-1 p. 2–3`)

| Author / Source | Exact Official Definition | Citation |
|---|---|---|
| **Rhind (1989)** | "…a system of hardware, software, and procedures designed to support the capture, management, manipulation, analysis, modeling, and display of spatially referenced data for solving complex planning & management problems" | `GIS-1 p. 2` |
| **USGS (1997)** | "…a computer system capable of assembling, storing, manipulating, and displaying geographically referenced information…" | `GIS-1 p. 2` |
| **Lo & Yeung (2002)** | "…a set of computer-based systems for managing geographic data and using those data to solve spatial problems" | `GIS-1 p. 2` |
| **Phillips (2002)** | "a computer system that allows the analysis and display of data with a spatial component" | `GIS-1 p. 2` |
| **In General (Official Summary)** | "computer-based system that support capture, management, manipulation, analysis, modeling, and display of spatially referenced data that provides planning, management, development and humanitarian solutions" | `GIS-1 p. 2–3` |

> **[Memory Aid — Definitions]:**
> - **Phillips (2002)** is the shortest: **A**nalysis + **D**isplay of data with a **spatial component**.
> - **In General** = **C-M-M-A-M-D** (*Capture, Management, Manipulation, Analysis, Modeling, Display*) + **P-M-D-H** solutions (*Planning, Management, Development, Humanitarian*).

### 1.3 History of GIS — Key Milestones (`GIS-1 p. 3–6`)

| Year / Era | Milestone & Key Details | Citation |
|---|---|---|
| **1832** | **Charles Picquet** (French geographer) represented the 48 districts of Paris by halftone color gradient showing cholera deaths per 1,000 inhabitants — one of the first applications of spatial analysis in epidemiology. | `GIS-1 p. 4` |
| **1854** | **John Snow** depicted the London (Soho) cholera outbreak using points for individual cases (E. W. Gilbert's 1958 version of Snow's 1855 map shown on `p. 3`); unique for using cartographic methods not only to depict but also to **analyze clusters** of geographically dependent phenomena. | `GIS-1 p. 3–4` |
| **Early 20th Century** | **Photozincography** split maps into layers (e.g., vegetation, water, contours) on glass plates, later plastic film, combined via a process camera. **Not a GIS itself** because the maps were just images with **no linked database**. | `GIS-1 p. 4` |
| **1960** | **CGIS (Canada Geographic Information System)** — world's first true operational GIS, developed in Ottawa, Ontario by **Dr. Roger Tomlinson** (federal Dept. of Forestry and Rural Development) for the Canada Land Inventory (scale `1:50,000`). Mainframe-based; never commercial; provided **overlay, measurement, digitizing/scanning**, continental coordinate system, arcs with true embedded topology, and separate files for attribute & locational info. | `GIS-1 p. 5` |
| **1964** | **Howard T. Fisher** founded **LCGSA** (Laboratory for Computer Graphics and Spatial Analysis, Harvard Graduate School of Design, 1965–1991); distributed **SYMAP, GRID, and ODYSSEY**. | `GIS-1 p. 5–6` |
| **1968** | First known use of the term **"geographic information system"** by **Roger Tomlinson** in *"A Geographic Information System for Regional Planning"*. Tomlinson is known as the **"father of GIS"**. | `GIS-1 p. 3, 5` |
| **Late 1970s–Early 1980s** | Public domain systems: **MOSS** and **GRASS GIS**. Commercial vendors emerged: **M&S Computing (later Intergraph)**, **Bentley Systems**, **ESRI**, **CARIS**, **MapInfo Corporation**, **ERDAS**. | `GIS-1 p. 6` |
| **1986 / 1990** | **MIDAS** (Mapping Display and Analysis System, 1986) — first desktop GIS for DOS; renamed **MapInfo for Windows** in 1990, moving GIS into the business environment. | `GIS-1 p. 6` |
| **Late 20th Century–Present** | Consolidation/standardization, Internet GIS viewing, data format/transfer standards, and free open-source GIS packages across OSs. | `GIS-1 p. 6` |

### 1.4 The 5 Components of GIS (`GIS-1 p. 7–8`)
1. **Hardware** — Computer system on which GIS operates (centralized servers to stand-alone/networked desktops).
2. **Software** — Provides functions and tools to store, analyze, and display geographic information.
3. **Data** — *Perhaps the most important component*; geographic data + related tabular data (often in a corporate DBMS) integrated together.
4. **People** — Manage the system and apply it to real-world problems (distinguishing **GIS specialists** vs. **end users** is critical).
5. **Methods (Procedures)** — Well-designed implementation plan and business rules (models & operating practices unique to each organization).

> **[Memory Aid — 5 Components]:** **H-S-D-P-M** → *"Happy Spatial Data Powers Maps"* (Hardware, Software, Data, People, Methods).

### 1.5 The 4 Main Functional Subsystems of GIS (`GIS-1 p. 9–10`)
1. **Data Input Subsystem** — Captures, collects, and transforms spatial and thematic data into digital form (from hard-copy maps, aerial photos, remotely sensed images, reports, survey documents).
2. **Data Storage and Retrieval Subsystem** — Organizes spatial and attribute data for quick retrieval and rapid/accurate updates (typically DBMS for attribute data; proprietary file format for spatial data).
3. **Data Manipulation and Analysis Subsystem** — Defines and executes spatial and attribute procedures to generate derived information. **Thought of as the "heart of a GIS"** and distinguishes GIS from other database systems and CAD (`GIS-1 p. 10`).
4. **Data Output and Display Subsystem** — Generates graphic displays (normally maps) and tabular reports representing derived information products.

- **Critical Function of GIS (`GIS-1 p. 10`):** By design, the **analysis of spatial data**.
- **Basic GIS Functions (`GIS-1 p. 10`):** Data capture, storage, query, analysis, display, and output/presentation or visualization.

> **[Memory Aid — 4 Subsystems]:** **I-S-M-O** (*Input → Storage/Retrieval → Manipulation/Analysis [Heart] → Output/Display*).

### 1.6 GIS Data Organization — Thematic Layers (`GIS-1 p. 10–11`)
- Stores information about the world as a **collection of thematic layers linked together by geography**.
- Each layer represents a specific feature class (e.g., roads/streets, parcels of land, district boundary, land use).

### 1.7 The 4 Advantages of GIS (`GIS-1 p. 12`)
1. **Cost Savings from Greater Efficiency** — Typical savings of **10 to 30%** in operational expenses (less fuel & staff time, better customer service, efficient scheduling). *Example:* City of Woodland fleet scheduling.
2. **Better Decision Making** — Go-to technology for location decisions (real estate site selection, route/corridor selection, evacuation planning, conservation, natural resource extraction). *Example:* Taiwan typhoon disaster decision support system.
3. **Improved Communication** — Maps and visualizations act as a language improving collaboration across teams, departments, disciplines, organizations, and the public. *Example:* Michels Corporation.
4. **Managing Geographically** — Understanding what is happening and what will happen in geographic space to prescribe action. *Example:* Kuwait University multibillion-dollar expansion.

> **[Memory Aid — 4 Advantages]:** **C-B-I-M** → *"Cost, Better decisions, Improved communication, Managing geographically"*.

### 1.8 Major Application Areas (`GIS-1 p. 13–14`)
1. **Natural Resources Management** *(one of the first major areas)*: wildlife habitat, wild and scenic rivers, recreation resources, floodplains, wetlands, agricultural lands, aquifers, forests.
2. **Facilities Management** *(one of the largest areas)*: locating underground pipes and cables, balancing loads in electrical networks, planning facility maintenance, tracking energy use.
3. **Land Management** *(local, state, federal governments)*: zoning and subdivision planning, land acquisition, environmental impact policy, water quality management, maintenance of ownership.
4. **Street-Network Applications** *(more recent/innovative)*: address matching, location analysis or site selection, development of evacuation plans.

### 1.9 GIS Users (`GIS-1 p. 14`)
1. **Specialists:** Programmers, designers, developers.
2. **General Users:** Planners, medics, scientists, administrators, teachers.
3. **Viewers:** Everyone ("clients").

---

## Chapter 2: GIS Data Types and Models (`GIS-2`)

### 2.0 Field-Based vs. Object-Based Spatial Data Models (`GIS-2 p. 1–2`)
- **Geographic Phenomenon = Field, Object, Boundary** (where *boundary* defines the extent of interest) (`GIS-2 p. 1`).

| Criterion | Field-Based Model | Object-Based Model | Citation |
|---|---|---|---|
| **View of Space** | Continuous phenomena where a value can be determined at every point in space | Well-distinguishable, discrete, bounded objects; space between objects may be empty | `GIS-2 p. 1` |
| **Examples** | Temperature, barometric pressure, elevation | Parcels, buildings, trees | `GIS-2 p. 1` |
| **Representation / Primitives** | Space divided into regular or irregular tessellations (squares, triangles, cubes) → 2D/3D raster or grid | Point, line, area/polygon, and volume items | `GIS-2 p. 2` |
| **Common Name** | **Raster-based approach** | **Vector-based approach** | `GIS-2 p. 2` |

### 2.1 GIS Data Types & Triplex Characteristics (`GIS-2 p. 2–3`)
- **Three "Triplex" Characteristics of GIS Data (`GIS-2 p. 3`):**
  1. **Description** (attribute)
  2. **Reference** (spatial reference/data)
  3. **Time** (since reference and description may change over time)

| Data Type | Definition | Examples | Citation |
|---|---|---|---|
| **Spatial Data** | Describes the **absolute and relative location** and geometry of geographic features | Coordinate location of a forestry stand (points, lines, polygons, volumes) | `GIS-2 p. 2–3` |
| **Attribute Data (Tabular Data)** | Describes **characteristics** (quantitative and/or qualitative) of spatial features; non-graphic information associated with a point, line, or area | Cover group, dominant species, crown closure, height of a forestry stand | `GIS-2 p. 3, 10` |
| **Spatial Relationships (Topology)** | Rules or behavior defining how features relate to one another | Coincidence, adjacency, connectivity (e.g., parcel boundary follows a river) | `GIS-2 p. 2–3` |

### 2.2 Three Spatial Data Models / Formats (`GIS-2 p. 4–5`)
1. **Vector Model (Format):** Uses discrete points, lines, and/or areas corresponding to discrete objects with name or code number of attributes (`GIS-2 p. 4`).
   - *Points:* `X & Y` locations; *Line:* connected `X & Y` locations without closing; *Polygon:* connected `X & Y` locations making a closed figure (`GIS-2 p. 5`).
2. **Raster Model (Format):** Uses regularly spaced grid cells (identified by row and column) in a specific sequence; each cell is a **pixel** containing a single attribute value (`GIS-2 p. 5–6`).
   - A raster is a **tessellation** of a surface (covering a surface through repeated use of a single shape) (`GIS-2 p. 6`).
   - Unique reference coordinate at a corner or middle of the cell; resolution depends on pixel/grid size (sub-meter to many km) (`GIS-2 p. 6`).
   - Requires **less processing** than vector data, but consumes **more computer storage space** (`GIS-2 p. 6`).
   - Examples: satellite remote sensor data, DTM, DEM, continuous field data (`GIS-2 p. 7`).
3. **Image Data:** Similar techniques to raster data, but **lacks the internal formats required for analysis and modeling**; reflects pictures/photographs of the landscape (`GIS-2 p. 5`).

### 2.3 Comparison: Raster Data vs. Vector Data (`GIS-2 p. 8–9`)

| Criterion | Raster Data | Vector Data |
|---|---|---|
| **Representation** | Continuous surfaces divided into cells (pixels) | Discrete features represented by points, lines, and polygons |
| **Examples** | Satellite imagery, elevation models, temperature maps | Roads, parcels, pipelines, administrative boundaries |
| **Geometry** | Grid of cells, each with a value | Exact coordinates forming shapes with attributes |
| **Resolution** | Defined by cell size; accuracy limited by pixel resolution | Defined by vertex precision; can achieve arbitrary accuracy |
| **File Size** | Large (stores values for every cell, even empty areas) | Smaller (stores only coordinates and attributes) |
| **Best Use Cases** | Continuous phenomena (climate, terrain, population density) | Discrete features (infrastructure, property boundaries, networks) |
| **Analysis Strengths** | Map algebra, raster overlays, local neighborhood analysis | Network analysis, spatial joins, buffering, topology queries |
| **Formats** | GeoTIFF, NetCDF, COG | Shapefile, GeoJSON, GeoPackage |
| **Limitations** | Editing individual features is difficult; precision limited by cell size | Poor at modeling continuous phenomena; may need conversion to raster for environmental analysis |
| **Data Structure** | Simple data structure | More compact data structure than raster |
| **Operations** | Overlay operations easily and efficiently implemented | Efficiently encodes topology → efficient topological operations (e.g., network analysis) |
| **Map / Graphics** | Required for efficient manipulation & enhancement of digital images | Better suited to graphics closely approximating hand-drawn maps |

### 2.4 Attribute Data Models & The Relational Model (`GIS-2 p. 10–12, 15–16`)
- **5 Common Attribute Data Models (`GIS-2 p. 10`):** Tabular, Hierarchical, Network, **Relational**, Object-Oriented. *(Only **relational** models are commonly used in GIS currently.)*
- **Relational Model Structure (`GIS-2 p. 10–11, 15`):**
  - Organizes data into **tables (relations)** made of **rows (tuples / records)** and **columns (attributes)**; each attribute comes from a single **domain** (text/string, integer, real, date, etc.).
  - The set of tuples in a relation at a given point is called a **relation instance** (written *"relation stance"* in `GIS-2 p. 15`).
  - **Primary Key:** Unique identifier (e.g., forestry stand ID) that **links spatial data and attribute data** (stored separately in GIS) and enables **ad hoc relational joins** across tables (`GIS-2 p. 10–11, 16`).
- **4 Reasons Relational DBMS Is Attractive (`GIS-2 p. 11–12`):**
  1. **Simplicity** in organization and data modeling.
  2. **Flexibility** — ad hoc manipulation by joining tables.
  3. **Efficiency of storage** — minimizes redundant data via proper table design.
  4. **Non-procedural nature** — queries do not need to account for internal data organization.

> **[Memory Aid — Relational DBMS Advantages]:** **S-F-E-N** → *"Simple, Flexible, Efficient, Non-procedural"*.

- **3 Steps When Creating a Relation (`GIS-2 p. 15`):**
  1. Provide name of relation.
  2. Indicate names of attributes.
  3. Set domain for each attribute (and indicate primary key).

### 2.5 Topology (Spatial Relationships) (`GIS-2 p. 12–13`)
- **Definition (`GIS-2 p. 12–13`):** Mathematical approach that structures data based on **feature adjacency** and **feature connectivity**; *"the way in which geographical elements are linked together"*.
- **Why Critical (`GIS-2 p. 13`):** **Distinguishes a GIS from a graphics or automated cartography system**; without it, most vector manipulation and analysis functions would not be practical or feasible.
- **Arc/Node Data Model (`GIS-2 p. 12`):**
  - **Arc:** Series of points joined by straight line segments, starting and ending at a node (represents linear features).
  - **Node:** Intersection point where two or more arcs meet, or the end of a **dangling arc** (e.g., dead-end street).
  - **Isolated Node:** Not connected to arcs → represents **point features**.
  - **Polygon:** Comprised of a **closed chain of arcs**.

### 2.6 Labels (`GIS-2 p. 13`)
- Affixed to points, lines, or polygons to describe mapped features.
- Text or numeric descriptors: **nominal, ordinal, or interval/ratio** data types (dangerous to mix and match).

### 2.7 GIS Database & DBMS (`GIS-2 p. 13–15`)
- **Database:** Large, computerized collection of structured data.
- **DBMS:** Software package allowing users to set up, use, and maintain a database (e.g., GIS inbuilt **MS Access** for small databases; **ArcSDE** for large databases) (`GIS-2 p. 14`).
- **7 Reasons for Using a Database / DBMS (`GIS-2 p. 14–15`):**
  1. Supports storage and maintenance of **very large volume** of datasets.
  2. Guards over **data correctness / validity**.
  3. Supports **concurrent use** by many users.
  4. Provides a **high-level declarative query language**.
  5. Supports use of a **data model** (defines data structures, integrity constraints, manipulation programs).
  6. Includes **data backup and recovery** functions.
  7. Allows **control over data redundancy**.

---

## Chapter 3: GIS Data Capture and Editing (`GIS-3`)

### 3.1 Definition, Cost & Data Sources (`GIS-3 p. 1`)
- **Definition (`GIS-3 p. 1`):** *"The identification, collection, digitization, and correction of errors for the data necessary in the building of a GIS database."*
- **Cost Fact (`GIS-3 p. 1`):** Most expensive and critical phase in GIS setup — **5–10 times** the cost of hardware and software, or **70–80% of the total cost**.
- **Rule of Cost-Effectiveness (`GIS-3 p. 1`):** Collect only data needed (per user needs assessment) and go for the **minimum quality that will get the job done**.
- **8 Main Sources of GIS Data (`GIS-3 p. 1`):**
  1. Analogue maps and plans
  2. Digital RS (Remote Sensing) images
  3. Surveying field notes
  4. Aerial photographs
  5. Tabular data (e.g., census, rainfall, soils)
  6. GPS receivers data
  7. Direct import from other GIS systems
  8. Existing digital data

### 3.2 The 4 Stages of GIS Data Capture (`GIS-3 p. 2–3`)
1. **Data Identification:** User needs assessment → identify required data, appropriate sources, and locations.
2. **Analogue Data Collection:** Collect analogue maps; evaluate quality, completeness, complexity; store under **optimum temperature and humidity** during long projects.
3. **Analogue Data Preparation:** Choose features to digitize, assign feature codes, highlight if needed, reformat manuscript (size reduction, opaquing, cleaning).
4. **Digitization and Editing:** Convert analogue data to digital; display, check, and correct errors; enter attribute data if not entered during digitization.

> **[Memory Aid — 4 Capture Stages]:** **I-C-P-D** → *"Identify → Collect → Prepare → Digitize & Edit"*.

### 3.3 Methods of Digitization (`GIS-3 p. 3–8`)

| Format | Methods | Key Details | Citation |
|---|---|---|---|
| **Vector Format** | 1. **Manual Digitizing** | Uses a digitizing table (two-layer magnetized wire mesh), cursor (≥1 button, usually 4, 16, or 24), menu box, control unit, host computer, and digitizing software. **Map mounting** computes table-to-map transformation via an **affine transformation**. **Drawback:** Slow for dense data (e.g., contours), operator stress/fatigue → no longer in use currently. | `GIS-3 p. 3–4` |
| **Vector Format** | 2. **On-Screen Digitizing** | Displays a scanned map/image on screen; operator picks features using a normal mouse and records locations. | `GIS-3 p. 5` |
| **Raster Format** | 1. **Manual Gridding**<br>2. **Scanning** *(covered in detail)*<br>3. **Video Digitizing** | **Scanning** is automatic: senses binary, grey tone, or color values and outputs pixels in parallel scan lines using reflected light (opaque docs) or transmitted light (transparent docs). Before scanning: ensure resolvable line widths, line separations > pixel size, opaque out unwanted data. | `GIS-3 p. 5–6` |

#### Flatbed vs. Drum Scanners (`GIS-3 p. 6–7`)
| Feature | Flatbed Scanner | Drum Scanner |
|---|---|---|
| **Document Mounting** | Flat surface | Drum surface |
| **Space, Speed, Cost** | Larger footprint, slower, less expensive | **Less space, faster, more expensive** |
| **Large Format** | — | Modern large-format scanners are drum (`GIS-3 p. 7`) |

#### 9 Parameters for Evaluating a Scanner (`GIS-3 p. 7`)
1. **Scanner resolution** (expressed in **dpi**; most scanners: **100–200 dpi**; higher dpi = finer resolution, slower scan, greater data volume)
2. **Maximum document size**
3. **Binary / grey tone / color capability** (best provide all three)
4. **Radiometric range** (number of grey tone levels; standard = **256**)
5. **Geometric accuracy** (how much data is distorted by scanning)
6. **Weight**
7. **Maximum document thickness** (typically **3–5 mm**)
8. **Price**
*(Note: `GIS-3 p. 7` lists resolution trade-off as item `b`, giving items `a`–`i`.)*

#### Scanning: Advantages vs. Disadvantages (`GIS-3 p. 7–8`)
| Advantages (3) | Disadvantages (3) |
|---|---|
| 1. Fast for large or dense data formats | 1. High cost of hardware/software |
| 2. Largely automatic; minimum strain on operator | 2. Very intensive manuscript preparation |
| 3. Output easily integrated with satellite remotely sensed data | 3. Selective digitizing is impossible |

### 3.4 GIS Data Editing Modes (`GIS-3 p. 8–9`)

| Aspect | Batch Mode | Interactive Mode |
|---|---|---|
| **How It Works** | Software recognizes and corrects specific error conditions across the **whole dataset at once** (e.g., all undershoots/overshoots) | Small portions of the digitized graphic are edited at a time via edit commands |
| **Advantages** | Fast, bulk, repeatable correction of same error type; can run during slack periods (e.g., at night) | 1. Only way to fix errors batch mode cannot handle<br>2. Immediate verification of corrections<br>3. Simultaneous digitizing and editing |
| **Disadvantages** | Cannot handle every error condition | Very slow and repetitive |

### 3.5 Common Editing Problems: Vector vs. Raster vs. Attribute (`GIS-3 p. 9–11`)

| Vector Data Editing Problems (7) (`GIS-3 p. 9`) | Raster Data Editing Problems (5) (`GIS-3 p. 10`) | Attribute Data Errors (`GIS-3 p. 11`) |
|---|---|---|
| 1. **Polygon misclosures**<br>2. **Overshoots / undershoots**<br>3. **Polygon labels**<br>4. **Knots, backtracks, wild lines**<br>5. **Slivers and gaps**<br>6. **Map sheet combination**<br>7. **Line generalization** | 1. **Noise removal** — uncharacteristic pixels from system malfunction; removed by **digital filtering**<br>2. **Line thinning** — making lines 1 pixel wide<br>3. **Gap removal** — missing pixel values; fixed by **averaging corresponding scan lines**<br>4. **Stray pixel removal** — clearing pixels in wrong locations<br>5. **Re-assigning** — giving pixels different values during image resampling | Harder to identify than spatial errors (especially **syntactically valid but incorrect** values; often surface late in processing). **Linkage errors** (missing or duplicate records) become evident when linking spatial and attribute data. |

---

## Chapter 4 / Topic: Generalization in GIS (`Generalization in GIS`)

### 4.1 Definition (`Generalization p. 1`)
> "Generalization in GIS is the process of simplifying geographic data to make maps clearer and easier to read at smaller scales, while preserving the most important geographic characteristics."

- *Example:* Converting a detailed road map into a national map removes minor roads while keeping major highways (`Generalization p. 1`).

### 4.2 Why Is Generalization Important? (6 Reasons) (`Generalization p. 1–2`)
1. To **reduce map complexity**.
2. To **improve map readability**.
3. To **remove unnecessary details**.
4. To **adapt geographic data to different map scales**.
5. To **reduce visual clutter and overlapping features**.
6. To **preserve important spatial relationships**.

### 4.3 The 10 Main Methods of Generalization in GIS (`Generalization p. 2–7`)

| # | Method | Exact Purpose / Definition | Official Example | Citation |
|---|---|---|---|---|
| 1 | **Simplification** | Removes unnecessary vertices from lines while preserving their general shape | Simplifying a coastline by removing small bends | `Gen. p. 2, 7` |
| 2 | **Smoothing** | Reduces sharp angles and irregularities in geographic features | Making a river boundary appear smoother | `Gen. p. 2, 7` |
| 3 | **Aggregation** | Combines nearby features into a larger feature | Representing a group of small buildings as one built-up area | `Gen. p. 3, 7` |
| 4 | **Amalgamation** | Merges adjacent areas of the same or similar category into one area | Combining neighboring small forest polygons | `Gen. p. 3, 7` |
| 5 | **Displacement** | Slightly moves features to prevent overlap and improve visibility | Separating two roads that are too close to display clearly | `Gen. p. 4, 7` |
| 6 | **Exaggeration** | Enlarges a feature beyond its actual size so it can be seen at a small scale | Drawing a narrow river wider than its true width | `Gen. p. 4, 7` |
| 7 | **Selection & Omission** | Retains important features and removes less important ones | Showing highways but omitting minor streets on a national map | `Gen. p. 5, 7` |
| 8 | **Typification** | Reduces the number of features while maintaining the overall pattern or distribution | Showing fewer representative buildings in a dense urban area | `Gen. p. 5, 7` |
| 9 | **Classification** | Groups detailed geographic data into broader categories | Grouping different crop types into a single agricultural land-use class | `Gen. p. 6, 7` |
| 10 | **Symbolization** | Represents complex geographic features using simpler symbols | Representing a city with a point symbol instead of its full urban boundary | `Gen. p. 6, 7` |

> **[Memory Aid — Commonly Confused Pairs]:**
> - **Simplification** = drops *vertices* (coastline bends) vs. **Smoothing** = softens *sharp angles* (river line).
> - **Aggregation** = groups *separate nearby* features (buildings → built-up area) vs. **Amalgamation** = merges *adjacent same-category* polygons (forest polygons).
> - **Selection/Omission** = keeps *important*, drops *minor* vs. **Typification** = reduces *count* while keeping *pattern*.

---

## Source-Verified Exam Practice MCQs (12 Questions)

1. **According to Phillips (2002), GIS is defined as:**
   - A) A set of computer-based systems for managing geographic data and solving spatial problems
   - B) A computer system that allows the analysis and display of data with a spatial component
   - C) A system of hardware, software, and procedures for solving complex planning problems
   - D) A photographic layering system linked to a database
   - **Answer: B** (`GIS-1 p. 2`)

2. **Which GIS subsystem is commonly thought of as the "heart of a GIS" and distinguishes GIS from CAD and other database systems?**
   - A) Data Input Subsystem
   - B) Data Storage and Retrieval Subsystem
   - C) Data Manipulation and Analysis Subsystem
   - D) Data Output and Display Subsystem
   - **Answer: C** (`GIS-1 p. 10`)

3. **Why was early 20th-century photozincography NOT considered a GIS?**
   - A) It could not split maps into layers
   - B) It only worked on plastic film
   - C) The maps were just images with no database linked to them
   - D) It did not support contour lines
   - **Answer: C** (`GIS-1 p. 4`)

4. **Typical GIS implementations can yield operational cost savings of:**
   - A) 1–5%
   - B) 10–30%
   - C) 50–60%
   - D) 70–80%
   - **Answer: B** (`GIS-1 p. 12` — *Note: 70–80% is the data capture/database building share of total cost in `GIS-3 p. 1`!*)

5. **Which spatial data model treats space as continuous, where a value can be determined at every point (e.g., temperature, elevation)?**
   - A) Object-based (vector) model
   - B) Field-based (raster) model
   - C) Relational attribute model
   - D) Arc/node topological model
   - **Answer: B** (`GIS-2 p. 1–2`)

6. **How does Image data differ from Raster data in GIS?**
   - A) Image data uses points and polygons instead of pixels
   - B) Image data lacks the internal formats required for analysis and modeling
   - C) Image data always has smaller file sizes than vector data
   - D) Image data requires an arc/node topological structure
   - **Answer: B** (`GIS-2 p. 5`)

7. **In the arc/node topological model, what does an isolated node (not connected to any arc) represent?**
   - A) A polygon feature
   - B) A dangling arc
   - C) A point feature
   - D) A raster pixel
   - **Answer: C** (`GIS-2 p. 12`)

8. **Since GIS stores spatial data and attribute data separately, how are they linked together?**
   - A) Through a raster matrix
   - B) Through a primary key
   - C) Through an affine transformation
   - D) Through digital filtering
   - **Answer: B** (`GIS-2 p. 10–11, 16`)

9. **Building a GIS database (data capture and editing) typically accounts for what percentage of the total GIS setup cost?**
   - A) 10–30%
   - B) 40–50%
   - C) 70–80%
   - D) 90–95%
   - **Answer: C** (`GIS-3 p. 1` — 5–10× hardware/software cost)

10. **In manual digitizing, "map mounting" computes transformation parameters between table and map coordinate systems using:**
    - A) Digital filtering
    - B) An affine transformation
    - C) Scan-line averaging
    - D) Relational joining
    - **Answer: B** (`GIS-3 p. 4`)

11. **In raster data editing, how is "noise removal" performed?**
    - A) By averaging corresponding scan lines
    - B) By digital filtering
    - C) By batch-mode polygon closure
    - D) By line thinning
    - **Answer: B** (`GIS-3 p. 10` — *scan-line averaging is for gap removal*)

12. **Representing a group of small buildings as one built-up area is an example of which generalization method?**
    - A) Amalgamation
    - B) Typification
    - C) Aggregation
    - D) Symbolization
    - **Answer: C** (`Generalization p. 3, 7`)
