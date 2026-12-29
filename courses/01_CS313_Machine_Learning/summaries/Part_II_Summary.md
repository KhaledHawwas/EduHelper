# CS313 Machine Learning — Part II: The Fundamentals of Machine Learning (Comprehensive Exam Study Guide)

> **Exam Format Reminder:** 50 Marks = **25 Marks Theory MCQs** + **25 Marks Essay & Numerical Problems** (stating step-by-step algorithms, comparing methods, and solving numerical problems by hand — **no coding required**).

---

## Table of Contents

1. [Topic 1: Classification Foundations & the MNIST Dataset](#topic-1-classification-foundations--the-mnist-dataset)
2. [Topic 2: K-Nearest Neighbors (KNN) & Weighted k-NN](#topic-2-k-nearest-neighbors-knn--weighted-k-nn)
3. [Topic 3: Linear Regression](#topic-3-linear-regression)
4. [Topic 4: Binary Classification & Gradient Descent (SGD)](#topic-4-binary-classification--gradient-descent-sgd)
5. [Topic 5: Classifier Performance Measures & Multiclass Classification](#topic-5-classifier-performance-measures--multiclass-classification)
6. [Topic 6: Support Vector Machines (SVM) — Linear & Non-Linear](#topic-6-support-vector-machines-svm--linear--non-linear)
7. [Topic 7: Decision Trees, Entropy & Information Gain](#topic-7-decision-trees-entropy--information-gain)
8. [Formula Cheat Sheet (Quick Reference)](#formula-cheat-sheet-quick-reference)
9. [All Worked Numerical Problems (Step-by-Step)](#all-worked-numerical-problems-step-by-step)
10. [Complete Verified Answer Key & Explanations — All 40 Part II MCQs](#complete-verified-answer-key--explanations--all-40-part-ii-mcqs)

---

## Topic 1: Classification Foundations & the MNIST Dataset

### 1.1 Supervised Learning Tasks & Key Algorithms
- The two most common **supervised learning** tasks are:
  1. **Regression:** Predicting continuous numerical values (e.g., housing prices).
  2. **Classification:** Predicting discrete class labels/categories (e.g., handwritten digits, Pass/Fail).
- **Important Supervised Learning Algorithms:**
  - k-Nearest Neighbors (KNN)
  - Linear Regression
  - Logistic Regression
  - Support Vector Machines (SVMs)
  - Decision Trees and Random Forests
  - Neural Networks

### 1.2 The MNIST Dataset ("Hello World" of Machine Learning)
- **Total Size:** **70,000** small handwritten digit images (digits `0` through `9`), written by high school students and US Census Bureau employees. Each image is labelled with the digit it represents.
- **Image Dimensions & Features:** Each image is **28 × 28 pixels = 784 features**.
  - Each feature represents one pixel's intensity from **0 (white)** to **255 (black)**.
  - Feature array shape: `(70000, 784)`; Target array shape: `(70000,)`.
- **Standard Dictionary Structure (Scikit-Learn datasets):**
  - `DESCR`: Describes the dataset.
  - `data`: 2D array with **one row per instance** and **one column per feature**.
  - `target`: 1D array containing the labels (often stored as strings initially and cast to integers).
- **Train / Test Split:**
  - **Training set:** First **60,000** images (indices `0` to `59,999`).
  - **Test set:** Last **10,000** images (indices `60,000` to `69,999`).

### 1.3 Best Practices: Test-Set Isolation & Shuffling
- **Always set the test set aside** before closely inspecting the data, and use it **only at the very end** of the project once the classifier is ready to launch (to avoid data snooping bias).
- **Why Shuffle the Training Set?**
  1. Guarantees that all **cross-validation folds** are similar (no fold is missing certain classes/digits).
  2. Prevents learning algorithms that are **sensitive to the order of training instances** from performing poorly when fed many similar instances consecutively.

---

## Topic 2: K-Nearest Neighbors (KNN) & Weighted k-NN

### 2.1 Standard KNN Classification Algorithm
**Inputs to the Algorithm:**
1. A **labelled training dataset** (data points with known class labels).
2. The parameter **$k$** (number of nearest neighbors to consider).
3. The **new (query) data point $P$** to be classified.

**Exact Step-by-Step KNN Algorithm (Exam Essay Format):**
1. **Choose $k$ and a distance metric:** Select the integer $k$ and an appropriate distance metric for numerical attributes — such as **Euclidean**, **Manhattan**, or **Minkowski** distance (or a custom metric for categorical/mixed attributes).
2. **Compute distances:** For the new data point $P$, calculate its distance to **every** existing training data point.
3. **Sort and select $k$ nearest neighbors:** Sort all training points in ascending order of distance from $P$ and select the first **$k$ closest** data points.
4. **Count class frequencies:** Among the $k$ selected nearest neighbors, count how many points belong to each class.
5. **Assign class by majority vote:** Assign the new data point $P$ to the class with the **majority class label** among the $k$ nearest neighbors.

**Euclidean Distance Formula** between two $d$-dimensional points $P = (p_1, p_2, \dots, p_d)$ and $Q = (q_1, q_2, \dots, q_d)$:
$$d(P, Q) = \sqrt{\sum_{i=1}^{d} (q_i - p_i)^2}$$

**Key Limitation of Standard KNN:**
- Its performance depends heavily on three choices: (1) the value of **$k$**, (2) the **distance metric**, and (3) the **decision rule** (uniform majority voting treats a very close neighbor identically to a much farther neighbor within the top $k$).

### 2.2 Weighted k-Nearest Neighbors (Weighted k-NN)
- **Core Principle:** An extension of KNN in which **closer neighbors receive a higher weight (greater influence)** in the classification decision than neighbors farther away.
- Weights can be **uniform** (all $k$ neighbors weighted equally — standard KNN) or **inversely proportional to distance** ($w_i \propto \frac{1}{d_i}$).

**Exact Step-by-Step Weighted k-NN Algorithm:**
1. Calculate the distance $d_i$ from the test instance to every training instance (e.g., Euclidean distance).
2. Sort distances in ascending order and select the **$k$ nearest neighbors**.
3. Compute the **inverse distance** for each of the $k$ selected neighbors:
   $$\text{inv}_i = \frac{1}{d_i}$$
4. Compute the **sum of inverse distances**:
   $$S = \sum_{i=1}^{k} \frac{1}{d_i}$$
5. Compute the **normalized weight** of each neighbor by dividing its inverse distance by $S$:
   $$w_i = \frac{1 / d_i}{S}$$
6. **Sum the weights for each class** among the $k$ neighbors.
7. **Predict the class** with the **maximum total weight** (weighted vote).

| Comparison | Standard KNN | Weighted k-NN |
| :--- | :--- | :--- |
| **Neighbor Influence** | Equal (uniform weight) for all $k$ neighbors | Inversely proportional to distance (closer = higher weight) |
| **Decision Rule** | Simple majority count | Sum of normalized weights per class; choose maximum |
| **Sensitivity to Far Neighbors** | High (distant neighbor within $k$ has full vote) | Reduced (distant neighbors get smaller weights) |

---

## Topic 3: Linear Regression

### 3.1 Core Concepts
- **Linear Regression** models the linear relationship between variables by fitting a linear equation to observed data.
- **Two Main Questions of Regression:**
  1. Does a set of predictor variables do a good job predicting an outcome (dependent) variable?
  2. Which variables are significant predictors of the outcome variable?
- **Variables:**
  - **Independent (Predictor) Variable ($X$):** Plotted along the **x-axis**.
  - **Dependent (Outcome / Response) Variable ($Y$):** Plotted along the **y-axis**.
- **Scatter Plot:** Used to visualize the strength and direction of the relationship between two variables. If no increasing or decreasing pattern appears, linear regression is not beneficial.
- **Correlation Coefficient ($r$):** Measures the strength and direction of linear association between two variables; its valid range is **$-1$ to $+1$**.

### 3.2 Simple vs. Multiple Linear Regression
- **Simple Linear Regression:** Single scalar predictor $x$ and single scalar response $y$:
  $$y = a + bx$$
  - **$a$**: y-intercept (the value of $y$ when $x = 0$).
  - **$b$**: slope of the line.
- **Multiple (Multivariable) Linear Regression:** Multiple / vector-valued predictor variables $X$, while the dependent variable $y$ remains a scalar: $Y = a + bX$.

### 3.3 Least-Squares Formulas for Intercept ($a$) and Slope ($b$)
Given $n$ data points $(x_i, y_i)$:
$$a = \frac{(\sum y)(\sum x^2) - (\sum x)(\sum xy)}{n(\sum x^2) - (\sum x)^2}$$
$$b = \frac{n(\sum xy) - (\sum x)(\sum y)}{n(\sum x^2) - (\sum x)^2}$$

---

## Topic 4: Binary Classification & Gradient Descent (SGD)

### 4.1 Binary Classifier & SGDClassifier
- A **binary classifier** distinguishes between exactly **two classes** (e.g., a "5-detector" classifying images as `5` [positive / True] vs. `not-5` [negative / False]).
- **Stochastic Gradient Descent (`SGDClassifier`):**
  - Handles **very large datasets efficiently** because it processes training instances **independently, one at a time**.
  - Also well suited for **online learning**.

### 4.2 Gradient Descent Theory
- **Definition:** An iterative optimization algorithm that searches for an objective/cost function's optimum (minimum) by iteratively updating model parameters in the **opposite direction of the gradient**.
- **Gradient:** A vector pointing in the direction of the function's **steepest rise** at a given point; moving in the **negative gradient** direction descends toward the minimum.
- **Three Types of Gradient Descent:**
  1. **Batch Gradient Descent** (uses the entire training set at each step).
  2. **Stochastic Gradient Descent (SGD)** (uses one training instance at a time).
  3. **Mini-batch Gradient Descent** (uses small random subsets/batches of training instances).

**Exact Step-by-Step Gradient Descent Algorithm (Exam Essay Format):**
1. **S1:** Select a learning rate $\alpha$.
2. **S2:** Select initial parameter values $\theta$ (e.g., $\theta_0, \theta_1$) as the starting point.
3. **S3:** **Simultaneously update** all parameters using the negative gradient of the cost function on the training set:
   $$\theta_0 := \theta_0 - \alpha \frac{1}{m} \sum_{i=1}^{m} \big(h_\theta(x_i) - y_i\big)$$
   $$\theta_1 := \theta_1 - \alpha \frac{1}{m} \sum_{i=1}^{m} \big((h_\theta(x_i) - y_i)\, x_i\big)$$
   *(where $h_\theta(x) = \theta_0 + \theta_1 x$ and $m$ is the number of training instances. **Important:** Always use the **old** $\theta_0$ and $\theta_1$ values when computing both updates in the same iteration!)*
4. **S4:** Repeat Step 3 until convergence (a local minimum is reached).

**Effect of the Learning Rate ($\alpha$):**
- **Too Large ($\alpha$ too big):** Overshoots the minimum and oscillates or diverges.
- **Too Small ($\alpha$ too small):** Takes very tiny steps and converges very slowly (requires many iterations).

---

## Topic 5: Classifier Performance Measures & Multiclass Classification

### 5.1 Cross-Validation Predictions & Confusion Matrix
- To evaluate a classifier without touching the test set, use **K-fold cross-validation predictions** (`cross_val_predict()`), which returns clean out-of-fold predictions (each instance is predicted by a model that never saw it during training).
- **Confusion Matrix Structure:**
  - **Rows** = **Actual** classes.
  - **Columns** = **Predicted** classes.

| | Predicted Negative | Predicted Positive |
| :--- | :---: | :---: |
| **Actual Negative** | **TN** (True Negative) | **FP** (False Positive) |
| **Actual Positive** | **FN** (False Negative) | **TP** (True Positive) |

- **Perfect Classifier:** Has nonzero values **only along the main diagonal** (top-left to bottom-right: TN and TP only; FP = 0, FN = 0).

### 5.2 Precision, Recall, and $F_1$ Score
1. **Precision** (accuracy of positive predictions):
   $$\text{Precision} = \frac{TP}{TP + FP}$$
   - *Limitation if used alone:* Making one single positive prediction that is correct gives 100% precision ($1/1$), while ignoring all other positive instances.
2. **Recall** (also called **Sensitivity** or **True Positive Rate [TPR]** — ratio of actual positives correctly detected):
   $$\text{Recall} = \frac{TP}{TP + FN}$$
3. **$F_1$ Score** (the **harmonic mean** of Precision and Recall):
   $$F_1 = \frac{2}{\frac{1}{\text{Precision}} + \frac{1}{\text{Recall}}} = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{TP}{TP + \frac{FN + FP}{2}}$$
   - **Why Harmonic Mean?** Unlike the regular (arithmetic) mean, the harmonic mean gives **much more weight to low values**. Therefore, a classifier achieves a high $F_1$ score **only if both precision and recall are high**.
   - $F_1$ favors classifiers with similar precision and recall, which is not always desirable.

### 5.3 Precision / Recall Tradeoff
- Classifiers like `SGDClassifier` compute a **decision score** via `decision_function()` for each instance:
  - If `score > threshold` → Positive class; otherwise → Negative class (default threshold = `0`).
- **Effect of Moving the Threshold:**
  - **Raising the threshold:** Stricter positive criterion → **Precision increases**, **Recall decreases** (fewer FP, more FN).
  - **Lowering the threshold:** Looser positive criterion → **Recall increases**, **Precision decreases** (fewer FN, more FP).
- **Context-Specific Priorities (Exam Favorites!):**
  - **Prioritize High Precision:** *Detecting videos safe for kids* — better to reject many good videos (low recall) than let even a few unsafe videos through (minimize FP).
  - **Prioritize High Recall:** *Detecting shoplifters on surveillance cameras* — 30% precision with 99% recall is acceptable (guards get a few false alerts, but almost all shoplifters are caught; minimize FN).

### 5.4 Multiclass (Multinomial) Classification
- **Native Multiclass Classifiers:** Handle $>2$ classes directly (e.g., **Random Forest**, **Naive Bayes**).
- **Strictly Binary Classifiers:** Only handle 2 classes natively (e.g., **SVMs**, **Linear classifiers**), so they use decomposition strategies:

| Strategy | How It Works | Number of Classifiers ($N$ classes) | For MNIST ($N=10$) | Preferred For |
| :--- | :--- | :---: | :---: | :--- |
| **One-versus-All (OvA / OvR)** | Train 1 binary classifier per class (e.g., 0-detector, 1-detector, ...). Pick the class with the highest decision score. | $N$ | 10 | **Most binary classifiers** (default in Scikit-Learn for `SGDClassifier`) |
| **One-versus-One (OvO)** | Train 1 binary classifier for every pair of classes (0 vs 1, 0 vs 2, ...). Run instance through all classifiers; class winning most duels wins. | $\frac{N(N-1)}{2}$ | $\frac{10 \times 9}{2} = 45$ | **SVMs** (default in Scikit-Learn for SVM), because SVMs scale poorly with training set size and training many classifiers on small pairwise subsets is faster |

---

## Topic 6: Support Vector Machines (SVM) — Linear & Non-Linear

### 6.1 Core SVM Concepts
- **SVM** is a supervised learning algorithm used for both classification and regression (primarily **classification**).
- **Main Goal:** Find the **best separating decision boundary (hyperplane)** in $n$-dimensional space that segregates classes with maximum margin for accurate future prediction.
- **Support Vectors:** The **extreme data points/vectors** closest to the decision boundary that directly determine the position and orientation of the hyperplane.
- **Linear SVM:** Used when data is **linearly separable** (can be separated into two classes by a single straight line in 2D or hyperplane in $n$D).

### 6.2 Step-by-Step Method: Finding the Separating Hyperplane Using Support Vectors
1. **Identify the support vectors** $s_1, s_2, \dots, s_k$ (the boundary/extreme points closest to the opposite class) and their class labels $y_i \in \{+1, -1\}$.
2. **Augment each support vector with a bias entry `1`:**
   $$\tilde{s}_i = \begin{pmatrix} s_{i1} \\ s_{i2} \\ 1 \end{pmatrix}$$
3. **Set up the linear system** of $k$ equations for parameters $\alpha_1, \dots, \alpha_k$:
   $$\sum_{j=1}^{k} \alpha_j (\tilde{s}_j \cdot \tilde{s}_i) = y_i \quad \text{for each } i = 1, \dots, k$$
4. **Solve the simultaneous equations** for $\alpha_1, \dots, \alpha_k$.
5. **Compute the augmented weight vector $\tilde{w}$:**
   $$\tilde{w} = \sum_{i=1}^{k} \alpha_i \tilde{s}_i = \begin{pmatrix} w_1 \\ w_2 \\ b \end{pmatrix}$$
6. **Extract the hyperplane equation** $w^T x + b = 0$ (written in slides as $y = wx + b$), where the first entries form $w = \begin{pmatrix} w_1 \\ w_2 \end{pmatrix}$ and the last entry is the **offset/bias $b$**.

**Hyperplane Orientation Quick Rules (2D):**
- $w = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ → Separating line is **vertical** (parallel to $x_2$-axis).
- $w = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ → Separating line is **horizontal** (parallel to $x_1$-axis).
- $w = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ → Separating line makes a **$45^\circ$ angle** with respect to the $x_1$ and $x_2$ axes.

### 6.3 Non-Linear SVM
- Many real-world datasets are **not linearly separable** in their original feature space.
- **Solution (Feature Transformation):** Map input data into a new (often higher-dimensional) feature space using a **non-linear mapping function $\Phi(x)$** or **polynomial features** (e.g., adding $x_2 = x_1^2$ to 1D data, or using a Pipeline of `PolynomialFeatures` → `StandardScaler` → `LinearSVC`), making the transformed data **linearly separable**.
- **Moons Dataset (`make_moons`):** A classic toy binary classification dataset consisting of **two interleaving half-circles**, used to demonstrate non-linear SVM classification.

---

## Topic 7: Decision Trees, Entropy & Information Gain

### 7.1 Definition & Core Terminologies
- **Decision Tree:** A **non-parametric supervised learning** model used for both **classification and regression**. It uses a hierarchical, flowchart-like tree structure of conditional control statements (`if-else` rules).
- **7 Key Terminologies:**
  1. **Root Node:** Initial top node representing the entire population/dataset before any split.
  2. **Decision (Internal) Nodes:** Intermediate nodes created by splitting; they represent feature tests/conditions.
  3. **Leaf (Terminal) Nodes:** Final nodes where no further splitting occurs; they represent the predicted class/outcome.
  4. **Branch / Sub-Tree:** A subsection of the tree representing a specific path of decisions and outcomes.
  5. **Parent and Child Node:** A node that splits is the *parent*; the resulting sub-nodes are its *children*.
  6. **Splitting:** Dividing a node into two or more sub-nodes based on a feature condition.
  7. **Pruning:** Removing/cutting specific nodes from a decision tree to **prevent overfitting** and simplify the model.

### 7.2 Exact Step-by-Step Decision Tree Algorithm (Exam Essay Format)
1. **Start at the Root:** Begin at the top ("root node") containing the entire training dataset.
2. **Ask the Best Question (Select Best Split):** Evaluate all features using an impurity metric (e.g., **Entropy / Information Gain** or **Gini Impurity**) and select the feature that best splits the data into the most distinct/pure groups.
3. **Branch Out:** Divide the data into smaller subsets according to the outcomes of that feature test, creating new child branches.
4. **Repeat Recursively:** Repeat steps 2–3 on each child node until a **stopping criterion** is met (e.g., 100% pure node with entropy = 0, maximum depth, etc.), turning those final nodes into **leaf nodes**.

### 7.3 The 12 Decision Tree Assumptions & Considerations
1. **Binary Splits:** Typically splits each node into two subsets based on a single feature/condition.
2. **Recursive Partitioning:** Repeatedly divides nodes into smaller subsets until a stopping criterion is met.
3. **Feature Independence:** Often assumes features are independent (though trees can still work well with correlated features).
4. **Homogeneity:** Aims to create homogeneous (pure) subgroups within each node regarding the target variable.
5. **Top-Down Greedy Approach:** Picks the locally optimal split at each step (maximizing Information Gain / minimizing impurity) — **does not guarantee a globally optimal tree**.
6. **Categorical and Numerical Features:** Can handle both types, using different splitting strategies for each.
7. **Overfitting:** Prone to overfitting training noise; addressed via **pruning** and **stopping criteria**.
8. **Impurity Measures:** Uses **Gini impurity** or **Entropy** to evaluate split quality.
9. **No Missing Values:** Assumes no missing values (or that they have been imputed/handled).
10. **Equal Importance of Features:** Treats features equally unless weighting/scaling is applied.
11. **No Outliers:** Sensitive to extreme values/outliers; preprocessing may be required.
12. **Sensitivity to Sample Size:** Small datasets risk overfitting; large datasets can produce overly complex trees.

### 7.4 Entropy & Information Gain
- **Entropy $E(S)$ or $H(S)$:** Measures **uncertainty / disorder / impurity** in a dataset or node.
  - **Higher Entropy** → Lower purity (more disorder/randomness; maximum binary entropy = **1.0** when 50/50 split).
  - **Lower Entropy** → Higher purity (pure node = **0.0**, all samples belong to one class → becomes a **leaf node**).
  - **Binary Entropy Formula:**
    $$E(S) = -p_{(+)} \log_2 p_{(+)} - p_{(-)} \log_2 p_{(-)}$$
    where $p_{(+)}$ is the probability of the positive class and $p_{(-)}$ is the probability of the negative class.
- **Information Gain (IG):** Measures the **reduction in entropy (uncertainty)** achieved by splitting the parent dataset $Y$ on feature $X$. Used to choose the root node and each subsequent decision node (**select the feature with the HIGHEST Information Gain**):
  $$\text{Information Gain}(Y, X) = E(Y) - E(Y \mid X)$$
  where the **weighted average entropy** after splitting on feature $X$ (with values $v_1, \dots, v_k$) is:
  $$E(Y \mid X) = \sum_{j=1}^{k} \frac{|S_{v_j}|}{|S|} \, E(S_{v_j})$$
- **When to Stop Splitting?** Unrestricted trees on datasets with many features grow huge, take long to build, and **overfit** (high training accuracy, poor test accuracy). Use stopping criteria and pruning to maintain generalization.

---

## Formula Cheat Sheet (Quick Reference)

| Topic | Formula |
| :--- | :--- |
| **Euclidean Distance** | $d(P, Q) = \sqrt{\sum_{i=1}^{d} (q_i - p_i)^2}$ |
| **Weighted k-NN Weight** | $w_i = \dfrac{1/d_i}{\sum_{j=1}^{k} (1/d_j)}$ |
| **Simple Linear Regression** | $y = a + bx$, where $a = \dfrac{(\sum y)(\sum x^2) - (\sum x)(\sum xy)}{n(\sum x^2) - (\sum x)^2}$, $\; b = \dfrac{n(\sum xy) - (\sum x)(\sum y)}{n(\sum x^2) - (\sum x)^2}$ |
| **Gradient Descent Updates** | $\theta_0 := \theta_0 - \alpha \dfrac{1}{m}\sum_{i=1}^m (h_\theta(x_i) - y_i)$; $\quad \theta_1 := \theta_1 - \alpha \dfrac{1}{m}\sum_{i=1}^m (h_\theta(x_i) - y_i)x_i$ |
| **Precision** | $\text{Precision} = \dfrac{TP}{TP + FP}$ |
| **Recall (Sensitivity / TPR)** | $\text{Recall} = \dfrac{TP}{TP + FN}$ |
| **$F_1$ Score** | $F_1 = \dfrac{2}{\frac{1}{\text{Precision}} + \frac{1}{\text{Recall}}} = 2 \cdot \dfrac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$ |
| **OvO Classifier Count** | $\dfrac{N(N - 1)}{2}$ |
| **SVM Augmented Hyperplane** | $\sum_j \alpha_j (\tilde{s}_j \cdot \tilde{s}_i) = y_i$, $\quad \tilde{w} = \sum_i \alpha_i \tilde{s}_i = \begin{pmatrix} w \\ b \end{pmatrix}$, $\quad w^T x + b = 0$ |
| **Binary Entropy** | $E(S) = -p_{(+)}\log_2 p_{(+)} - p_{(-)}\log_2 p_{(-)}$ |
| **Information Gain** | $IG(Y, X) = E(Y) - E(Y \mid X) = E(Y) - \sum_v \dfrac{|S_v|}{|S|} E(S_v)$ |

---

## All Worked Numerical Problems (Step-by-Step)

### Problem 1: Standard KNN — Student Performance Dataset
**Given:** 8 training instances with attributes `(CGPA, Assessment, Project)` and target `Result ∈ {Pass, Fail}`. Classify test instance **`(6.1, 40, 5)`** using Euclidean distance and **`k = 3`**.

| Instance | CGPA | Assessment | Project | Result | Euclidean Distance from `(6.1, 40, 5)` |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | 9.2 | 85 | 8 | Pass | $\sqrt{(9.2-6.1)^2 + (85-40)^2 + (8-5)^2} = \sqrt{9.61+2025+9} = \mathbf{45.21}$ |
| 2 | 8.0 | 80 | 7 | Pass | $\sqrt{(8-6.1)^2 + (80-40)^2 + (7-5)^2} = \sqrt{3.61+1600+4} = \mathbf{40.10}$ |
| 3 | 8.5 | 81 | 8 | Pass | $\sqrt{(8.5-6.1)^2 + (81-40)^2 + (8-5)^2} = \sqrt{5.76+1681+9} = \mathbf{41.18}$ |
| 4 | 6.0 | 45 | 5 | Fail | $\sqrt{(6-6.1)^2 + (45-40)^2 + (5-5)^2} = \sqrt{0.01+25+0} = \mathbf{5.00}$ |
| 5 | 6.5 | 50 | 4 | Fail | $\sqrt{(6.5-6.1)^2 + (50-40)^2 + (4-5)^2} = \sqrt{0.16+100+1} = \mathbf{10.06}$ |
| 6 | 8.2 | 72 | 7 | Pass | $\sqrt{(8.2-6.1)^2 + (72-40)^2 + (7-5)^2} = \sqrt{4.41+1024+4} = \mathbf{32.13}$ |
| 7 | 5.8 | 38 | 5 | Fail | $\sqrt{(5.8-6.1)^2 + (38-40)^2 + (5-5)^2} = \sqrt{0.09+4+0} = \mathbf{2.02}$ |
| 8 | 8.9 | 91 | 9 | Pass | $\sqrt{(8.9-6.1)^2 + (91-40)^2 + (9-5)^2} = \sqrt{7.84+2601+16} = \mathbf{51.23}$ |

- **Step 2 (Sort & Select Top 3):** Instances **7** (`2.02`, Fail), **4** (`5.00`, Fail), **5** (`10.06`, Fail).
- **Step 3 (Majority Vote):** 3 `Fail` vs. 0 `Pass` → **Predicted Class = `Fail`**.

---

### Problem 2: Standard KNN — 15-Point 2D Dataset
**Given:** 15 points in 2D with classes `{C1, C2, C3}`. Classify **`P = (5, 7)`** using Euclidean distance and **`k = 3`**.

- **Step 1 & 2 (Compute Distances & Sort Ascending):**
  1. `A12 (4, 6)` → $\sqrt{(4-5)^2 + (6-7)^2} = \sqrt{2} \approx \mathbf{1.41}$ — Class **C1**
  2. `A4 (6, 9)` → $\sqrt{(6-5)^2 + (9-7)^2} = \sqrt{5} \approx \mathbf{2.23}$ — Class **C2**
  3. `A5 (6, 5)` → $\sqrt{(6-5)^2 + (5-7)^2} = \sqrt{5} \approx \mathbf{2.23}$ — Class **C1**
  4. `A8 (4, 9)` → `2.23` (C2); `A14/A15 (3, 8)` → `2.23` (C2); `A10 (7, 5)` → `2.82` (C1); `A7 (5, 10)` → `3.00` (C2); `A2 (2, 6)` → `3.16` (C1); `A13 (3, 10)` → `3.60` (C2); `A15 (6, 11)` → `4.12` (C2); `A1 (2, 10)` → `4.24` (C2); `A11 (9, 11)` → `5.65` (C3); `A6 (1, 2)` → `6.40` (C1); `A9 (10, 12)` → `7.07` (C3); `A3 (11, 11)` → `7.21` (C3).
- **Step 3 (Select Top $k = 3$ & Majority Vote):**
  - Selected neighbors: `A12` (**C1**), `A4` (**C2**), `A5` (**C1**).
  - Vote count: **C1 = 2**, **C2 = 1** → **Predicted Class for $P(5, 7)$ = `C1`**.

---

### Problem 3: Weighted k-NN — Student Performance Dataset
**Given:** Same 8-student dataset as Problem 1. Classify test instance **`(7.6, 60, 8)`** using **Weighted k-NN** with Euclidean distance and **`k = 3`**.

- **Step 1 (Compute Euclidean Distances from `(7.6, 60, 8)`):**
  - Inst 1 `(9.2, 85, 8)` Pass: `25.0511`
  - Inst 2 `(8.0, 80, 7)` Pass: `20.0290`
  - Inst 3 `(8.5, 81, 8)` Pass: `21.0193`
  - Inst 4 `(6.0, 45, 5)` Fail: **`15.3805`**
  - Inst 5 `(6.5, 50, 4)` Fail: **`10.8264`**
  - Inst 6 `(8.2, 72, 7)` Pass: **`12.0565`**
  - Inst 7 `(5.8, 38, 5)` Fail: `22.2764`
  - Inst 8 `(8.9, 91, 9)` Pass: `31.0434`

- **Step 2 (Sort & Select 3 Nearest Neighbors):** Instances **5** (`10.8264`, Fail), **6** (`12.0565`, Pass), **4** (`15.3805`, Fail).

- **Step 3 (Inverse Distances & Normalized Weights):**

| Instance | Class | Distance ($d_i$) | Inverse Distance ($1/d_i$) | Normalized Weight ($w_i = \frac{1/d_i}{S}$) |
| :---: | :---: | :---: | :---: | :---: |
| 4 | Fail | 15.3805 | $1 / 15.3805 = 0.06502$ | $0.06502 / 0.24033 = \mathbf{0.270545}$ |
| 5 | Fail | 10.8264 | $1 / 10.8264 = 0.09237$ | $0.09237 / 0.24033 = \mathbf{0.384347}$ |
| 6 | Pass | 12.0565 | $1 / 12.0565 = 0.08294$ | $0.08294 / 0.24033 = \mathbf{0.345109}$ |
| **Total** | | | **$S = 0.24033$** | **$1.00000$** |

- **Step 4 (Sum Weights by Class):**
  - **Fail:** $0.270545 + 0.384347 = \mathbf{0.654892}$
  - **Pass:** $\mathbf{0.345109}$
- **Decision:** Maximum weight is **Fail** → **Predicted Class = `Fail`**.

---

### Problem 4: Simple Linear Regression — Fitting $y = a + bx$
**Given:** $n = 4$ data points: $(2, 3), (4, 7), (6, 5), (8, 10)$. Find the linear regression equation $y = a + bx$.

- **Step 1 (Summation Table):**

| $x$ | $y$ | $x^2$ | $xy$ |
| :---: | :---: | :---: | :---: |
| 2 | 3 | 4 | 6 |
| 4 | 7 | 16 | 28 |
| 6 | 5 | 36 | 30 |
| 8 | 10 | 64 | 80 |
| **$\sum x = 20$** | **$\sum y = 25$** | **$\sum x^2 = 120$** | **$\sum xy = 144$** |

- **Step 2 (Calculate Intercept $a$):**
  $$a = \frac{(\sum y)(\sum x^2) - (\sum x)(\sum xy)}{n(\sum x^2) - (\sum x)^2} = \frac{(25)(120) - (20)(144)}{4(120) - (20)^2} = \frac{3000 - 2880}{480 - 400} = \frac{120}{80} = \mathbf{1.5}$$

- **Step 3 (Calculate Slope $b$):**
  $$b = \frac{n(\sum xy) - (\sum x)(\sum y)}{n(\sum x^2) - (\sum x)^2} = \frac{4(144) - (20)(25)}{4(120) - (20)^2} = \frac{576 - 500}{80} = \frac{76}{80} = \mathbf{0.95}$$

- **Final Equation:**
  $$y = 1.5 + 0.95x$$

---

### Problem 5: Gradient Descent — Best-Fit Line (Iteration 1)
**Given:** Initial parameters $\theta_0 = 1$, $\theta_1 = 3$, learning rate $\alpha = 0.002$, $m = 8$ houses, hypothesis $h_\theta(x) = 1 + 3x$. Perform **one iteration** of Gradient Descent.

- **Step 1 (Compute $h(x)$, $h(x) - y$, and $(h(x) - y)x$ using OLD $\theta_0 = 1, \theta_1 = 3$):**

| $X_1$ (Area) | $Y$ (Price) | $h(x) = 1 + 3x$ | $h(x) - y$ | $(h(x) - y) \cdot x$ |
| :---: | :---: | :---: | :---: | :---: |
| 100 | 300 | 301 | 1 | 100 |
| 95 | 285 | 286 | 1 | 95 |
| 90 | 270 | 271 | 1 | 90 |
| 80 | 240 | 241 | 1 | 80 |
| 80 | 235 | 241 | 6 | 480 |
| 70 | 200 | 211 | 11 | 770 |
| 70 | 205 | 211 | 6 | 420 |
| 60 | 180 | 181 | 1 | 60 |
| **Sum** | | | **$\sum = 28$** | **$\sum = 2095$** |

- **Step 2 (Update $\theta_0$):**
  $$\theta_0 := 1 - 0.002 \times \frac{1}{8} \times 28 = 1 - 0.007 = \mathbf{0.993}$$

- **Step 3 (Update $\theta_1$ — MUST use the old $\theta_0 = 1$):**
  $$\theta_1 := 3 - 0.002 \times \frac{1}{8} \times 2095 = 3 - 0.52375 = \mathbf{2.47625 \approx 2.48}$$

- **Iteration 2:** Repeat the exact same computation using the updated parameters $\theta_0 = 0.993$ and $\theta_1 = 2.48$.

---

### Problem 6: Confusion Matrix, Precision, Recall & $F_1$ Score (MNIST 5-Detector)
**Given:** Confusion matrix for the 5-detector on 60,000 training images:
- $TN = 53,057$, $FP = 1,522$, $FN = 1,325$, $TP = 4,096$.

**Solution:**
1. **Precision:**
   $$\text{Precision} = \frac{4096}{4096 + 1522} = \frac{4096}{5618} \approx \mathbf{0.7291 \;(72.91\%)}$$
2. **Recall:**
   $$\text{Recall} = \frac{4096}{4096 + 1325} = \frac{4096}{5421} \approx \mathbf{0.7556 \;(75.56\%)}$$
3. **$F_1$ Score:**
   $$F_1 = 2 \times \frac{0.7291 \times 0.7556}{0.7291 + 0.7556} \approx \mathbf{0.7421 \;(74.21\%)}$$

---

### Problem 7: Linear SVM — Finding the Separating Hyperplane
**Given:**
- Positively labeled (`+1`) points: $\binom{3}{1}, \binom{3}{-1}, \binom{6}{1}, \binom{6}{-1}$.
- Negatively labeled (`-1`) points: $\binom{1}{0}, \binom{0}{1}, \binom{0}{-1}, \binom{-1}{0}$.

**Step-by-Step Solution:**
1. **Select Support Vectors (by inspection from plot):**
   - $s_1 = \binom{1}{0}$ (class $-1$), $\quad s_2 = \binom{3}{1}$ (class $+1$), $\quad s_3 = \binom{3}{-1}$ (class $+1$).
2. **Augment each support vector with bias `1`:**
   $$\tilde{s}_1 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \quad \tilde{s}_2 = \begin{pmatrix} 3 \\ 1 \\ 1 \end{pmatrix}, \quad \tilde{s}_3 = \begin{pmatrix} 3 \\ -1 \\ 1 \end{pmatrix}$$
3. **Compute dot products and form the 3 linear equations** ($\alpha_1 \tilde{s}_1\cdot\tilde{s}_i + \alpha_2 \tilde{s}_2\cdot\tilde{s}_i + \alpha_3 \tilde{s}_3\cdot\tilde{s}_i = y_i$):
   - Eq 1 ($i=1, y_1=-1$): $(1+0+1)\alpha_1 + (3+0+1)\alpha_2 + (3+0+1)\alpha_3 = -1 \implies \mathbf{2\alpha_1 + 4\alpha_2 + 4\alpha_3 = -1}$
   - Eq 2 ($i=2, y_2=+1$): $(3+0+1)\alpha_1 + (9+1+1)\alpha_2 + (9-1+1)\alpha_3 = 1 \implies \mathbf{4\alpha_1 + 11\alpha_2 + 9\alpha_3 = 1}$
   - Eq 3 ($i=3, y_3=+1$): $(3+0+1)\alpha_1 + (9-1+1)\alpha_2 + (9+1+1)\alpha_3 = 1 \implies \mathbf{4\alpha_1 + 9\alpha_2 + 11\alpha_3 = 1}$
4. **Solve the system:**
   - Subtract Eq 3 from Eq 2: $2\alpha_2 - 2\alpha_3 = 0 \implies \alpha_2 = \alpha_3$.
   - Substitute into Eq 1 & Eq 2: $2\alpha_1 + 8\alpha_2 = -1$ and $4\alpha_1 + 20\alpha_2 = 1$.
   - Solving gives: **$\alpha_1 = -3.5, \quad \alpha_2 = 0.75, \quad \alpha_3 = 0.75$**.
5. **Compute the augmented hyperplane vector $\tilde{w}$:**
   $$\tilde{w} = \sum_{i=1}^{3} \alpha_i \tilde{s}_i = -3.5\begin{pmatrix}1\\0\\1\end{pmatrix} + 0.75\begin{pmatrix}3\\1\\1\end{pmatrix} + 0.75\begin{pmatrix}3\\-1\\1\end{pmatrix} = \begin{pmatrix} -3.5 + 2.25 + 2.25 \\ 0 + 0.75 - 0.75 \\ -3.5 + 0.75 + 0.75 \end{pmatrix} = \begin{pmatrix} \mathbf{1} \\ \mathbf{0} \\ \mathbf{-2} \end{pmatrix}$$
6. **Final Separating Hyperplane:**
   $$w = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad b = -2 \quad \Longrightarrow \quad x_1 - 2 = 0 \quad (\text{vertical line } x_1 = 2, \text{ parallel to } x_2\text{-axis}).$$

---

### Problem 8: Non-Linear SVM — Feature Transformation $\Phi(x)$ & Hyperplane
**Given:** Non-linearly separable 2D dataset:
- **Blue class (`-1`):** $\binom{1}{1}, \binom{-1}{1}, \binom{-1}{-1}, \binom{1}{-1}$ (all have $\sqrt{x_1^2 + x_2^2} = \sqrt{2} < 2$).
- **Red class (`+1`):** $\binom{2}{0}, \binom{0}{2}, \binom{-2}{0}, \binom{0}{-2}$ (all have $\sqrt{x_1^2 + x_2^2} = 2 \ge 2$).
- **Non-linear mapping function:**
  $$\Phi\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{cases} \begin{pmatrix} 6 - x_1 + (x_1 - x_2)^2 \\ 6 - x_2 + (x_1 - x_2)^2 \end{pmatrix}, & \text{if } \sqrt{x_1^2 + x_2^2} \ge 2 \\ \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}, & \text{otherwise} \end{cases}$$

**Step-by-Step Solution:**
1. **Transform all points:**
   - **Blue class:** Unchanged (since $\sqrt{2} < 2$).
   - **Red class:**
     - $\Phi\binom{2}{0} = \binom{6-2+4}{6-0+4} = \binom{8}{10}$
     - $\Phi\binom{0}{2} = \binom{6-0+4}{6-2+4} = \binom{10}{8}$
     - $\Phi\binom{-2}{0} = \binom{6+2+4}{6-0+4} = \binom{12}{10}$
     - $\Phi\binom{0}{-2} = \binom{6-0+4}{6+2+4} = \binom{10}{12}$
   - Now the two classes are **linearly separable**!
2. **Select & Augment the 3 Support Vectors:**
   $$\tilde{S}_1 = \begin{pmatrix} 8 \\ 10 \\ 1 \end{pmatrix} (+1), \quad \tilde{S}_2 = \begin{pmatrix} 10 \\ 8 \\ 1 \end{pmatrix} (+1), \quad \tilde{S}_3 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} (-1)$$
3. **Form & Solve the Linear System** ($\sum_j \alpha_j (\tilde{S}_j \cdot \tilde{S}_i) = y_i$):
   - $165\alpha_1 + 161\alpha_2 + 19\alpha_3 = +1$
   - $161\alpha_1 + 165\alpha_2 + 19\alpha_3 = +1$
   - $19\alpha_1 + 19\alpha_2 + 3\alpha_3 = -1$
   - Solution: **$\alpha_1 = \alpha_2 = 0.0859375 \approx 0.0859, \quad \alpha_3 = -1.421875 \approx -1.4219$**.
4. **Compute Augmented Hyperplane Vector $\tilde{w}$:**
   $$\tilde{w} = 0.0859\begin{pmatrix}8\\10\\1\end{pmatrix} + 0.0859\begin{pmatrix}10\\8\\1\end{pmatrix} - 1.4219\begin{pmatrix}1\\1\\1\end{pmatrix} = \begin{pmatrix} 0.1243 \\ 0.1243 \\ -1.2501 \end{pmatrix} \approx \begin{pmatrix} 0.125 \\ 0.125 \\ -1.25 \end{pmatrix}$$
5. **Normalize by dividing by $0.125$:**
   $$w = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \quad b = -\frac{1.25}{0.125} = -10 \quad (\text{textbook rounded value: } -10.057)$$
   - Separating hyperplane: $x_1 + x_2 - 10 = 0$ (a $45^\circ$ line separating transformed Red and Blue classes).

---

### Problem 9: Decision Trees — Entropy & Information Gain Worked Examples

#### Part 9A: Comparing Node Purity (Feature 2 vs. Feature 3)
- Parent node has 8 Yes, 4 No. Split produces:
  - **Left child (Feature 2):** 5 Yes, 2 No (total = 7):
    $$E(\text{Left}) = -\left(\frac{5}{7}\right)\log_2\left(\frac{5}{7}\right) - \left(\frac{2}{7}\right)\log_2\left(\frac{2}{7}\right) \approx 0.34 + 0.51 = \mathbf{0.85}$$
  - **Right child (Feature 3):** 3 Yes, 2 No (total = 5):
    $$E(\text{Right}) = -\left(\frac{3}{5}\right)\log_2\left(\frac{3}{5}\right) - \left(\frac{2}{5}\right)\log_2\left(\frac{2}{5}\right) \approx 0.438 + 0.528 = \mathbf{0.966}$$
- **Conclusion:** Left node has **lower entropy (0.85 < 0.966)**, meaning **higher purity**.

#### Part 9B: Choosing the Root Node — Gym Attendance Dataset (30 Instances)
- **Parent:** 30 people (16 Go to Gym, 14 Don't):
  $$E(\text{Parent}) = -\frac{16}{30}\log_2\frac{16}{30} - \frac{14}{30}\log_2\frac{14}{30} \approx \mathbf{0.99}$$

- **Feature 1: `Energy`** (`High`: 12 Yes, 1 No [13 total]; `Low`: 4 Yes, 13 No [17 total]):
  - $E(\text{High}) = -\frac{12}{13}\log_2\frac{12}{13} - \frac{1}{13}\log_2\frac{1}{13} \approx 0.39$
  - $E(\text{Low}) = -\frac{4}{17}\log_2\frac{4}{17} - \frac{13}{17}\log_2\frac{13}{17} \approx 0.79$
  - Weighted Entropy: $E(\text{Parent} \mid \text{Energy}) = \frac{13}{30}(0.39) + \frac{17}{30}(0.79) = \mathbf{0.62}$
  - **Information Gain:** $IG(\text{Energy}) = 0.99 - 0.62 = \mathbf{0.37}$

- **Feature 2: `Motivation`** (`No motivation`: 7 Yes, 1 No [8]; `Neutral`: 4 Yes, 6 No [10]; `Highly motivated`: 5 Yes, 7 No [12]):
  - $E(\text{No motivation}) = 0.54$, $\; E(\text{Neutral}) = 0.97$, $\; E(\text{Highly motivated}) = 0.98$
  - Weighted Entropy: $E(\text{Parent} \mid \text{Motivation}) = \frac{8}{30}(0.54) + \frac{10}{30}(0.97) + \frac{12}{30}(0.98) = \mathbf{0.86}$
  - **Information Gain:** $IG(\text{Motivation}) = 0.99 - 0.86 = \mathbf{0.13}$

- **Decision:** Since $IG(\text{Energy}) = 0.37 > IG(\text{Motivation}) = 0.13$, choose **`Energy`** as the **Root Node**.

#### Part 9C: Full Decision Tree Construction — Play Tennis Dataset (14 Samples)
- **Target Entropy ($S$: 9 Yes, 5 No):**
  $$H(S) = -\left(\frac{9}{14}\log_2\frac{9}{14} + \frac{5}{14}\log_2\frac{5}{14}\right) \approx \mathbf{0.940}$$

- **Information Gain for Each Attribute:**
  1. **Outlook:**
     - `Sunny` (2 Yes, 3 No; 5/14): $H = 0.971$
     - `Overcast` (4 Yes, 0 No; 4/14): $H = \mathbf{0}$ (pure!)
     - `Rainy` (3 Yes, 2 No; 5/14): $H = 0.971$
     - Weighted $H(\text{Outlook}) = \frac{5}{14}(0.971) + \frac{4}{14}(0) + \frac{5}{14}(0.971) = 0.693 \implies \mathbf{IG = 0.940 - 0.693 = 0.247}$
  2. **Humidity:**
     - `High` (3 Yes, 4 No; 7/14): $H = 0.985$; `Normal` (6 Yes, 1 No; 7/14): $H = 0.592$
     - Weighted $H(\text{Humidity}) = \frac{7}{14}(0.985) + \frac{7}{14}(0.592) = 0.789 \implies \mathbf{IG = 0.940 - 0.789 = 0.151}$
  3. **Wind:**
     - `Weak` (6 Yes, 2 No; 8/14): $H = 0.811$; `Strong` (3 Yes, 3 No; 6/14): $H = 1.000$
     - Weighted $H(\text{Wind}) = \frac{8}{14}(0.811) + \frac{6}{14}(1) = 0.892 \implies \mathbf{IG = 0.940 - 0.892 = 0.048}$
  4. **Temperature:**
     - `Hot` (2 Yes, 2 No; 4/14): $H = 1.000$; `Mild` (4 Yes, 2 No; 6/14): $H = 0.918$; `Cool` (3 Yes, 1 No; 4/14): $H = 0.811$
     - Weighted $H(\text{Temp}) = \frac{4}{14}(1) + \frac{6}{14}(0.918) + \frac{4}{14}(0.811) = 0.910 \implies \mathbf{IG = 0.940 - 0.910 = 0.030}$

- **Root Node = `Outlook`** (highest IG = `0.247`):
  - **Branch `Overcast`:** All 4 instances are `Yes` ($H = 0$) → **Leaf Node = `Yes`**.
  - **Branch `Sunny`** (3 No, 2 Yes): Splitting on **`Humidity`** separates perfectly (`High` → **No**, `Normal` → **Yes**).
  - **Branch `Rainy`** (3 Yes, 2 No): Splitting on **`Wind`** gives $H(\text{Weak}) = 0$ (3 Yes, 0 No → **Yes**) and $H(\text{Strong}) = 0$ (0 Yes, 2 No → **No**), so weighted $H(\text{Wind}) = 0$ → **Leaf Nodes = `Yes` (Weak) / `No` (Strong)**.

---

## Complete Verified Answer Key & Explanations — All 40 Part II MCQs

### Quick Answer Table

| Q# | Ans | Q# | Ans | Q# | Ans | Q# | Ans |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Q1** | **B** | **Q11** | **B** | **Q21** | **B** | **Q31** | **A** |
| **Q2** | **A** | **Q12** | **A** | **Q22** | **B** | **Q32** | **B** |
| **Q3** | **B** | **Q13** | **A** | **Q23** | **A** | **Q33** | **A** |
| **Q4** | **B** | **Q14** | **B** | **Q24** | **A** | **Q34** | **B** |
| **Q5** | **B** | **Q15** | **B** | **Q25** | **A** | **Q35** | **A** |
| **Q6** | **B** | **Q16** | **D** | **Q26** | **B** | **Q36** | **A** |
| **Q7** | **B** | **Q17** | **A** | **Q27** | **A** | **Q37** | **A** |
| **Q8** | **A** | **Q18** | **B** | **Q28** | **A** | **Q38** | **A** |
| **Q9** | **A** | **Q19** | **A** | **Q29** | **A** | **Q39** | **A** |
| **Q10** | **B** | **Q20** | **B** | **Q30** | **A** | **Q40** | **A** |

### Verified Explanations (Q1–Q40)

1. **Q1 — B (`70,000 images of size 28x28 pixels`):** Standard MNIST contains 70,000 handwritten digit images, each 28×28 pixels.
2. **Q2 — A (`Each image is 28×28 pixels, intensity 0 to 255`):** $28 \times 28 = 784$ features, each representing pixel intensity from 0 (white) to 255 (black).
3. **Q3 — B (`Prevent order-sensitive algorithms from performing poorly on consecutive similar instances`):** Shuffling ensures balanced cross-validation folds and avoids runs of identical classes.
4. **Q4 — B (`Set test set aside before closely inspecting data and use only at the end`):** Prevents data snooping bias.
5. **Q5 — B (`Regression and classification`):** The two most common supervised learning tasks.
6. **Q6 — B (`-1 to +1`):** Correlation coefficient measures strength and direction of linear association within $[-1, +1]$.
7. **Q7 — B (`The independent (predictor) variable`):** In $y = a + bx$, $x$ is the predictor (independent) variable and $y$ is the response (dependent) variable.
8. **Q8 — A (`Majority vote among the k nearest neighbors`):** Standard KNN assigns the most frequent class label among the $k$ closest points.
9. **Q9 — A (`Euclidean distance`):** Euclidean, Manhattan, and Minkowski are geometric distance metrics for numerical features in KNN.
10. **Q10 — B (`Closer neighbors receive higher weights than farther neighbors`):** Inverse distance weighting gives closer points greater influence.
11. **Q11 — B (`Divide each inverse distance by the sum of inverse distances`):** Normalizes weights so they sum to 1.
12. **Q12 — A (`C1`):** Among A12 (C1), A4 (C2), and A5 (C1), C1 has 2 votes vs. 1 for C2.
13. **Q13 — A (`Labelled training dataset, k, and new data point`):** The three required inputs to the KNN algorithm.
14. **Q14 — B (`Depends heavily on k, distance metric, and decision rule`):** Main limitation of standard KNN highlighted in the slides.
15. **Q15 — B (`Two classes: '5' (positive) and 'not-5' (negative)`):** Definition of a binary 5-detector classifier.
16. **Q16 — D (`Random Forest Gradient Descent`):** The three standard types are Batch, Stochastic, and Mini-batch Gradient Descent.
17. **Q17 — A (`Processes training instances independently, one at a time`):** Makes SGD efficient on very large datasets and suitable for online learning.
18. **Q18 — B (`Rows = actual classes; columns = predicted classes`):** Standard confusion matrix layout.
19. **Q19 — A (`Only along the main diagonal, top-left to bottom-right`):** Perfect classifier has only TN and TP (zero FP and FN).
20. **Q20 — B (`TP / (TP + FP)`):** Accuracy of positive predictions.
21. **Q21 — B (`True Positive Rate (TPR)`):** Recall is also called Sensitivity or TPR $= TP / (TP + FN)$.
22. **Q22 — B (`Harmonic mean; gives more weight to low values`):** Requires both precision and recall to be high for a high $F_1$ score.
23. **Q23 — A (`Increases precision while decreasing recall`):** Raising the threshold makes positive predictions stricter (fewer FP, more FN).
24. **Q24 — A (`Avoid letting unsafe videos slip through, even if some safe videos are rejected`):** Minimizing false positives prioritizes precision.
25. **Q25 — A (`decision_function()`):** Returns raw decision scores so custom thresholds can be applied.
26. **Q26 — B (`N × (N - 1) / 2 classifiers`):** OvO trains one binary classifier for every pair of classes (45 for 10 digits).
27. **Q27 — A (`SVMs scale poorly with training set size; smaller pairwise subsets are faster`):** Main reason OvO is preferred for SVMs.
28. **Q28 — A (`One-versus-All (OvA / OvR)`):** Default Scikit-Learn multiclass strategy for most binary classifiers including `SGDClassifier` (except SVMs, which use OvO).
29. **Q29 — A (`Find an effective decision boundary / hyperplane separating classes`):** Core objective of SVM.
30. **Q30 — A (`Linearly separable data`):** Linear SVM applies when classes can be separated by a straight line or hyperplane.
31. **Q31 — A (`Adding nonlinear / polynomial features with scaling`):** Maps nonlinear data into a higher-dimensional space where it becomes linearly separable.
32. **Q32 — B (`Two interleaving half-circles`):** The `make_moons` toy binary classification dataset.
33. **Q33 — A (`Non-parametric supervised learning model with root, internal/decision, branches, and leaf nodes`):** Textbook definition of a Decision Tree.
34. **Q34 — B (`Terminal node where no further splitting occurs and a prediction is reached`):** Definition of a leaf node.
35. **Q35 — A (`Initial node at the top representing the full dataset before splitting`):** Definition of the root node.
36. **Q36 — A (`Picks locally best split at each step without guaranteeing a globally optimal tree`):** Meaning of top-down greedy tree construction.
37. **Q37 — A (`Gini impurity and Entropy`):** Standard impurity measures used to evaluate splits in Decision Trees.
38. **Q38 — A (`Greater randomness/impurity and lower purity`):** Higher entropy = higher disorder; pure node has entropy = 0.
39. **Q39 — A (`Entropy of parent minus weighted entropy after splitting on the feature`):** $IG(Y, X) = E(Y) - E(Y \mid X)$.
40. **Q40 — A (`Unrestricted trees overfit training noise and hurt generalization`):** Why stopping criteria and pruning are essential.
