window.ML_DATA = {
  alerts: [
    {
      title: "CS Group Picture 1 & 2 — Guaranteed CNN Formula & Solved Problem (NOT in Book!)",
      badge: "MUST MEMORIZE ★",
      body: `
        <div class="callout callout-warn"><strong>Not in the 3 Textbook PDFs:</strong> This formula and example were given in the final lecture and flagged as expected on the final exam.</div>
        <h4>Picture 1 — CNN Output Size Formula</h4>
        <div class="formula-expr">New Image Size = ((N + 2P − F) / S) + 1</div>
        <ul>
          <li><strong>N</strong> = Input image size (height or width)</li>
          <li><strong>P</strong> = Padding</li>
          <li><strong>F</strong> = Filter (Mask / Kernel) size</li>
          <li><strong>S</strong> = Stride</li>
        </ul>
        <h4>Picture 2 — Exact Worked Example</h4>
        <p><strong>Problem:</strong> We have an image of size <code>256 × 256 × 3</code>. What is the new size after applying the first convolution with <code>stride = 1</code>, <code>padding = 0</code>, and <code>3 filters</code> of size <code>3</code>? And what is the new size after applying <code>max pooling</code> with <code>2 × 2</code>?</p>
        <ol>
          <li><strong>After First Convolution (<code>N = 256, P = 0, F = 3, S = 1, Filters = 3</code>):</strong><br/>
            <code>New H/W = ((256 + 2(0) − 3) / 1) + 1 = 253 + 1 = 254</code><br/>
            Depth = number of filters = <code>3</code><br/>
            <strong>Result after Conv1: <code>254 × 254 × 3</code></strong>
          </li>
          <li><strong>After Max Pooling (<code>2 × 2</code>, standard <code>S = 2, P = 0</code>):</strong><br/>
            <code>New H/W = ((254 + 0 − 2) / 2) + 1 = 252 / 2 + 1 = 127</code> (or simply <code>254 / 2 = 127</code>)<br/>
            Depth stays unchanged = <code>3</code><br/>
            <strong>Result after Max Pooling: <code>127 × 127 × 3</code></strong>
          </li>
        </ol>
        <p class="muted"><strong>Bonus Pipeline Diagram (Whiteboard):</strong> <code>Image (500×500) → Feature Extraction (5 Conv filters) → Fully Connected</code>.</p>
      `
    },
    {
      title: "Final Exam Format & Strict Rules (50 Marks Total)",
      badge: "Read Before Entering",
      body: `
        <ul>
          <li><strong>Part 1 — Theory MCQ (25 marks):</strong> Drawn directly from the <strong>3 official MCQ banks (140 MCQs)</strong> + repeated past-year questions. In the external answer booklet, write <strong>ONLY the question number and the answer letter</strong> (<code>a</code>, <code>b</code>, <code>c</code>, <code>d</code>) — do not copy the question text.</li>
          <li><strong>Part 2 — Essay &amp; Manual Problems (25 marks):</strong> Usually <em>"State the algorithm in steps"</em> or a manual worked problem (KNN, Weighted k-NN, Linear Regression, SVM, Decision Tree IG, K-Means, Perceptron, or CNN size). <strong>NO code</strong> in the written final.</li>
          <li><strong>Calculators:</strong> <strong>Allowed</strong>.</li>
          <li><strong>Pencil:</strong> <strong>STRICTLY FORBIDDEN</strong> (writing in pencil risks a special committee / لجنة خاصة). Use pen only!</li>
          <li><strong>High-Repeat Hint:</strong> Remember that <strong>k-NN is an Instance-Based</strong> learning algorithm (explicitly flagged as likely to repeat).</li>
        </ul>
      `
    }
  ],

  parts: [
    {
      title: "Part I — Introduction to ML & End-to-End ML Project (Chapters 1–2)",
      badge: "80 Official MCQs",
      sections: [
        {
          heading: "Chapter 1: ML Foundations, Paradigms & CRISP-DM",
          html: `
            <ul>
              <li><strong>What is ML &amp; AutoML:</strong> ML is a subfield of AI building models that learn from data without explicit hard-coded rules. <strong>AutoML</strong> automates model building, refining, and deployment.</li>
              <li><strong>3 Reasons for ML Popularity:</strong> High volume of data (doubles ~yearly), lower storage/hardware costs, and advanced algorithms (Deep Learning).</li>
              <li><strong>Knowledge Pyramid:</strong> <code>Data → Information (+context) → Knowledge → Intelligence → Wisdom</code>.</li>
              <li><strong>Predictive Data Analytics:</strong> <code>Data → Insights → Decisions</code>. 6 applications: Price Prediction, Dosage Prediction, Risk Assessment, Propensity Modeling, Diagnosis, Document Classification.</li>
              <li><strong>4 Formal Model Representations:</strong> Mathematical equation · Relational diagrams (trees/graphs) · Logical <code>if/else</code> rules · Groupings (clusters).</li>
              <li><strong>Big Data 3 Vs:</strong> Volume, Variety, Velocity. <strong>3 Main Problem Types:</strong> Classification (A or B?), Regression (How much?), Clustering (How is it organized?).</li>
              <li><strong>3 Axes of ML Systems:</strong> Supervision (4 paradigms) · Incremental Learning (Batch vs. Online) · Generalization (<strong>Instance-based</strong> like k-NN vs. <strong>Model-based</strong> like Linear Regression).</li>
              <li><strong>4 Learning Paradigms:</strong>
                <ul>
                  <li><strong>Supervised:</strong> Labeled data — Classification (k-NN, SVM, Decision Tree, Random Forest, Naive Bayes, ANN/CNN; Fisher's Iris) &amp; Regression (Linear Regression).</li>
                  <li><strong>Unsupervised:</strong> Unlabeled data — Clustering (K-Means, DBSCAN, HCA), Anomaly/Novelty Detection (One-class SVM, Isolation Forest), Dimensionality Reduction (PCA, Kernel PCA, LLE, t-SNE), Association Rules (Apriori, Eclat).</li>
                  <li><strong>Semi-Supervised:</strong> Huge unlabeled + small labeled data (e.g., Google Photos face grouping).</li>
                  <li><strong>Reinforcement Learning:</strong> Agent, environment, actions, rewards/penalties, policy (Grid Game, AlphaGo).</li>
                </ul>
              </li>
              <li><strong>4 ML Challenges:</strong> Well-posed problems, huge/quality data (missing values), compute power (GPU/TPU), algorithm complexity.</li>
              <li><strong>CRISP-DM (6 Steps):</strong> Business Understanding → Data Understanding → Data Preparation → Modeling → Evaluation → Deployment.</li>
            </ul>
          `
        },
        {
          heading: "Chapter 2: End-to-End ML Project (California Housing)",
          html: `
            <ul>
              <li><strong>Problem Framing:</strong> California Housing district median price prediction = <strong>Supervised, Multiple, Univariate Regression with Batch Learning</strong>.</li>
              <li><strong>Performance Measures:</strong> <strong>RMSE</strong> (default for regression; penalizes large errors more heavily) vs. <strong>MAE</strong> (more robust when many outliers exist).</li>
              <li><strong>Data Snooping Bias:</strong> Looking at the test set before selecting models leads to overly optimistic error estimates. Set aside 20% test set early!</li>
              <li><strong>Reproducible &amp; Stable Splitting:</strong> Random seed (<code>np.random.seed(42)</code>) breaks if dataset updates; <strong>Hash-based splitting</strong> (<code>crc32(id)</code> using stable ID like <code>longitude * 1000 + latitude</code>) keeps test instances consistent across updates.</li>
              <li><strong>Stratified Sampling:</strong> Prevents sampling bias when a key attribute (like <code>median_income</code>) is skewed — bin continuous values into 5 strata with <code>pd.cut</code> before stratified splitting.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Part II — Classification, KNN, Regression, SGD, SVM & Decision Trees",
      badge: "40 Official MCQs",
      sections: [
        {
          heading: "MNIST, KNN, Weighted k-NN & Linear Regression",
          html: `
            <ul>
              <li><strong>MNIST Dataset:</strong> 70,000 handwritten digit images (60,000 train / 10,000 test), <code>28 × 28 = 784</code> features, pixel intensity <code>0</code> (white) to <code>255</code> (black). Always shuffle training set so CV folds are balanced and order-sensitive algorithms don't degrade.</li>
              <li><strong>k-NN (Instance-Based):</strong> Assigns query point to majority class among <code>k</code> nearest neighbors (Euclidean/Manhattan/Minkowski). Sensitive to choice of <code>k</code>, distance metric, and tie-breaking.</li>
              <li><strong>Weighted k-NN:</strong> Closer neighbors get higher weight via inverse distance <code>1/dᵢ</code>, normalized by <code>S = Σ(1/dⱼ)</code>, then sum weights per class.</li>
              <li><strong>Linear Regression:</strong> Independent variable <code>X</code> (x-axis), Dependent variable <code>Y</code> (y-axis), correlation coefficient <code>r ∈ [-1, +1]</code>. Simple (<code>y = a + bx</code>) vs. Multiple linear regression.</li>
            </ul>
          `
        },
        {
          heading: "Binary Classification, SGD, Evaluation Metrics & Multiclass",
          html: `
            <ul>
              <li><strong>Gradient Descent (3 Types):</strong> Batch GD (whole dataset), Stochastic GD / <code>SGDClassifier</code> (one instance at a time — great for large datasets &amp; online learning), Mini-batch GD. Always update <code>θ₀, θ₁</code> <strong>simultaneously</strong> using old values. Learning rate <code>α</code> too large → overshoots/diverges; too small → very slow convergence.</li>
              <li><strong>Confusion Matrix:</strong> Rows = actual classes, Columns = predicted classes. A perfect classifier has non-zero entries <strong>only on the main diagonal</strong> (<code>FP = FN = 0</code>).</li>
              <li><strong>Precision vs. Recall Tradeoff:</strong> Raising decision threshold (via <code>decision_function()</code>) → <strong>↑ Precision, ↓ Recall</strong>. Kids-safe videos need <strong>High Precision</strong>; shoplifter detection needs <strong>High Recall</strong>. <strong>F₁ score</strong> is the harmonic mean (gives much more weight to low values).</li>
              <li><strong>Multiclass Strategies:</strong> Native (Random Forest, Naive Bayes) · <strong>OvA / OvR</strong> (<code>N</code> binary classifiers; default for <code>SGDClassifier</code>) · <strong>OvO</strong> (<code>N(N−1)/2</code> classifiers = 45 for 10 MNIST digits; preferred for <strong>SVMs</strong> because SVMs scale poorly with training set size).</li>
            </ul>
          `
        },
        {
          heading: "Support Vector Machines (SVM) & Decision Trees",
          html: `
            <ul>
              <li><strong>Linear SVM:</strong> Finds the maximum-margin separating hyperplane determined by boundary points called <strong>Support Vectors</strong>. Orientation rules: <code>w=(1,0)ᵀ</code> vertical · <code>w=(0,1)ᵀ</code> horizontal · <code>w=(1,1)ᵀ</code> 45° diagonal.</li>
              <li><strong>Non-Linear SVM:</strong> Maps non-linearly separable data into a higher-dimensional space via <code>Φ(x)</code> or polynomial features (e.g., <code>PolynomialFeatures + StandardScaler + LinearSVC</code> on <code>make_moons</code>).</li>
              <li><strong>Decision Trees:</strong> Non-parametric supervised model (classification &amp; regression). 7 terms: Root, Decision/Internal Node, Leaf/Terminal Node, Branch/Sub-Tree, Parent/Child, Splitting, Pruning.</li>
              <li><strong>12 Assumptions:</strong> Binary Splits, Recursive Partitioning, Feature Independence, Homogeneity, Top-Down Greedy Approach, Categorical &amp; Numerical Features, Overfitting, Impurity Measures, No Missing Values, Equal Importance of Features, No Outliers, Sensitivity to Sample Size.</li>
              <li><strong>Entropy &amp; Information Gain:</strong> Entropy measures impurity/disorder (<code>0</code> = pure leaf, <code>1</code> = 50/50 split). Choose the split with the <strong>highest Information Gain</strong>. Prevent overfitting via <strong>stopping criteria</strong> and <strong>pruning</strong>.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: "Part III — Unsupervised Learning, K-Means, ANNs, Deep Learning & CNNs",
      badge: "20 Official MCQs",
      sections: [
        {
          heading: "Unsupervised Learning & K-Means Clustering (Chapter 9)",
          html: `
            <ul>
              <li><strong>3 Unsupervised Tasks (<code>X</code> only, no labels <code>y</code>):</strong> <strong>Clustering</strong> (group similar instances) · <strong>Anomaly Detection</strong> (flag unusual/defective items) · <strong>Density Estimation</strong> (estimate PDF; low-density regions = anomalies).</li>
              <li><strong>K-Means (Lloyd–Forgy algorithm, 1957/1965):</strong> Partitional clustering requiring predefined <code>K</code>. Pros: simple, fast, scalable, converges. Cons: must specify <code>K</code>, sensitive to initial centroids, sensitive to outliers/non-spherical clusters.</li>
            </ul>
          `
        },
        {
          heading: "Artificial Neural Networks, Perceptrons & Backpropagation (Chapter 10)",
          html: `
            <ul>
              <li><strong>McCulloch &amp; Pitts (1943):</strong> First binary artificial neuron model (propositional logic).</li>
              <li><strong>Perceptron (Frank Rosenblatt, 1957):</strong> Based on a <strong>Threshold Logic Unit (TLU / LTU)</strong> computing <code>z = xᵀw</code> then applying a step function (Heaviside or Sign). Includes input neurons, a <strong>bias neuron (<code>x₀ = 1</code>)</strong>, and fully connected (dense) layers.</li>
              <li><strong>Linear Perceptron Training Rule:</strong> Gradient descent on squared error yields the <strong>LMS / Delta / Widrow–Hoff / Adaline rule</strong>.</li>
              <li><strong>Backpropagation (Rumelhart, Williams &amp; Hinton, 1986):</strong> Trains multi-layer networks (MLPs) by forward-propagating inputs, computing output error, backpropagating deltas layer by layer, and updating weights.</li>
            </ul>
          `
        },
        {
          heading: "Deep Learning Primitives, Architectures, Tensors & CNNs",
          html: `
            <ul>
              <li><strong>3 Deep Learning Primitives:</strong> <strong>Fully Connected (Dense)</strong> (no spatial/sequence structure) · <strong>Convolutional (CNN)</strong> (spatial structure like <code>32×32×3</code> images) · <strong>Recurrent (RNN)</strong> (sequential data like text/language).</li>
              <li><strong>Landmark Architectures:</strong> <strong>LeNet (1988)</strong> OCR · <strong>AlexNet (2012)</strong> won ILSVRC using GPUs (8 layers) · <strong>ResNet (2015)</strong> up to 130 layers using <strong>bypass/skip connections</strong> to solve <strong>vanishing gradients</strong> · <strong>Neural Captioning</strong> &amp; <strong>Google-NMT</strong> (stacked LSTMs, end-to-end training).</li>
              <li><strong>Tensors:</strong> Immutable multi-dimensional arrays with uniform <code>dtype</code> — Rank 0 Scalar <code>[]</code>, Rank 1 Vector <code>[3]</code>, Rank 2 Matrix <code>[3,2]</code>, Rank 3 <code>[3,2,5]</code>, Rank 4 <code>[3,2,4,5]</code>.</li>
              <li><strong>CNNs:</strong> Exploit local spatial covariance via <strong>Local Receptive Fields</strong>, <strong>Convolutional Kernels (Filters)</strong> with weight sharing, <strong>Stride (S)</strong>, <strong>Padding (P)</strong>, and <strong>Pooling Layers</strong> (Max/Min/Average pooling). Classic stack: <code>Input → Conv → Pool → Conv → Pool → FC → Output</code>.</li>
            </ul>
          `
        }
      ]
    }
  ],

  algorithms: [
    {
      title: "1. CRISP-DM Process (6 Steps — Part I)",
      steps: [
        "Business Understanding: define project objectives and business requirements.",
        "Data Understanding: collect initial data, explore distributions, identify quality issues.",
        "Data Preparation: clean missing values, handle outliers, select/engineer features.",
        "Modeling: select and train suitable ML algorithms and tune parameters.",
        "Evaluation: assess model performance against business goals before deployment.",
        "Deployment: launch model to production, monitor, and maintain."
      ]
    },
    {
      title: "2. Standard K-Nearest Neighbors (KNN) Algorithm (5 Steps — Part II)",
      steps: [
        "Choose the number of neighbors k and a distance metric (e.g., Euclidean or Manhattan).",
        "Compute the distance between the query point P and every training instance.",
        "Sort all training instances by distance in ascending order and select the k nearest neighbors.",
        "Count the frequency of each class label among the k selected neighbors.",
        "Assign the query point P to the majority class."
      ]
    },
    {
      title: "3. Weighted k-NN Algorithm (7 Steps — Part II)",
      steps: [
        "Choose k and compute distances dᵢ from query point P to all training instances.",
        "Select the k nearest neighbors with distances d₁, d₂, ..., dₖ.",
        "Compute inverse distance weight for each neighbor: invᵢ = 1 / dᵢ.",
        "Compute total sum of inverse distances: S = Σ (1 / dᵢ).",
        "Normalize each neighbor's weight: wᵢ = (1 / dᵢ) / S.",
        "Sum the normalized weights for each class.",
        "Assign query point P to the class with the largest total weight."
      ]
    },
    {
      title: "4. Gradient Descent Algorithm (4 Steps — Part II)",
      steps: [
        "Choose a learning rate α (step size).",
        "Initialize parameters θ₀, θ₁ (e.g., random or given starting values).",
        "Simultaneously update θ₀ and θ₁ in the negative gradient direction using OLD parameter values: θⱼ := θⱼ − α · ∂J/∂θⱼ.",
        "Repeat Step 3 until convergence (minimum of cost function reached)."
      ]
    },
    {
      title: "5. Linear SVM Augmented Hyperplane Algorithm (6 Steps — Part II)",
      steps: [
        "Identify the Support Vectors s₁, s₂, ..., sₖ (boundary points from both classes).",
        "Augment each support vector with a bias entry 1: s̃ᵢ = [sᵢ; 1].",
        "Set up the linear system: Σⱼ αⱼ (s̃ⱼ · s̃ᵢ) = yᵢ for each support vector i (where yᵢ ∈ {+1, −1}).",
        "Solve the linear equations to find the multipliers α₁, ..., αₖ.",
        "Compute the augmented weight vector: w̃ = Σᵢ αᵢ s̃ᵢ.",
        "Extract weight vector w and bias b from w̃ = [w; b]; hyperplane is wᵀx + b = 0."
      ]
    },
    {
      title: "6. Decision Tree Construction Algorithm (4 Steps — Part II)",
      steps: [
        "Start at the root node containing the entire training dataset.",
        "Select the best attribute to split on using an impurity metric (highest Information Gain / lowest Entropy or Gini).",
        "Partition the dataset into child subsets (branches) based on the chosen attribute's values.",
        "Recursively repeat Steps 2–3 on each child node until nodes are pure (leaf nodes) or stopping criteria are met; prune to avoid overfitting."
      ]
    },
    {
      title: "7. K-Means Clustering Algorithm (5 Steps — Part III)",
      steps: [
        "Specify the number of clusters K.",
        "Initialize K centroids (randomly or using given initial centers).",
        "Assignment Step: compute distance from each data point to every centroid and assign each point to the nearest centroid.",
        "Update Step: recalculate each centroid as the mean of all points currently assigned to its cluster.",
        "Repeat Steps 3–4 until centroids stop changing (convergence)."
      ]
    },
    {
      title: "8. Batch & Online Perceptron Training Algorithms (Part III)",
      steps: [
        "Initialize weights w randomly (or given values) and learning rate α.",
        "For each training instance x, compute weighted sum z = xᵀw and apply step function to get output ŷ.",
        "Compute error e = (desired − output).",
        "Update weights: w_new = w_old + α · (desired − output) · x (Online updates after every instance; Batch accumulates updates over the whole epoch).",
        "Repeat until all instances are classified correctly or max epochs reached."
      ]
    },
    {
      title: "9. Backpropagation Neural Network (BPN) Algorithm (6 Steps — Part III)",
      steps: [
        "Initialize all network weights and biases to small random values.",
        "Forward Propagation: feed input through hidden layers to compute activations and final output ŷ.",
        "Compute Output Error: compare predicted output ŷ with target y (e.g., MSE loss).",
        "Backpropagate Error (Deltas): propagate error gradients backward from output layer to hidden layers using the chain rule.",
        "Update Weights: adjust each weight along the negative gradient scaled by learning rate η.",
        "Repeat Steps 2–5 over training epochs until error converges below threshold."
      ]
    }
  ],

  formulas: [
    { name: "CNN Output Size (CS Group Photo ★)", expr: "New Size = ((N + 2P − F) / S) + 1", note: "N = image size, P = padding, F = filter size, S = stride. Max pooling 2×2 (S=2, P=0) halves H & W." },
    { name: "RMSE & MAE (Part I)", expr: "RMSE = √( (1/m) Σ(h(xⁱ) − yⁱ)² )   |   MAE = (1/m) Σ|h(xⁱ) − yⁱ|", note: "RMSE is default (penalizes large errors); MAE is robust to outliers." },
    { name: "Euclidean Distance (Part II & III)", expr: "d(p, q) = √( Σ (pⱼ − qⱼ)² )", note: "Used in KNN, Weighted k-NN, and 2D K-Means clustering." },
    { name: "Weighted k-NN Normalized Weight (Part II)", expr: "wᵢ = (1 / dᵢ) / Σ(1 / dⱼ)", note: "Sum wᵢ per class; pick class with maximum total weight." },
    { name: "Simple Linear Regression (Part II)", expr: "y = a + bx  |  b = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)  |  a = (Σy − bΣx)/n", note: "Least-squares slope b and intercept a." },
    { name: "Gradient Descent Update (Part II)", expr: "θ₀ := θ₀ − (α/m) Σ(h(xⁱ)−yⁱ)   |   θ₁ := θ₁ − (α/m) Σ(h(xⁱ)−yⁱ)xⁱ", note: "Must update θ₀ and θ₁ simultaneously using OLD values." },
    { name: "Precision, Recall & F₁ Score (Part II)", expr: "P = TP/(TP+FP)  |  R = TP/(TP+FN)  |  F₁ = 2PR/(P+R)", note: "Harmonic mean F₁ heavily penalizes low Precision or low Recall." },
    { name: "Multiclass OvO Classifier Count (Part II)", expr: "Classifiers = N × (N − 1) / 2", note: "For MNIST (N=10): 10×9/2 = 45 classifiers. Default for SVMs." },
    { name: "SVM Augmented Hyperplane (Part II)", expr: "Σⱼ αⱼ (s̃ⱼ · s̃ᵢ) = yᵢ   →   w̃ = Σᵢ αᵢ s̃ᵢ = [w; b]", note: "Augment each support vector with 1: s̃ᵢ = [sᵢ; 1]." },
    { name: "Entropy & Information Gain (Part II)", expr: "E(S) = −p₊log₂(p₊) − p₋log₂(p₋)   |   IG(Y,X) = E(Y) − E(Y|X)", note: "Pure node has Entropy = 0; choose attribute with highest IG." },
    { name: "Perceptron Update & Delta Rule (Part III)", expr: "w_new = w_old + α(desired − output)·x   |   δᵢ = yᵢ − wᵀxᵢ", note: "TLU output: z = xᵀw compared against threshold / step function." },
    { name: "Sigmoid & Derivative (Part III)", expr: "σ(z) = 1 / (1 + e⁻ᶻ)   |   σ'(z) = σ(z)(1 − σ(z))", note: "Used in Backpropagation neural networks." }
  ],

  problems: [
    {
      title: "1. CNN Convolution + Max Pooling Size (CS Group Picture 2 ★)",
      tag: "Guaranteed Style ★",
      body: `
        <p><strong>Given:</strong> Image <code>256 × 256 × 3</code>; Conv1 with <code>S = 1, P = 0</code>, <code>3 filters</code> of size <code>F = 3</code>; then <code>2 × 2</code> Max Pooling.</p>
        <ol>
          <li><strong>After Conv1:</strong> <code>((256 + 0 − 3) / 1) + 1 = 254</code>, depth = 3 filters → <strong><code>254 × 254 × 3</code></strong>.</li>
          <li><strong>After 2×2 Max Pooling (S=2, P=0):</strong> <code>254 / 2 = 127</code>, depth = 3 → <strong><code>127 × 127 × 3</code></strong>.</li>
        </ol>
      `
    },
    {
      title: "2. Standard KNN & Weighted k-NN (Part II — Student Performance)",
      tag: "Part II Book",
      body: `
        <ul>
          <li><strong>Standard KNN:</strong> Query <code>(6.1, 40, 5)</code>, <code>k = 3</code> → 3 nearest are Inst 7 (<code>d=2.02</code>), Inst 4 (<code>d=5.00</code>), Inst 5 (<code>d=10.06</code>) → Majority = <strong>Fail</strong>.</li>
          <li><strong>15-Point 2D KNN:</strong> Query <code>P=(5,7)</code>, <code>k = 3</code> → nearest are A12 (<code>1.41, C1</code>), A4 (<code>2.23, C2</code>), A5 (<code>2.23, C1</code>) → Majority = <strong>C1</strong>.</li>
          <li><strong>Weighted k-NN:</strong> Query <code>(7.6, 60, 8)</code>, <code>k = 3</code> → Inst 5 (<code>10.8264</code>, Fail), Inst 6 (<code>12.0565</code>, Pass), Inst 4 (<code>15.3805</code>, Fail).<br/>
            <code>S = 1/10.8264 + 1/12.0565 + 1/15.3805 = 0.24033</code>.<br/>
            Fail weight = <code>0.3843 + 0.2706 = 0.6549</code> vs. Pass weight = <code>0.3451</code> → <strong>Fail</strong>.
          </li>
        </ul>
      `
    },
    {
      title: "3. Simple Linear Regression & Gradient Descent Iteration 1 (Part II)",
      tag: "Part II Book",
      body: `
        <ul>
          <li><strong>Linear Regression:</strong> Points <code>(2,3), (4,7), (6,5), (8,10)</code> (<code>n=4</code>) → <code>Σx=20, Σy=25, Σx²=120, Σxy=144</code> → <code>b = (4(144)−500)/(4(120)−400) = 76/80 = 0.95</code>, <code>a = (25 − 0.95×20)/4 = 1.5</code> → <strong><code>y = 1.5 + 0.95x</code></strong>.</li>
          <li><strong>Gradient Descent (Iter 1):</strong> <code>θ₀=1, θ₁=3, α=0.002, m=8</code>, <code>Σ(h−y)=28</code>, <code>Σ(h−y)x=2095</code> → <code>θ₀ = 1 − (0.002/8)(28) = 0.993</code> · <code>θ₁ = 3 − (0.002/8)(2095) = 2.48</code>.</li>
        </ul>
      `
    },
    {
      title: "4. Confusion Matrix Metrics (Part II — MNIST 5-Detector)",
      tag: "Part II Book",
      body: `
        <p><strong>Given:</strong> <code>TN = 53,057</code>, <code>FP = 1,522</code>, <code>FN = 1,325</code>, <code>TP = 4,096</code>.</p>
        <ul>
          <li><strong>Precision</strong> = <code>4096 / (4096 + 1522) = 72.91%</code></li>
          <li><strong>Recall</strong> = <code>4096 / (4096 + 1325) = 75.56%</code></li>
          <li><strong>F₁ Score</strong> = <code>2 × (0.7291 × 0.7556) / (0.7291 + 0.7556) = 74.21%</code></li>
        </ul>
      `
    },
    {
      title: "5. Linear & Non-Linear SVM Hyperplane (Part II)",
      tag: "Part II Book",
      body: `
        <ul>
          <li><strong>Linear SVM:</strong> SVs <code>s₁=(1,0)ᵀ</code> (<code>−1</code>), <code>s₂=(3,1)ᵀ</code> (<code>+1</code>), <code>s₃=(3,−1)ᵀ</code> (<code>+1</code>). Augment with <code>1</code>, solve <code>Σ αⱼ(s̃ⱼ·s̃ᵢ)=yᵢ</code> → <code>α₁=−3.5, α₂=α₃=0.75</code> → <code>w̃ = (1, 0, −2)ᵀ</code> → <strong><code>w=(1,0)ᵀ, b=−2</code></strong> (vertical line <code>x₁ = 2</code>).</li>
          <li><strong>Non-Linear SVM:</strong> Apply <code>Φ(x)</code> to map Blue inner square vs. Red outer diamond → Red SVs <code>(8,10)ᵀ, (10,8)ᵀ</code> &amp; Blue SV <code>(1,1)ᵀ</code> → <code>α₁=α₂=0.0859, α₃=−1.4219</code> → <strong><code>w=(1,1)ᵀ, b=−10</code></strong>.</li>
        </ul>
      `
    },
    {
      title: "6. Decision Tree Entropy & Information Gain (Part II — Play Tennis & Gym)",
      tag: "Part II Book",
      body: `
        <ul>
          <li><strong>Gym Attendance (30 samples):</strong> <code>E(Parent) = 0.99</code>; <code>IG(Energy) = 0.37</code> vs. <code>IG(Motivation) = 0.13</code> → Split on <strong>Energy</strong> at root.</li>
          <li><strong>Play Tennis (14 samples: 9 Yes, 5 No):</strong> <code>H(S) = 0.940</code>. <code>IG(Outlook)=0.247</code> &gt; <code>IG(Humidity)=0.151</code> &gt; <code>IG(Wind)=0.048</code> &gt; <code>IG(Temp)=0.030</code>.<br/>
            <strong>Final Tree:</strong> Root = <strong>Outlook</strong> → <em>Overcast:</em> Yes · <em>Sunny:</em> check <strong>Humidity</strong> (High → No, Normal → Yes) · <em>Rainy:</em> check <strong>Wind</strong> (Weak → Yes, Strong → No).
          </li>
        </ul>
      `
    },
    {
      title: "7. K-Means Clustering — 1D & 2D (Part III)",
      tag: "Part III Book",
      body: `
        <ul>
          <li><strong>1D K-Means (K=2, 19 visitor ages):</strong> Initial <code>c₁=16, c₂=22</code> → 4 iterations → converges to <code>c₁=19.50</code> (<code>15–28</code>) and <code>c₂=47.89</code> (<code>35–65</code>).</li>
          <li><strong>2D K-Means (K=2, 7 individuals):</strong> Initial <code>m₁=(1,1), m₂=(5,7)</code> → 3 iterations of Euclidean distances → converges to Cluster 1 <code>{1, 2}</code> with <code>C₁=(1.25, 1.5)</code> and Cluster 2 <code>{3, 4, 5, 6, 7}</code> with <code>C₂=(3.9, 5.1)</code>.</li>
        </ul>
      `
    },
    {
      title: "8. Perceptron Weight Update & CNN Patch / Max Pooling (Part III)",
      tag: "Part III Book",
      body: `
        <ul>
          <li><strong>Perceptron Update:</strong> <code>x=(1, 0, 1)</code>, <code>w=(0.5, 0.2, 0.8)</code>, threshold <code>1.2</code>, desired <code>0</code>, <code>α=1</code> → <code>z = 0.5(1)+0.2(0)+0.8(1) = 1.3 &gt; 1.2 ⇒ output = 1</code>. Error = <code>0 − 1 = −1</code> → <strong><code>w_new = (−0.5, 0.2, −0.2)</code></strong>.</li>
          <li><strong>Max Pooling (2×2, Stride 2):</strong> Take max in each non-overlapping 2×2 block (e.g., 4×4 input → 2×2 output <code>[[6, 8], [3, 4]]</code>).</li>
        </ul>
      `
    }
  ]
};
