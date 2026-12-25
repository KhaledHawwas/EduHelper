# Data Visualization — Lecture 2 Explained (Oct 6)

This guide explains everything covered in **Lecture 2**, organized topic by topic with the lecturer's real-world examples, analogies, clarifications, and exam/project notes.

---

## 1. Types of Datasets (Continued)

The lecturer reviews the main categories of datasets you encounter in data analysis and visualization:

### A. Record / Transaction Data
- Tabular, structured records (e.g., cashier/POS receipts, bank accounts, sales tables).

### B. Graph and Network Data
Data represented as nodes (entities) and edges (relationships):
- **Molecular Structures**: Atoms and chemical bonds in chemistry/biology.
- **Social Network Analysis (SNA)**: Modeling friendships, mutual connections, and shortest distances between users (e.g., Facebook mutual friends).
  - **Lecturer's Example (Netflix Recommender vs. Search)**: Search simply matches what you type. A graph/network-based recommender tracks which actors, movies, or pages you watch/subscribe to, computes distances/similarities between users and items, and recommends related content automatically.
- **World Wide Web (WWW)**: Linked web pages across domains.
- **GIS / Maps**: Geographic networks like Google Maps.
- **Information Networks**.
- *(Note: The lecturer mentioned that if there is extra time at the end of the semester, SNA might be covered as a separate chapter.)*

### C. Ordered Data
Data where the **sequence or order** of values carries essential meaning:
- **Signals / Time-Series Streams**: Medical signals such as ECG (heart), blood pressure, and EEG (brain). Extreme points (peaks/anomalies) in the signal can indicate medical emergencies like **epilepsy (seizures)** or a **heart attack**.
- **Sports Analytics**: Tracking football players' movements, shot power, and historical match records to build player profiles and predict positioning (midfield, right wing, left wing).
- **Genomic / DNA Sequence Data**: DNA sequences (`A`, `C`, `G`, `T`) must follow expected structural patterns (e.g., `T G A A`).
  - **Lecturer's Example**: Egypt's National Genome Project analyzes human DNA sequences so doctors can spot chromosomal/genetic defects and predict diseases (like cancer) 10–20 years in advance. If the order changes, it signals an anomaly.

### D. Spatial (and Spatial-Temporal) Data
- Data tied to a physical space/location (`حيز أو مكان`), often combined with time/frequency:
  - **Images** (2D spatial grids)
  - **Video** (sequences of image frames over time)
  - **Satellite / Maps**

---

## 2. General Characteristics of Datasets

Before analyzing or visualizing a dataset, you should inspect four structural properties:

1. **Dimensionality**: How many dimensions/features the data has (1D signal, 2D image, 3D volume, or high-dimensional tables).
2. **Sparsity**: How spread out vs. concentrated the values are (whether most values are zero/missing, which features to drop, and where extreme noise/outliers exist).
3. **Resolution**: The level of detail/granularity.
   - **Lecturer's Examples**: Video game graphics (contrast/sharpness) and medical **MRI scans**, where image processing is used to enhance resolution so doctors can see unclear regions.
4. **Distribution**: How values are spread across their range.
   - The first step in preprocessing is checking/normalizing the distribution (averaging, summing, normalization) so the data is balanced (ideally Gaussian / Bell-shaped) rather than heavily skewed or on inconsistent scales.
   - **Lecturer's Example (GPA Scale)**: A university GPA is capped at `4.0`. You cannot mix values like `7` or negative numbers with a `0–4` scale—everything must be normalized to a consistent range.

---

## 3. Data Objects & Attribute Types

A **Data Object** represents an entity (e.g., a student, patient, or sales record) described by **Attributes** (features/columns).

