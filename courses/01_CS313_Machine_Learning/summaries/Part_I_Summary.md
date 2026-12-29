# CS313 Machine Learning — Part I: Comprehensive Exam Study Guide

> **Exam Focus:** 50 Marks = **25 Theory MCQs** + **25 Essay / Problem Solving** (stating processes/algorithms in clear steps, comparing concepts, and solving numerical problems; **no code writing**).
> **Scope:** Chapter 1 (*Introduction to Machine Learning*) & Chapter 2 (*End-to-End Machine Learning Project*, up to Test Set Creation & Stratified Sampling).

---

## Table of Contents
1. [Chapter 1: Introduction to Machine Learning](#chapter-1-introduction-to-machine-learning)
2. [Chapter 2: End-to-End Machine Learning Project](#chapter-2-end-to-end-machine-learning-project)
3. [Key Step-by-Step Processes & Algorithms (Essay Ready)](#key-step-by-step-processes--algorithms-essay-ready)
4. [Summary of Formulas & Worked Numerical Problems](#summary-of-formulas--worked-numerical-problems)
5. [Complete Verified Answer Key for All 80 MCQs](#complete-verified-answer-key-for-all-80-mcqs)

---

## Chapter 1: Introduction to Machine Learning

### 1.1 What is Machine Learning (ML)?
- **Definition:** Machine Learning (ML) is a subset (subbranch) of **Artificial Intelligence (AI)** focused on developing algorithms and models that enable computers to **learn from data** and make predictions or decisions **without being explicitly programmed**.
- Instead of relying on static human-written instructions, ML systems analyze data, identify patterns/relationships/trends, build a mathematical model, and **improve their performance over time through experience**.
- **AutoML (Automated Machine Learning):** Automates parts of building, refining, and deploying ML models, allowing data analysts (not only data scientists) to handle less complex models.

### 1.2 Three Main Reasons for the Popularity of Machine Learning
1. **High Volume of Available Data:** Companies (e.g., Facebook, Twitter, YouTube) generate massive data that grows at a phenomenal rate (estimated to roughly **double every year**).
2. **Reduced Storage and Hardware Costs:** Lower costs for storage and hardware make it much easier to capture, process, store, distribute, and transmit digital information.
3. **Availability of Complex Algorithms:** Many powerful algorithms are now available, especially with the advent of **Deep Learning**.

### 1.3 The Knowledge Pyramid (Data → Wisdom)
| Level | Meaning |
| :--- | :--- |
| **Data** | All raw facts, figures, numbers, text, signals, or measurements that can be processed by a computer (stored in flat files, databases, or data warehouses). |
| **Information** | Data that has been organized, structured, and given **context**. |
| **Knowledge** | Insights, patterns, and relationships extracted from information. |
| **Intelligence** | Ability to apply knowledge to solve problems and make predictions. |
| **Wisdom** | Actionable judgment and optimal decision-making based on deep understanding. |

### 1.4 Predictive Data Analytics
- **Progression:** **Data → Insights → Decisions** (extracting insights from data is the job of *data analytics*).
- **Definition:** The art of building and using models that make predictions based on patterns extracted from **historical data**.

#### Six Key Applications of Predictive Data Analytics
1. **Price Prediction:** Dynamically adjusting prices (airlines, hotels, online retailers) based on seasonality, shifting customer demand, and special events using historical sales records.
2. **Dosage Prediction:** Assisting doctors and scientists in deciding optimal medicine/chemical dosages based on past dosages and associated outcomes.
3. **Risk Assessment:** Predicting risk indicators for decisions such as issuing a loan or underwriting an insurance policy using historical records.
4. **Propensity Modeling:** Predicting the likelihood (*propensity*) of individual customers taking actions (e.g., switching mobile phone operators/churn, responding to marketing campaigns, buying products).
5. **Diagnosis:** Assisting doctors, engineers, and scientists by leveraging massive collections of historical cases beyond one person's career experience.
6. **Document Classification:** Automatically classifying documents into categories (e.g., email spam filtering, news sentiment analysis, customer complaint redirection, medical decision making). Here, "document" expands to include **images, sounds, and videos**.

#### Two Things All Predictive Analytics Applications Have in Common
1. A **model** makes a **prediction** (broadly defined—either a future value or a category/type) to help a person or organization make a **decision**.
2. The model is **trained on historical examples** using **Machine Learning**.

### 1.5 Why Use Machine Learning? (Traditional Programming vs. ML Spam Filter)
| Aspect | Traditional Programming | Machine Learning Approach |
| :--- | :--- | :--- |
| **How it works** | Human inspects spam patterns (e.g., `"4U"`, `"credit card"`, `"free"`, `"amazing"`), writes explicit detection rules, tests, and repeats. | Algorithm automatically learns which words/phrases are unusually frequent in spam vs. ham examples. |
| **Maintainability** | Long list of complex rules; hard to maintain. | Much shorter, easier to maintain, and typically more accurate. |
| **Adaptability** | If spammers change `"4U"` to `"For U"`, humans must manually notice and write new rules forever. | Automatically notices `"For U"` is frequent in user-flagged spam and adapts without manual intervention. |
| **Helping Humans Learn** | Does not discover hidden relationships. | Inspecting trained ML models reveals unsuspected correlations/trends (**Data Mining**). |

- **Data Mining:** Digging into large amounts of data to discover hidden patterns, correlations, and new trends.

### 1.6 Machine Learning Explained & Model Representations
- Just as humans make decisions based on **experience**, computers build **models** from extracted patterns in input data. For computers, **the learned model is equivalent to human experience**.
- **Formal Definition of a Model:** An explicit description of patterns within data in one of **four forms**:
  1. **Mathematical equation** (e.g., linear regression line)
  2. **Relational diagrams** like **trees / graphs**
  3. **Logical `if/else` rules**
  4. **Groupings** called **clusters**

### 1.7 Relationship Between AI, ML, Data Science, Big Data, Data Mining, Data Analytics, and Pattern Recognition
- **Artificial Intelligence (AI):** Broad field aiming to develop intelligent systems. **Machine Learning** is a **subbranch of AI** that extracts patterns from data for prediction.
- **Data Science:** An **"umbrella" term** encompassing many fields related to gathering and analyzing data. ML is a branch of Data Science.
- **Big Data:** A field of Data Science characterized by the **3 Vs**:
  1. **Volume:** Huge amounts of data generated (Facebook, Twitter, YouTube).
  2. **Variety:** Diverse forms and formats (images, videos, text, etc.).
  3. **Velocity:** Speed at which data is generated and processed.
- **Data Mining:** Original genesis is in **business**; focuses on discovering hidden patterns in large datasets.
- **Data Analytics:** Another branch of Data Science focused on extracting actionable insights from data.
- **Pattern Recognition:** An **engineering field** that uses ML algorithms to extract features for pattern analysis and pattern classification.

### 1.8 Three Main Problem Types Solved Using Machine Learning
1. **Classification:** *"Is this A or B?"* (assigning discrete class labels)
2. **Regression:** *"How much or how many?"* (predicting continuous numeric values)
3. **Clustering:** *"How is this organized?"* (grouping similar unlabeled objects)

### 1.9 Broad Ways to Classify ML Systems (Three Axes)
1. **Human Supervision:** Supervised, Unsupervised, Semi-supervised, Reinforcement Learning.
2. **Incremental Learning:** **Online learning** (learns incrementally on the fly) vs. **Batch learning** (learns from all available data at once).
3. **Generalization Method:** **Instance-based learning** (compares new data points to known data points) vs. **Model-based learning** (detects patterns in training data to build a predictive model).

### 1.10 The Four Major Learning Paradigms

#### 1. Supervised Learning
- Training data includes the desired outputs called **labels**.
- **Example Dataset — Fisher's Iris Dataset:**
  - Contains samples of Iris flowers (50 per species) with **4 input attributes (features / independent variables)**: sepal length, sepal width, petal length, petal width.
  - **Target variable (class / label / dependent variable):** 3 classes — *Iris setosa*, *Iris virginica*, *Iris versicolor*.
- **Two Main Supervised Tasks:**
  - **Classification:** Predicts discrete **class labels** (e.g., spam vs. ham, dogs vs. cats).
    - *Common Algorithms:* **k-Nearest Neighbours (k-NN)**, **Support Vector Machines (SVMs)**, **Decision Tree**, **Random Forest**, **Naive Bayes**, **Artificial Neural Networks / Deep Learning (e.g., CNN)**.
  - **Regression:** Predicts a **continuous numeric value** (e.g., car price from mileage/age/brand, or weekly product sales $y$ from week $x$ using $y = f(x)$).
    - *Common Algorithm:* **Linear Regression**.
- **Key Difference (Classification vs. Regression):** Both are supervised (have a supervisor, training, and testing), but **classification** assigns discrete labels/classes whereas **regression** predicts continuous numeric variables.

#### 2. Unsupervised Learning
- Learning by **self-instruction** (trial and error) with **no supervisor** and **no labels** in the training data.
- The algorithm discovers structure, groupings, or lower-dimensional representations on its own.
- **Four Categories & Algorithms:**
  1. **Clustering:** Groups similar objects into disjoint clusters (similar within a cluster, radically different across clusters). *Examples:* image ROI segmentation, abnormal growth detection in medical images, gene signature clustering, blog visitor grouping.
     - *Algorithms:* **K-Means**, **DBSCAN**, **Hierarchical Cluster Analysis (HCA)**.
  2. **Anomaly Detection & Novelty Detection:** *Algorithms:* **One-class SVM**, **Isolation Forest**.
  3. **Visualization & Dimensionality Reduction:** Maps high-dimensional data to lower dimensions while preserving key variance/generality.
     - *Algorithms:* **Principal Component Analysis (PCA)**, **Kernel PCA**, **Locally-Linear Embedding (LLE)**, **t-SNE** (t-distributed Stochastic Neighbour Embedding).
  4. **Association Rule Learning:** *Algorithms:* **Apriori**, **Eclat**.

#### Comparison: Supervised vs. Unsupervised Learning
| Feature | Supervised Learning | Unsupervised Learning |
| :--- | :--- | :--- |
| **Input Data** | Labeled data (features + target labels) | Unlabeled data (features only) |
| **Supervisor** | Present | Absent (self-instruction) |
| **Goal** | Predict discrete labels or continuous values | Discover hidden groups, structure, or lower dimensions |
| **Main Tasks** | Classification, Regression | Clustering, Dimensionality Reduction, Anomaly Detection, Association Rules |
| **Examples** | k-NN, SVM, Decision Tree, Naive Bayes, Linear Regression | K-Means, DBSCAN, HCA, PCA, t-SNE, Apriori |

#### 3. Semi-Supervised Learning
- Used when there is a **huge collection of unlabeled data** and only a **small amount of labeled data** (since human labeling is costly and difficult).
- Assigns **pseudo-labels** to unlabeled data, then combines labeled and pseudo-labeled datasets.
- **Classic Example — Google Photos:** Automatically clusters faces of the same person across photos (*unsupervised*), then asks the user for just **one label per person** (*supervised*) to name everyone across all photos.

#### 4. Reinforcement Learning (RL)
- **Mechanism:** An **agent** (human, animal, robot, or program) observes the **environment**, selects and performs **actions**, and receives **rewards** (positive) or **penalties** (negative rewards).
- **Goal:** Learn the best strategy—called a **policy** (mapping situations/states to actions)—to **maximize cumulative reward** over time.
- **No labeled dataset / no supervisor:** Learns through sequential decisions and interaction with the environment.
- **Examples:**
  - **Grid Game:** Agent moves (left, right, top, bottom) from start to goal while avoiding danger tiles and blocked tiles by simulating paths.
  - **Robots learning to walk.**
  - **DeepMind's AlphaGo (May 2017):** Beat world champion Ke Jie at Go by analyzing millions of games and playing against itself (note: learning was turned off during the match; it applied its learned policy).

### 1.11 Four Challenges / Problems Dealt With in Machine Learning
1. **Well-Posed Problems:** ML handles well-posed problems where specifications are complete and available.
2. **Huge Data:** Large, high-quality datasets are a primary requirement (poor data quality / missing values degrade accuracy).
3. **High Computation Power:** Big Data requires powerful hardware such as **GPUs** (Graphics Processing Units) or **TPUs** (Tensor Processing Units).
4. **Complexity of Algorithms:** Selecting, describing, applying, and comparing algorithms is a major responsibility for ML practitioners.

### 1.12 Machine Learning Process: CRISP-DM
**CRISP-DM** stands for **Cross-Industry Standard Process for Data Mining**. It consists of **6 steps**:
1. **Business Understanding:** Understand the organization's objectives and requirements.
2. **Data Understanding:** Collect data, study its characteristics, formulate hypotheses, and match patterns.
3. **Data Preparation:** Clean raw data and handle **missing values** to build the final dataset (missing values cause inaccurate results in training and testing).
4. **Modeling:** Apply ML/data mining algorithms to the prepared data to obtain a model/pattern.
5. **Evaluation:** Evaluate results using statistical analysis and visualization (e.g., classifier accuracy).
6. **Deployment:** Deploy the model/results to improve an existing process or solve a new situation.

### 1.13 Four Real-World Applications of Machine Learning
1. **Sentiment Analysis:** NLP application converting text/documents into sentiments (happy, sad, angry).
2. **Recommendation Systems:** Personalized suggestions (e.g., Amazon recommending books based on similar user tastes).
3. **Voice Assistants:** Speech-command systems (Amazon Alexa, Microsoft Cortana, Apple Siri, Google Assistant).
4. **Navigation & Shortest Path:** Route optimization to reduce travel time (Google Maps, Uber).

---

## Chapter 2: End-to-End Machine Learning Project

### 2.1 Open Data Repositories
- **Popular Repositories:** UC Irvine (UCI) Machine Learning Repository, Kaggle datasets, Amazon AWS datasets.
- **Meta Portals:** `dataportals.org`, `opendatamonitor.eu`, `quandl.com`.
- **Other Lists:** Wikipedia's list of ML datasets, Quora, Datasets subreddit.
- **Project Dataset:** **California Housing Prices** (from StatLib, based on 1990 California census). Each row is a **district** (US Census **block group**, typically **600 to 3,000 people**).

### 2.2 Frame the Problem
1. **Clarify the Business Objective First:**
   - Building a model is rarely the end goal. In this project, predicted median housing prices feed into a **downstream ML system** that decides whether to invest in an area.
   - Knowing the business objective determines: (a) how you frame the problem, (b) which algorithms you select, (c) which performance measure you use, and (d) how much effort to spend tweaking.
2. **Inspect the Current Solution:**
   - Provides a **reference performance (baseline)** and insights.
   - Currently: experts manually estimate prices using complex rules—costly, slow, and often off by **more than 20%**.
3. **Exact Problem Framing for California Housing:**
   - **Supervised Learning:** Labeled training examples (each district has a known median housing price).
   - **Regression Task:** Predicting a continuous numeric value.
   - **Multiple Regression:** Uses **multiple features** (population, median income, etc.) to predict.
   - **Univariate Regression:** Predicts a **single value** per district (*multivariate* would predict multiple values per district).
   - **Batch Learning:** No continuous rapid stream of incoming data, and the dataset fits comfortably in memory.

### 2.3 Select a Performance Measure
- **Root Mean Square Error (RMSE):** Preferred default measure for regression; gives typical prediction error magnitude and **penalizes large errors more heavily** (because errors are squared before averaging).
- **Mean Absolute Error (MAE) / Average Absolute Deviation:** Preferred alternative when there are **many outlier districts**, because it averages absolute errors without squaring large deviations.

### 2.4 Check the Assumptions
- Always list and verify assumptions early to avoid wasted work.
- *Example:* If the downstream system actually converted prices into categories (`"cheap"`, `"medium"`, `"expensive"`), the task should have been framed as **classification**, not **regression**. Confirming they need exact prices validates the regression framing.

### 2.5 Data Acquisition & Structure Inspection (Concepts Tested in MCQs)
- **File/Directory Management (`os`, `shutil`, `tarfile`):**
  - `os.getcwd()` → returns current working directory as a string.
  - `os.chdir()` → changes current directory; `os.listdir()` → lists files/subdirectories.
  - `os.mkdir()` → creates one directory; `os.makedirs(..., exist_ok=True)` → creates directory and parent directories.
  - `os.rename()` → renames file/directory; `os.remove()` → deletes file; `os.rmdir()` → deletes empty directory; `shutil.rmtree()` → deletes directory and all contents.
  - `tarfile` → opens and extracts `.tgz` archives (extracting `housing.csv` from `housing.tgz`).
- **Loading & Inspecting with Pandas:**
  - `pd.read_csv()` → loads CSV file into a Pandas DataFrame.
  - `head()` → displays the first 5 rows.
  - `info()` → shows total rows (**20,640**), column names (**10 attributes**), non-null counts, and data types.
    - *Key finding:* `total_bedrooms` has **20,433** non-null values → **207 missing values**.
    - *Key finding:* `ocean_proximity` has `object` dtype → a **categorical text attribute**.
  - `value_counts()` → lists distinct categories and counts for a categorical column.
  - `describe()` → summary statistics for numerical columns (ignores nulls): `count`, `mean`, `std` (dispersion), `min`, `max`, and **percentiles** (`25%` = 1st quartile, `50%` = **median**, `75%` = 3rd quartile).
  - `hist(bins=50, figsize=(20,15))` → plots histograms for all numerical attributes (value ranges on x-axis, instance counts on y-axis).

### 2.6 Creating a Test Set
- **Why Set Aside a Test Set Early?**
  - To prevent **Data Snooping Bias**: if you look at the test set, your brain may spot patterns that influence your model/feature choices, making your generalization error estimate overly optimistic on unseen data.
- **Random Split (Typically 20% Test / 80% Train):**
  - Problem with plain random permutation: running the program again produces a **different test set**; over time, all data gets exposed.
  - Partial fixes: (1) save test set on first run, or (2) fix the random seed (`np.random.seed(42)` or `train_test_split(..., test_size=0.2, random_state=42)`).
  - Limitation of fixed seed: **breaks when the dataset is updated/refreshed**.
  - Note: `train_test_split` can split **multiple aligned datasets** (e.g., features and labels) using the exact same indices.
- **Hash-Based Splitting (Stable Across Dataset Updates):**
  - Compute a hash (e.g., `crc32`) of each instance's **unique, immutable ID**; place in test set if normalized hash `< test_ratio`.
  - **Row index as ID:** Breaks if rows are inserted in the middle or deleted (indices shift). Only safe if new data is strictly appended and nothing is deleted.
  - **Stable feature ID:** Combine immutable features such as `longitude * 1000 + latitude`.
- **Stratified Sampling:**
  - Pure random sampling can introduce **sampling bias** when a key attribute has important subgroups/strata.
  - **Stratified sampling** divides the population into homogeneous subgroups (**strata**) and samples the right proportion from each stratum so the test set represents the overall population.
  - In California Housing, `median_income` is a crucial continuous predictor. We discretize it into **5 income categories** using `pd.cut()` with bins `[0., 1.5, 3.0, 4.5, 6., np.inf]` and labels `[1, 2, 3, 4, 5]`.
  - **Important Rule:** Do **not** create too many tiny strata—each stratum must have a sufficient number of instances, otherwise estimates of stratum importance will be biased/noisy.

---

## Key Step-by-Step Processes & Algorithms (Essay Ready)

### 1. Traditional Programming Approach (Spam Filter)
1. **Study the problem:** Examine spam examples to spot recurring words/phrases (e.g., `"4U"`, `"credit card"`, `"free"`, `"amazing"`) and patterns in sender/body.
2. **Write rules:** Write explicit detection rules/algorithms for each pattern so emails matching enough rules are flagged as spam.
3. **Evaluate & Repeat:** Test the program, analyze errors, and repeat Steps 1–2 until performance is acceptable. *(Must be manually repeated whenever spammers adapt.)*

### 2. Machine Learning Approach (Spam Filter)
1. **Study the problem** and collect labeled examples (spam vs. ham).
2. **Train an ML algorithm** to automatically learn which words and phrases are unusually frequent in spam compared to ham.
3. **Evaluate the solution:** If performance is poor, analyze errors and refine data/model.
4. **Launch & Update automatically:** When new spam patterns (e.g., `"For U"`) appear in user-flagged spam, retrain automatically without rewriting rules.

### 3. CRISP-DM (6-Step Machine Learning Process)
1. **Business Understanding** — Define business objectives and requirements.
2. **Data Understanding** — Collect data, inspect properties, formulate hypotheses.
3. **Data Preparation** — Clean raw data, handle missing values, construct final dataset.
4. **Modeling** — Select and apply ML algorithms to learn patterns/models.
5. **Evaluation** — Assess model performance via statistical metrics and visualization.
6. **Deployment** — Integrate the validated model into production/business processes.

### 4. End-to-End ML Project Setup Steps (Chapter 2)
1. **Look at the Big Picture & Frame the Problem** (business objective, current baseline, supervision/task/learning type).
2. **Select a Performance Measure** (e.g., RMSE or MAE for regression).
3. **Check the Assumptions** (verify downstream requirements match problem framing).
4. **Get & Inspect the Data** (fetch, load, examine structure, missing values, types, summary stats, histograms).
5. **Create a Test Set Early** (avoid data snooping bias; use reproducible/hash-based or stratified splitting).

### 5. Deterministic Hash-Based Train/Test Split Algorithm
1. Assign every instance a **unique, immutable identifier** (e.g., `longitude * 1000 + latitude`).
2. Compute an unsigned 32-bit hash of the identifier (e.g., `crc32(id) & 0xffffffff`).
3. Compare the hash against the threshold $\text{test\_ratio} \times 2^{32}$.
4. If the hash is less than the threshold, assign the instance to the **test set**; otherwise assign it to the **training set**.
5. *Result:* Consistent split across runs and dataset refreshes—new test sets take 20% of new instances without moving prior training instances into the test set.

### 6. Stratified Sampling Workflow for a Continuous Attribute
1. Identify the key continuous attribute strongly predictive of the target (e.g., `median_income`).
2. Inspect its histogram to see where values cluster.
3. Discretize the continuous attribute into a **moderate number of bins/strata** (e.g., 5 bins via `pd.cut`) ensuring each stratum has enough instances.
4. Sample the test set proportionally from each stratum so the test set mirrors the full dataset's distribution.

---

## Summary of Formulas & Worked Numerical Problems

### Key Notations
| Symbol | Meaning |
| :--- | :--- |
| $m$ | Number of instances in the dataset (e.g., $m = 2{,}000$ districts). |
| $\mathbf{x}^{(i)}$ | Feature vector (excluding label) of the $i$-th instance. |
| $y^{(i)}$ | True label (desired target output) of the $i$-th instance. |
| $\mathbf{X}$ | Matrix of all feature vectors (row $i$ is $(\mathbf{x}^{(i)})^T$). |
| $h$ | Prediction function (hypothesis). |
| $\hat{y}^{(i)} = h(\mathbf{x}^{(i)})$ | Model's predicted value for instance $i$ ("$y$-hat"). |

### Core Formulas
1. **Root Mean Square Error (RMSE):**
$$\text{RMSE}(\mathbf{X}, h) = \sqrt{\frac{1}{m} \sum_{i=1}^{m} \left(h(\mathbf{x}^{(i)}) - y^{(i)}\right)^2}$$

2. **Mean Absolute Error (MAE):**
$$\text{MAE}(\mathbf{X}, h) = \frac{1}{m} \sum_{i=1}^{m} \left|h(\mathbf{x}^{(i)}) - y^{(i)}\right|$$

3. **Prediction Error (Residual):**
$$\text{Error}^{(i)} = \hat{y}^{(i)} - y^{(i)}$$

4. **Linear Regression (Chapter 1 Example):**
$$\text{Product Sales} = 0.66 \times \text{Week} + 0.54$$

5. **Hash-Based Test Set Inclusion Condition:**
$$\text{crc32}(\text{id}) \mathbin{\&} \text{0xffffffff} < \text{test\_ratio} \times 2^{32}$$

---

### Worked Numerical Problems

#### Problem 1: Linear Regression Sales Prediction (Ch. 1, p. 29–30 & MCQ Q77)
**Given:** Fitted linear regression model $\text{sales} = 0.66 \times \text{week} + 0.54$. Predict product sales for Week 8.
**Solution:**
1. Substitute $x = 8$ into the equation:
   $$y = 0.66 \times 8 + 0.54$$
2. Multiply: $0.66 \times 8 = 5.28$.
3. Add intercept: $5.28 + 0.54 = \mathbf{5.82}$.

#### Problem 2: Feature Vector, Label & Prediction Error (Ch. 2, p. 57–59 & MCQ Q76)
**Given:** District 1 has longitude $-118.29^\circ$, latitude $33.91^\circ$, population $1{,}416$, median income $\$38{,}372$, and actual median house value $\$156{,}400$. The model predicts $\hat{y}^{(1)} = \$158{,}400$. Write $\mathbf{x}^{(1)}$, $y^{(1)}$, and compute the prediction error.
**Solution:**
- Feature vector: $\mathbf{x}^{(1)} = \begin{pmatrix} -118.29 \\ 33.91 \\ 1416 \\ 38372 \end{pmatrix}$, Label: $y^{(1)} = 156{,}400$.
- Prediction error: $\hat{y}^{(1)} - y^{(1)} = \$158{,}400 - \$156{,}400 = \mathbf{+\$2{,}000}$.

#### Problem 3: Comparing RMSE vs. MAE (Practice Numerical Application)
**Given:** A regression model is evaluated on $m = 3$ districts with errors $e_1 = +2$, $e_2 = -2$, and an outlier error $e_3 = +8$. Compute MAE and RMSE.
**Solution:**
1. **MAE:**
   $$\text{MAE} = \frac{|2| + |-2| + |8|}{3} = \frac{2 + 2 + 8}{3} = \frac{12}{3} = \mathbf{4.00}$$
2. **RMSE:**
   $$\text{RMSE} = \sqrt{\frac{2^2 + (-2)^2 + 8^2}{3}} = \sqrt{\frac{4 + 4 + 64}{3}} = \sqrt{\frac{72}{3}} = \sqrt{24} \approx \mathbf{4.90}$$
- *Takeaway:* RMSE ($4.90$) is noticeably larger than MAE ($4.00$) because squaring penalizes the large outlier error ($8^2 = 64$) much more heavily.

#### Problem 4: Missing Values Count (Ch. 2, p. 70 & MCQ Q55)
**Given:** The California housing dataset has $20{,}640$ total instances, and `total_bedrooms` has $20{,}433$ non-null entries. How many districts are missing `total_bedrooms`?
**Solution:**
$$\text{Missing} = 20{,}640 - 20{,}433 = \mathbf{207\text{ districts}}$$

#### Problem 5: Train/Test Split Sizes (Ch. 2, p. 74 & MCQ Q63)
**Given:** Dataset size $N = 20{,}640$ rows and `test_ratio = 0.2`. Compute test set and training set sizes.
**Solution:**
- $\text{Test set size} = 0.2 \times 20{,}640 = \mathbf{4{,}128\text{ rows}}$
- $\text{Training set size} = 20{,}640 - 4{,}128 = \mathbf{16{,}512\text{ rows}}$

#### Problem 6: Discretizing `median_income` into Strata (Ch. 2, p. 78–79 & MCQ Q72)
**Given:** `pd.cut` with `bins=[0., 1.5, 3.0, 4.5, 6., np.inf]` and `labels=[1, 2, 3, 4, 5]`.
**Mapping:**
- **Category 1:** $(0.0,\ 1.5]$ (up to $\$15{,}000$)
- **Category 2:** $(1.5,\ 3.0]$ ($\$15{,}000$ to $\$30{,}000$)
- **Category 3:** $(3.0,\ 4.5]$ ($\$30{,}000$ to $\$45{,}000$)
- **Category 4:** $(4.5,\ 6.0]$ ($\$45{,}000$ to $\$60{,}000$)
- **Category 5:** $(6.0,\ \infty)$ (above $\$60{,}000$)

---

## Complete Verified Answer Key for All 80 MCQs

*(All 80 answers verified directly against the official Part I textbook and the answer key included in `00_Machine_Learning_Part_I_80_MCQ.pdf`.)*

| Q# | Topic | Ans | Concise Explanation |
| :-: | :--- | :-: | :--- |
| **1** | Definition of ML | **D** | ML is a subfield of AI building models that learn from data without explicit hard-coded rules. |
| **2** | Popularity of ML | **D** | High volume of available data (plus cheaper hardware/storage and complex algorithms). |
| **3** | Lower Storage/HW Costs | **B** | Makes it easier to capture, process, store, distribute, and transmit digital information. |
| **4** | Knowledge Pyramid: Data | **C** | Raw individual facts, figures, signals, or measurements that can be processed. |
| **5** | Data + Context | **A** | Adding context/organization to data produces **Information**. |
| **6** | Predictive Data Analytics | **D** | Building and using models to make predictions from patterns in historical data. |
| **7** | Price Prediction | **C** | Predicting optimal prices for flights/hotels/retail from historical sales and demand. |
| **8** | Dosage Prediction | **B** | Estimating medicine/chemical dosage based on past treatment outcomes. |
| **9** | Risk Assessment | **A** | Evaluating loan or insurance underwriting risk using historical patterns. |
| **10** | Propensity Modeling | **C** | Predicting likelihood of customer actions (e.g., switching carriers, responding to campaigns). |
| **11** | Document Classification | **B** | Sorting emails (spam/ham) or categorizing customer complaints into classes. |
| **12** | Commonality of Predictive Apps | **A** | A model trained on historical examples makes a prediction to aid a decision. |
| **13** | AutoML | **D** | Automates parts of building, refining, and deploying ML models. |
| **14** | Traditional Spam Filter Update | **A** | Developer must manually inspect workarounds (`"For U"`) and write new rules. |
| **15** | ML Spam Filter Adaptation | **D** | Learns frequent word/phrase patterns from labeled spam vs. ham examples. |
| **16** | Data Mining | **B** | Discovering hidden patterns or unsuspected relationships in large datasets. |
| **17** | Forms of a Learned Model | **B** | Mathematical equations, trees/graphs, logical `if/else` rules, or clusters. |
| **18** | ML and AI Relationship | **D** | ML is a subbranch of AI focused on learning patterns from data for predictions/decisions. |
| **19** | Big Data 3 Vs | **D** | **Volume**, **Variety**, and **Velocity**. |
| **20** | Pattern Recognition | **C** | Engineering discipline using ML algorithms to extract features for pattern analysis/classification. |
| **21** | Classification Question | **B** | "Is this item category A or category B?" (discrete labels). |
| **22** | Regression Question | **D** | "How much or how many?" (continuous numeric value). |
| **23** | Clustering Question | **A** | "How is this data naturally organized into similar groups without labels?" |
| **24** | Supervised Learning Data | **D** | Includes desired outputs/target values called **labels**. |
| **25** | Iris Dataset Attributes | **D** | Sepal/petal lengths and widths are **input features (attributes / independent variables)**. |
| **26** | Classification Input Attributes | **A** | Also called **independent variables (or features)**. |
| **27** | Classification Algorithm | **A** | **k-Nearest Neighbours (k-NN)** (PCA, K-Means, Apriori are unsupervised). |
| **28** | Linear Regression $y = f(x)$ | **A** | $y$ is the predicted dependent target value (product sales). |
| **29** | Classification vs. Regression | **A** | Classification predicts discrete labels/classes; regression predicts continuous numeric values. |
| **30** | Unsupervised Learning | **B** | No target labels; algorithm discovers structure or patterns on its own. |
| **31** | Clustering Algorithm | **A** | **K-Means** (Linear Regression and Naive Bayes are supervised). |
| **32** | Dimensionality Reduction | **C** | **Principal Component Analysis (PCA)**. |
| **33** | Goal of Dimensionality Reduction | **C** | Represent data with fewer features/dimensions while preserving key variance/generality. |
| **34** | Semi-Supervised Learning Use | **A** | Large amount of unlabeled data and only a small amount of labeled data. |
| **35** | Google Photos Example | **A** | Unlabeled clustering groups similar faces first; a few user labels identify them across photos. |
| **36** | RL Learner Name | **B** | An **agent**. |
| **37** | RL Policy | **A** | Strategy defining which action to take in a given situation to maximize reward. |
| **38** | Missing Values / Noisy Data | **B** | Data quality issues causing inaccurate predictions during training and testing. |
| **39** | CRISP-DM Cleaning Step | **B** | **Data Preparation** cleans raw data and handles missing values. |
| **40** | Real-World ML Applications | **B** | Recommendation systems, sentiment analysis, voice assistants, and navigation/route prediction. |
| **41** | California Housing "District" | **C** | A census block group (typically 600–3,000 people) with population, income, house price, etc. |
| **42** | Clarifying Business Objective | **A** | Shapes problem framing, algorithm choice, evaluation metrics, and tuning effort. |
| **43** | Housing Task Framing | **A** | **Supervised multiple univariate regression** (one continuous value from multiple features). |
| **44** | When to Use Batch Learning | **A** | No continuous rapid data stream and the data fits comfortably in memory. |
| **45** | Regression Metric (Large Errors) | **A** | **RMSE** penalizes larger errors more heavily due to squaring. |
| **46** | Outlier-Robust Regression Metric | **C** | **Mean Absolute Error (MAE)** averages absolute errors without squaring. |
| **47** | Meaning of $\hat{y}$ | **D** | Model's predicted value $h(\mathbf{x}^{(i)})$ for instance $i$. |
| **48** | Checking Assumptions | **C** | Avoids building a regression model when downstream actually needs classification categories. |
| **49** | Current Working Directory (`os`) | **C** | `os.getcwd()` returns the current working directory. |
| **50** | Create Directories (`os`) | **D** | `os.makedirs()` creates a directory and missing parent directories (`exist_ok=True`). |
| **51** | Extracted from `housing.tgz` | **A** | `housing.csv`. |
| **52** | Load CSV in Pandas | **C** | `pd.read_csv()`. |
| **53** | Show First Rows | **B** | `head()`. |
| **54** | Summary of Rows/Nulls/Types | **A** | `info()`. |
| **55** | Missing `total_bedrooms` | **C** | $20{,}640 - 20{,}433 = 207$ districts have missing (null) values. |
| **56** | `ocean_proximity` Dtype | **A** | `object` dtype representing a categorical text attribute. |
| **57** | Count Distinct Categories | **B** | `value_counts()`. |
| **58** | Numerical Summary Stats | **D** | `describe()` (count, mean, std, min, max, 25%, 50%, 75%). |
| **59** | 50th Percentile | **A** | The **median** value of the feature. |
| **60** | `housing.hist(...)` | **C** | Plots a histogram for each numerical attribute showing value ranges and counts. |
| **61** | Why Set Aside Test Set Early | **D** | Prevent data snooping bias and get a realistic generalization error estimate. |
| **62** | Data Snooping Bias | **B** | Overfitting/bias when test set patterns influence model or feature decisions. |
| **63** | 20% Test Split on 20,640 Rows | **D** | $0.2 \times 20{,}640 = 4{,}128$ rows. |
| **64** | Random Split Without Seed | **D** | Different runs produce different splits, eventually exposing all data. |
| **65** | `np.random.seed(42)` | **B** | Makes the pseudo-random shuffle reproducible across runs on the same dataset. |
| **66** | Row-Index ID Problem | **C** | Indices can shift or be reused when rows are inserted/deleted, changing test assignments. |
| **67** | `crc32` Hash-Based Split | **B** | Assigned to test set if normalized hash value is below the `test_ratio` threshold. |
| **68** | Scikit-Learn Split Function | **C** | `train_test_split` (supports `random_state` and `test_size`). |
| **69** | Multiple Aligned Datasets | **B** | Splits features and labels on the same indices so they stay aligned. |
| **70** | When to Use Stratified Sampling | **D** | When a key attribute has distinct categories/strata whose proportions must be preserved. |
| **71** | Discretizing `median_income` | **D** | Continuous `median_income` is binned via `pd.cut()` to create discrete strata for sampling. |
| **72** | `pd.cut` Category for (1.5, 3.0] | **C** | **Category 2**. |
| **73** | Avoid Too Many Tiny Strata | **A** | Each stratum needs enough instances so its importance/representation is not biased or sparse. |
| **74** | Open Dataset Repository | **C** | **UCI Machine Learning Repository** or **Kaggle**. |
| **75** | "Learning from Experience" | **B** | Model improves performance using data/feedback/examples rather than fixed static rules alone. |
| **76** | Prediction Error Calculation | **B** | $\$158{,}400 - \$156{,}400 = +\$2{,}000$. |
| **77** | Linear Regression Calculation | **C** | $0.66 \times 8 + 0.54 = 5.28 + 0.54 = 5.82$. |
| **78** | Reward/Penalty Paradigm | **A** | **Reinforcement Learning**. |
| **79** | Extract `.tgz` Module | **A** | `tarfile`. |
| **80** | Main Goal of Predictive Model | **C** | Generalizing patterns learned from training data to make accurate predictions on unseen data. |