| Attribute Type | Description | Ordered? | Lecturer's Examples |
| :--- | :--- | :---: | :--- |
| **Nominal** | Categories, names, labels | No | Names, hair color, marital/job status |
| **Binary** | Exactly 2 states (`0`/`1`, `True`/`False`). Numbers are just class labels—`1` is not "greater" than `0`. | No | Male/Female, Medical Test Positive/Negative |
| **Ordinal** | Categories with a meaningful ranking/order | Yes | Grades (`10, 20, 40...100`), student rankings, sizes (`Small`, `Medium`, `Large`), GPA brackets |
| **Numeric (Quantitative)** | Measurable numerical quantities (Integer or Real) | Yes | Weight, length, temperature, salary |

### Important Distinction 1: Symmetric vs. Asymmetric Binary Attributes
A student asked whether this distinction actually affects how we process data. The lecturer clarified that **yes, it depends on the problem**:
- **Symmetric Binary**: **Both outcomes are equally important**.
  - *Example*: `Male` vs. `Female` in a general patient history or when assigning students to departments based on GPA (neither gender is more "critical" than the other).
- **Asymmetric Binary**: **Outcomes are NOT equally important**; one outcome (usually the rarer one) is much more critical.
  - *Example*: A medical diagnostic test (`Positive` vs. `Negative`). Detecting `Positive` (having the disease) is far more critical than `Negative`.

### Important Distinction 2: Interval-Scaled vs. Ratio-Scaled (Numeric)
- **Interval-Scaled**: Equal-sized units on a scale (e.g., `1, 2, 3` or `10, 20, 30`), but **NO true zero point** (zero does not mean "absence of the quantity").
  - *Example*: Temperature in Celsius or Fahrenheit.
- **Ratio-Scaled**: Has an **inherent (true) zero point**, so ratios and percentages are meaningful.
  - *Example*: Weight, length, money, Kelvin temperature, counts.

### Important Distinction 3: Discrete vs. Continuous Attributes
- **Discrete**: Finite or countably infinite set of specific values (e.g., integers, counts).
- **Continuous**: Real-valued measurements over a continuous range (e.g., temperature, height, weight, continuous signals).
- **Practical Tip from Lecturer**: Raw continuous signals are very hard to analyze directly and often contain extreme values, so in practice we **convert (discretize/sample) continuous signals into discrete form** before analysis.

---

## 4. Basic Statistical Descriptions of Data

Because not everyone can interpret raw charts or tables alone, we use summary statistics to describe the **central tendency** (where the data centers) and **dispersion** (how spread out it is).

### A. Measuring Central Tendency
1. **Mean (Arithmetic Average)**:
   $$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$
   - Also denoted $\mu$ for a population.
   - **Weighted Arithmetic Mean**: Used when each data point $x_i$ has an importance weight $w_i$.
2. **Median**: The middle value of a **sorted** dataset.
   - If $n$ is **odd**: the exact middle value.
   - If $n$ is **even**: the average of the two middle values.
3. **Mode**: The most frequently occurring value.
   - *Lecturer's Example*: For grades `[10, 20, 20, 40, 60, 50]`, the mode is `20` (appears twice).
   - *Department Example*: If a student takes 6 IS courses and fewer IT/CS courses, `IS` is the mode.
   - **Modality**: **Unimodal** (1 mode), **Bimodal** (2 modes), **Trimodal** (3 modes), **Multimodal** (many modes).
4. **Empirical Relation (for moderately skewed unimodal curves)**:
   $$\text{Mean} - \text{Mode} \approx 3 \times (\text{Mean} - \text{Median})$$

### B. Symmetric vs. Skewed Distributions
- **Symmetric (Normal / Bell-shaped)**:
  - $\text{Mean} = \text{Median} = \text{Mode}$ (all meet at the center peak).
  - Ideal shape after cleaning, removing noise, and normalizing. If data is heavily skewed, predictions/models become biased and inaccurate.
- **Positively Skewed (Right-Skewed)**:
  - Long tail stretches to the **right**; $\text{Mode} < \text{Median} < \text{Mean}$.
  - **Lecturer's Real-World Example (Salaries/Income)**: Most people earn 5,000–20,000 EGP, so the bulk of the data and median are on the left (~10,000). A few wealthy investors earning 100,000+ EGP pull the mean and tail to the right.
- **Negatively Skewed (Left-Skewed)**:
  - Long tail stretches to the **left**; $\text{Mean} < \text{Median} < \text{Mode}$.
  - **Lecturer's Real-World Example (Easy Exam)**: Almost all students score 95–100 (clustered on the right), while 1 or 2 students score 20–40, pulling the tail to the left.

### C. Measuring Dispersion (Spread of Data)
1. **Quartiles & IQR**:
   - Divides sorted data into 4 equal intervals using $Q_1$ (25%), $Q_2$ (Median, 50%), and $Q_3$ (75%).
   - **Interquartile Range**: $\text{IQR} = Q_3 - Q_1$.
2. **Five-Number Summary**:
   - $\text{Minimum}, \; Q_1, \; \text{Median}, \; Q_3, \; \text{Maximum}$.
   - Visualized using a **Box Plot** (and distribution comparison via **Q-Q Plot**).
3. **Variance ($\sigma^2$ or $s^2$) & Standard Deviation ($\sigma$ or $s$)**:
   - **Variance**: Measures how far data points are spread out from the mean (التباين / التشتت).
   - **Standard Deviation**: The square root of variance ($\sigma = \sqrt{\sigma^2}$, الانحراف المعياري). Small standard deviation means data is tightly clustered; large means widely scattered (e.g., stock market volatility).
4. **Empirical Rule (68–95–99.7 Rule for Normal Distributions)**:
   - Clarified during Q&A at the end of the lecture: these are **fixed percentages** for a normal distribution:
     - $\mu \pm 1\sigma \approx \mathbf{68\%}$ of data
     - $\mu \pm 2\sigma \approx \mathbf{95\%}$ of data
     - $\mu \pm 3\sigma \approx \mathbf{99.7\%}$ of data (nearly the entire dataset)

---

## Exam Hints & Emphasized Points

- **Guaranteed Numerical Problem Type**: The lecturer explicitly warned at the end of the lecture (`[29:50]`) that **all statistical measures can come as a full calculation problem in the exam** — starting from **Mean, Median, and Mode** all the way through **Variance and Standard Deviation** (and potentially **Quartiles / Five-Number Summary / IQR**).
- **Symmetric vs. Asymmetric Binary**: Heavily emphasized with examples (`Male/Female` vs. `Positive/Negative` medical tests) and the exact slide definitions (`equally important` vs. `not equally important`). Expect conceptual/MCQ questions on this.
- **Interval vs. Ratio**: Know the exact difference — **true zero point** (Ratio has one; Interval does not, e.g., Celsius/Fahrenheit).
- **Skewness & Real-World Examples**: Know the ordering of Mean, Median, Mode in Symmetric, Positively Skewed (salaries example), and Negatively Skewed (easy exam grades example), and why un-normalized/skewed data hurts predictions.
- **Empirical Rule (68% / 95% / 99.7%)**: Know the exact percentages for $\mu \pm 1\sigma$, $\mu \pm 2\sigma$, and $\mu \pm 3\sigma$ in a normal distribution.
- **Continuous Signals**: Remember that continuous signals are converted to discrete form to make analysis feasible.

## Course Project Note (Mentioned Verbally)
- **4th-Year Project Dataset Restriction**: Because students already worked on discrete/numeric tabular datasets in previous courses, this semester's project **must use Image or Signal data** (NOT standard numeric/discrete tabular datasets). You will still apply the full data analysis and visualization pipeline to those image/signal datasets.

## Skipped / Deferred Points
- **Social Network Analysis (SNA)**: Mentioned only as an overview in this lecture; the lecturer noted it *might* be taught as a separate chapter later only if the course finishes early.
