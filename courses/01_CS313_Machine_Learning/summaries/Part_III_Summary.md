# CS313 Machine Learning — Part III Exam Study Guide

> **Exam Focus:** 50 Marks = **25 Marks Theory MCQs** + **25 Marks Essay & Numerical Problems** (stating algorithms step-by-step, solving K-Means / Perceptron / CNN problems, comparisons, and definitions). **No programming/code writing.**

---

## Table of Contents
1. [Chapter 9: Unsupervised Learning Techniques & K-Means Clustering](#1-chapter-9-unsupervised-learning-techniques--k-means-clustering)
2. [Chapter 10: Artificial Neural Networks, Perceptrons & Backpropagation](#2-chapter-10-artificial-neural-networks-perceptrons--backpropagation)
3. [Introduction to Deep Learning, Primitives & Landmark Architectures](#3-introduction-to-deep-learning-primitives--landmark-architectures)
4. [Tensors & Matrix/Shape Concepts](#4-tensors--matrixshape-concepts)
5. [Convolutional Neural Networks (CNNs)](#5-convolutional-neural-networks-cnns)
6. [Complete Worked Numerical Problems](#6-complete-worked-numerical-problems)
7. [Formula & Algorithm Quick-Reference Sheet](#7-formula--algorithm-quick-reference-sheet)
8. [Official 20 MCQ Practice Bank — Verified Answer Key & Explanations](#8-official-20-mcq-practice-bank--verified-answer-key--explanations)

---

## 1. Chapter 9: Unsupervised Learning Techniques & K-Means Clustering

### 1.1 Supervised vs. Unsupervised Learning
- In **unsupervised learning**, we have **input features $X$ only**, without target labels $y$.
- Most real-world data is unlabeled.
- **Yann LeCun's Cake Analogy:** *"If intelligence was a cake, unsupervised learning would be the cake, supervised learning would be the icing on the cake, and reinforcement learning would be the cherry on the cake."*
- **Manufacturing Example (Why Unsupervised Learning Matters):**
  - Taking automatic photos on a production line generates thousands of images per day with no labels.
  - Manually labeling every image as `"defective"` or `"normal"` is **slow, costly, and tedious**, resulting in a small labeled dataset and poor classifier performance.
  - Whenever products change, manual labeling must restart from scratch. Unsupervised learning exploits the abundant unlabeled data directly.

### 1.2 Core Unsupervised Learning Tasks

| Task | Objective | Key Applications |
| :--- | :--- | :--- |
| **Clustering** | Group similar instances together into distinct clusters. | Data analysis, customer segmentation, recommender systems, search engines, image segmentation, semi-supervised learning, dimensionality reduction. |
| **Anomaly Detection** | Learn what "normal" data looks like and detect abnormal/unusual instances. | Detecting defective items on a production line, spotting new trends in time series. |
| **Density Estimation** | Estimate the **Probability Density Function (PDF)** of the random process that generated the dataset. | Anomaly detection (instances in **very low-density regions** are likely anomalies), data analysis, visualization. |

### 1.3 K-Means Clustering
- **History:** Proposed by **Stuart Lloyd** at Bell Labs in **1957** (for pulse-code modulation; published externally in 1982 as *"Least square quantization in PCM"*). Independently published by **Edward W. Forgy** in **1965**, so K-Means is also called the **Lloyd-Forgy algorithm**.
- **Characteristics:**
  - **Partitional** clustering approach.
  - Number of clusters **$K$** must be specified in advance.
  - Each cluster is represented by a **centroid** (center point / mean of points in that cluster).
  - Each point is assigned to the cluster with the **closest centroid**.

#### Distance Measures Used in K-Means
- **1D Distance (Absolute / Manhattan):**
  $$d(x_i, c_k) = |x_i - c_k|$$
- **Multi-Dimensional (2D / $n$D) Euclidean Distance:**
  $$d(\mathbf{x}, \mathbf{c}) = \sqrt{\sum_{j=1}^{n} (x_j - c_j)^2} \quad \text{(in 2D: } \sqrt{(x_1 - c_1)^2 + (x_2 - c_2)^2}\text{)}$$

#### Step-by-Step K-Means Algorithm (Exam Essay Format)
**Compact Pseudocode Form:**
1. **Select $K$ points** as the initial centroids.
2. **Repeat:**
   - **Form $K$ clusters** by assigning every data point to its closest centroid (minimum distance).
   - **Recompute the centroid** of each cluster (the arithmetic mean of all points assigned to that cluster).
3. **Until** the centroids (or cluster assignments) **do not change**.

**Detailed Tabular Procedure (as taught in lectures):**
1. Design the distance table listing all data points and initial centroids $C_1, C_2, \dots, C_K$.
2. Compute the distance between every data point and $C_1$ (using $|X_i - C_1|$ in 1D or Euclidean distance in $n$D).
3. Compute the distance between every data point and $C_2$ (and any remaining centroids).
4. Determine the **nearest cluster** (smallest distance) for each data point.
5. **Update each centroid location** by computing the mean of the points assigned to each cluster.
6. **Repeat** steps 2–5 until convergence (no change in cluster assignments/centroids).

#### Pros and Cons of K-Means

| Advantages (Pros) | Disadvantages (Cons) |
| :--- | :--- |
| 1. Relatively **simple to implement**. | 1. Must **choose $K$ manually**. |
| 2. **Scales well** to large datasets. | 2. **Dependent on initial centroid values** (often run multiple times with different starting points). |
| 3. **Guarantees convergence**. | 3. **Scaling issues with high number of dimensions** (curse of dimensionality). |
| 4. **Easily adapts** to new examples. | |

---

## 2. Chapter 10: Artificial Neural Networks, Perceptrons & Backpropagation

### 2.1 From Biological to Artificial Neurons
- **Artificial Neural Networks (ANNs)** are at the core of Deep Learning — versatile, powerful, and scalable (image classification like Google Images, speech recognition like Siri, video recommendations like YouTube, game playing like DeepMind's AlphaZero).
- **Biological Neurons:**
  - Receive short electrical impulses (**signals**) from other neurons via **synapses**.
  - When a neuron receives enough signals within a few milliseconds, it fires its own signal.
  - Biological neural networks (BNNs) are often organized in consecutive layers.
- **First Artificial Neuron (1943):**
  - Introduced by neurophysiologist **Warren McCulloch** and mathematician **Walter Pitts** in *"A Logical Calculus of Ideas Immanent in Nervous Activity"*.
  - Had one or more **binary (on/off)** inputs and one **binary** output; activated when more than a certain number of inputs were active.
  - Proved that networks of artificial neurons can compute **any logical proposition** (e.g., identity, AND, OR, NOT).

### 2.2 The Perceptron (1957 — Frank Rosenblatt)
- Invented by **Frank Rosenblatt** in **1957**; one of the simplest ANN architectures.
- Based on an artificial neuron called a **Threshold Logic Unit (TLU)** or **Linear Threshold Unit (LTU)**:
  - Inputs and outputs are **numbers** (not just binary on/off), and each input connection has a **weight** $w_i$.
  - Computes a **weighted sum** (pre-activation):
    $$z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n = \mathbf{x}^T \mathbf{w}$$
  - Applies a **step function** to $z$:
    $$h_{\mathbf{w}}(\mathbf{x}) = \text{step}(z)$$

#### Common Step Functions in Perceptrons (Equation 10-1)
- **Heaviside Step Function** (most common):
  $$\text{heaviside}(z) = \begin{cases} 0 & \text{if } z < 0 \\ 1 & \text{if } z \ge 0 \end{cases}$$
- **Sign Function:**
  $$\text{sgn}(z) = \begin{cases} -1 & \text{if } z < 0 \\ 0 & \text{if } z = 0 \\ +1 & \text{if } z > 0 \end{cases}$$

#### Perceptron Layer Terminology
- **Input Neurons (Passthrough Neurons):** Output whatever input value they are fed; collectively form the **input layer**.
- **Bias Neuron:** A special neuron that **always outputs $x_0 = 1$**, providing a constant offset so the decision boundary/threshold can shift flexibly without passing through the origin.
- **Fully Connected Layer (Dense Layer):** Every neuron in the layer is connected to every neuron in the previous layer.
- **Multioutput Classifier:** A Perceptron with multiple output TLUs (e.g., 2 inputs and 3 outputs) can classify instances simultaneously into multiple binary classes.

### 2.3 Perceptron Training Rules

#### A. Supervised Threshold Perceptron Update Rule
If the output is incorrect, weights are updated by:
$$w_{\text{new}} = w_{\text{old}} + \alpha \, (\text{desired} - \text{output}) \times \text{input}$$
where $\alpha$ is the **learning rate**.

#### B. Linear Perceptron & Gradient Descent Derivation
- **Model:** $\text{Out}(\mathbf{x}) = \mathbf{w}^T \mathbf{x}$
- **Loss Function (Sum of Squared Residuals):**
  $$E = \sum_{k=1}^{R} \left(y_k - \mathbf{w}^T \mathbf{x}_k\right)^2$$
- **Error (Residual) for sample $k$:** $\delta_k = y_k - \mathbf{w}^T \mathbf{x}_k$
- **Gradient Descent Update:** $w_j \leftarrow w_j - \eta \frac{\partial E}{\partial w_j}$
- **Partial Derivative:**
  $$\frac{\partial E}{\partial w_j} = -2 \sum_{k=1}^{R} \delta_k x_{kj}$$
- **Resulting Update Rule:**
  $$w_j \leftarrow w_j + 2\eta \sum_{k=1}^{R} \delta_k x_{kj} \quad \xrightarrow{\text{absorb } 2 \text{ into } \eta} \quad w_j \leftarrow w_j + \eta \sum_{k=1}^{R} \delta_k x_{kj}$$
- **Many Names for This Rule:** **LMS (Least Mean Squares) Rule**, **Delta Rule**, **Widrow-Hoff Rule**, **Adaline Rule**, and **Classical Conditioning**.

#### Step-by-Step Batch Perceptron Algorithm (Exam Essay Format)
1. Randomly initialize weights $w_1, w_2, \dots, w_m$.
2. Prepare the dataset (append `1`s to the inputs for the bias term if you do not want the decision boundary to pass through the origin).
3. For each training sample $i = 1$ to $R$, compute the error:
   $$\delta_i := y_i - \mathbf{w}^T \mathbf{x}_i$$
4. For each weight $j = 1$ to $m$, update:
   $$w_j \leftarrow w_j + \eta \sum_{i=1}^{R} \delta_i x_{ij}$$
5. If $\sum_{i=1}^{R} \delta_i^2$ stops improving, **stop**; otherwise loop back to Step 3.

#### Online / Streaming Perceptron Algorithm (Voluminous / Fast-Arriving Data)
When input-output pairs $(\mathbf{x}, y)$ arrive rapidly in a stream, do not store old samples — update immediately:
1. Observe $(\mathbf{x}, y)$.
2. Compute $\delta \leftarrow y - \mathbf{w}^T \mathbf{x}$.
3. For all $j$: $w_j \leftarrow w_j + \eta \, \delta \, x_j$.

### 2.4 Backpropagation Neural Network (BPN)
- **Discovery:** Discovered by **Rumelhart, Williams & Hinton in 1986**.
- **Definition:** Backpropagation ("backward propagation of errors") is a **supervised learning algorithm** for multi-layer ANNs that uses **gradient descent** (or the delta rule) to minimize the cost function (e.g., Mean Squared Error) by propagating errors backward from the output layer through all hidden layers to fine-tune weights.
- **Key Functions Used in BPN:**
  - **Sigmoid Activation Function:** $\sigma(z) = \frac{1}{1 + e^{-z}}$, with derivative $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
  - **Mean Squared Error (MSE):** $\text{MSE} = \frac{1}{2N} \sum (\hat{y} - y)^2$.

#### Step-by-Step Backpropagation Algorithm (Exam Essay Format)
1. **Initialize Network:** Randomly initialize all weights (for hidden and output layers) and set hyperparameters (learning rate $\eta$, number of iterations, layer sizes).
2. **Forward Propagation:** Feed the training inputs forward through the hidden layer(s) to the output layer using weighted sums ($Z = XW$) and activation functions ($A = \sigma(Z)$) to compute the predicted output.
3. **Calculate Error:** Compare the predicted output against the actual target label (class label or continuous value) to compute the error/loss (e.g., MSE).
4. **Backward Propagation of Error:** Spread the error backward from the output layer to every hidden layer using the **chain rule / delta rule / gradient descent**:
   - Output layer delta: $\delta_{\text{out}} = (A_{\text{out}} - y) \odot A_{\text{out}}(1 - A_{\text{out}})$
   - Hidden layer delta: $\delta_{\text{hid}} = (\delta_{\text{out}} W_{\text{out}}^T) \odot A_{\text{hid}}(1 - A_{\text{hid}})$
5. **Update Weights:** Adjust all weights in the direction that reduces the error:
   $$W \leftarrow W - \eta \, \nabla W$$
6. **Repeat** Steps 2–5 iteratively until convergence or the maximum number of iterations is reached.

---

## 3. Introduction to Deep Learning, Primitives & Landmark Architectures

### 3.1 Why Deep Learning? ("Machine Learning Eats Computer Science")
- Traditional software systems rely on intricate, manually glued chains of classical algorithms (sorting, graph search, DB queries) that cannot adapt and require engineers to reconfigure — making them brittle.
- Machine learning / deep learning systems adapt by changing **training data**, shrink codebases, improve maintainability, and power translation, search engines, voice assistants (Siri, Alexa), robotics, pharmaceuticals, and energy.

### 3.2 Deep Learning Primitives (Foundational Layer Types)
Deep architectures are built by combining and recombining a small set of architectural building blocks (**primitives / layers**):

| Layer Primitive | Input Structure Assumed | Transformation | Key Property / Best Use Case |
| :--- | :--- | :--- | :--- |
| **Fully Connected (Dense) Layer** | **No structure** assumed in inputs. | Transforms a **list** of inputs into a **list** of outputs. | Any input can affect any output; many learnable parameters even for small inputs. |
| **Convolutional Layer** | **Spatial structure** (nearby pixels are spatially & semantically related). | Transforms **images into images** (feature maps) via local receptive fields. | Ideal for images, video, visual filters; e.g., input shape $(32, 32, 3)$ = $32 \times 32$ RGB image. |
| **Recurrent Neural Network (RNN) Layer** | **Sequential structure** (input evolves step by step). | Learns an update rule predicting the next state from all previous states. | Ideal for sequences, time series, and **language modeling** (predicting the next word from history). |

### 3.3 Landmark Deep Learning Architectures (Historical Milestones)

| Architecture | Year | Key Innovation / Milestone |
| :--- | :--- | :--- |
| **LeNet** | **1988** | First prominent "deep" convolutional architecture; built for **Optical Character Recognition (OCR)**. Ahead of its time — computational cost was too extreme for 1988 hardware. |
| **AlexNet** | **2012** | Modified LeNet (8 layers) trained on **GPUs**. Won **ILSVRC 2012** (ImageNet) with **half the error rate** of traditional hand-crafted feature methods (HOG, SIFT). Sparked the modern deep learning revolution in computer vision. |
| **ResNet** | **2015** | Won **ILSVRC 2015**; scaled up to **130 layers** deep. Solved the **vanishing gradients problem** (where signals shrink multiplicatively through many layers) by introducing **bypass (skip) connections**, allowing signals from deeper layers to pass through undiminished. |
| **Neural Captioning Model** | Modern | Combines CNN + RNN using **end-to-end training**, eliminating hand-crafted visual feature pipelines like SIFT that cannot be trained jointly with the caption generator. |
| **Google-NMT** | Modern | Google's Neural Machine Translation system; stacks **over a dozen LSTM layers** trained **end-to-end** on massive translation datasets. Cut the gap between human and machine translation by **up to 60%**. |
| **One-Shot Models** | Modern | Mentioned as another notable family of deep learning models for learning from very few examples. |

> **Key Exam Concept — End-to-End Training:** Allows a deep learning model to learn directly from raw inputs to final outputs in one unified optimization, **reducing reliance on separate, hand-crafted preprocessing or feature-engineering pipelines** (such as SIFT or HOG).

---

## 4. Tensors & Matrix/Shape Concepts

### 4.1 What is a Tensor?
- A **tensor** is a **multi-dimensional array** with a **uniform data type** (`dtype`).
- All tensors are **immutable** (like Python numbers and strings): you cannot modify a tensor's contents in place; you can only create a new one.
- **Tensor Ranks & Shapes:**

| Rank | Name | Example Shape | Indexing |
| :---: | :--- | :--- | :--- |
| **Rank 0** | Scalar | `[]` | None (single number, e.g., `4`) |
| **Rank 1** | Vector | `[3]` | 1 index: `(i)` |
| **Rank 2** | Matrix (most common in practice) | `[3, 2]` | 2 indices: `(i, j)` |
| **Rank 3** | 3-Axis Tensor (rectangular prism) | `[3, 2, 5]` or `(N, N, N)` | 3 indices: `(i, j, k)` |
| **Rank 4** | 4-Axis Tensor | `[3, 2, 4, 5]` | 4 indices (`axis 0` = 3, `axis -1` = 5) |

### 4.2 Core Matrix & Shape Operations (Conceptual Reference)
- **Identity Matrix:** Square matrix with `1`s on the main diagonal and `0`s elsewhere.
- **Diagonal Matrix:** Nonzero only along the diagonal (arbitrary values on the diagonal, `0`s elsewhere).
- **Matrix Transpose:** Flips a matrix over its diagonal (rows become columns, columns become rows).
- **Matrix Multiplication:** Standard linear-algebra product of two compatible matrices.
- **Reshape:** Changes the shape/view of the same underlying numbers in memory (e.g., turning a rank-1 vector into a rank-2 matrix or rank-3 tensor).
- **Expand Dimensions (`expand_dims`):** Adds an extra dimension of size `1` (increases tensor rank by 1, e.g., vector → row/column matrix).
- **Squeeze (`squeeze`):** Removes all dimensions of size `1` (e.g., row/column matrix → flat vector).

---

## 5. Convolutional Neural Networks (CNNs)

### 5.1 Why CNNs for Images?
- Images have **local spatial structure** (covariance): nearby pixels tend to vary together and are semantically related (e.g., all pixels of a table are brown).
- CNNs exploit this local structure efficiently for **images, video, and structured spatial data**.

### 5.2 Core CNN Vocabulary & Building Blocks
1. **Local Receptive Field:**
   - Borrowed from neuroscience (the patch of sensory/visual field that affects a neuron's firing).
   - In a CNN, each local receptive field is a small **patch of pixels** (e.g., $5 \times 5$ or $7 \times 7$) processed by a convolutional neuron.
2. **Convolutional Kernel (Filter):**
   - A **matrix of learnable weights** slid across the input image as a **sliding window**.
   - At each position, kernel weights are multiplied **element-wise** with the pixel values in the local receptive field, summed, and passed through a nonlinearity to produce one output value in the **feature map**.
   - The **same kernel** (weight sharing) is applied to every local receptive field in the image.
   - **Number of Filters:** One filter produces one output grid (feature map); using multiple filters produces multiple feature maps. A collection of filters forms a **convolutional layer**.
3. **Stride ($S$):**
   - Controls **how many steps/pixels** the local receptive field (sliding window) moves across the input at each step.
   - Increasing stride reduces overlap between receptive fields and shrinks the output spatial size.
4. **Padding ($P$):**
   - Number of border pixels (usually zeros) added around the input before sliding the kernel.
5. **Pooling Layers (Subsampling):**
   - Apply a **fixed (non-learnable) nonlinear transformation** over each local receptive patch to **reduce dimensionality** and **lower computational cost**.
   - **Max Pooling** (most popular): outputs the **maximum** value in each patch.
   - Other variants: **Min Pooling** and **Average Pooling**.
6. **Constructing a CNN ("Lego Stacking"):**
   - Stack alternating **Convolutional layers** and **Pooling (Subsampling) layers**, followed by **Fully Connected (Dense) layers** at the end for final classification/output:
     $$\text{Input} \rightarrow \text{Conv1} \rightarrow \text{Pool1} \rightarrow \text{Conv2} \rightarrow \text{Pool2} \rightarrow \text{FC (Hidden)} \rightarrow \text{Output}$$

### 5.3 CNN Output Spatial Dimension Formula (CRITICAL FOR EXAM!)
Given:
- Input spatial size = $N$ (width/height)
- Padding = $P$
- Filter (kernel) size = $F$
- Stride = $S$

$$\text{Output Size} = \frac{N + 2P - F}{S} + 1$$

---

## 6. Complete Worked Numerical Problems

### Problem 1: 1D K-Means Clustering (Website Visitor Ages, $K = 2$)
**Problem Statement:** Group $n = 19$ website visitors by age into $K = 2$ clusters using distance $|x_i - c_k|$:
$$\text{Ages: } 15, 15, 16, 19, 19, 20, 20, 21, 22, 28, 35, 40, 41, 42, 43, 44, 60, 61, 65$$
**Initial Centroids:** $c_1 = 16$, $c_2 = 22$.

**Step-by-Step Solution:**
- **Iteration 1 ($c_1 = 16,\ c_2 = 22$):**
  - Midpoint $= \frac{16 + 22}{2} = 19$.
  - Points assigned to **Cluster 1:** $\{15, 15, 16\}$ (3 points) — *Note: 19 is equidistant ($|19-16|=3, |19-22|=3$) and is placed in Cluster 2.*
  - Points assigned to **Cluster 2:** $\{19, 19, 20, 20, 21, 22, 28, 35, 40, 41, 42, 43, 44, 60, 61, 65\}$ (16 points).
  - **Update Centroids:**
    $$c_1 = \frac{15 + 15 + 16}{3} = \frac{46}{3} = 15.33$$
    $$c_2 = \frac{19+19+20+20+21+22+28+35+40+41+42+43+44+60+61+65}{16} = \frac{580}{16} = 36.25$$

- **Iteration 2 ($c_1 = 15.33,\ c_2 = 36.25$):**
  - Midpoint $= \frac{15.33 + 36.25}{2} = 25.79$.
  - **Cluster 1 ($\le 25.79$):** $\{15, 15, 16, 19, 19, 20, 20, 21, 22\}$ (9 points) $\implies c_1 = \frac{167}{9} = 18.56$.
  - **Cluster 2 ($> 25.79$):** $\{28, 35, 40, 41, 42, 43, 44, 60, 61, 65\}$ (10 points) $\implies c_2 = \frac{459}{10} = 45.90$.

- **Iteration 3 ($c_1 = 18.56,\ c_2 = 45.90$):**
  - Midpoint $= \frac{18.56 + 45.90}{2} = 32.23$.
  - **Cluster 1 ($\le 32.23$):** $\{15, 15, 16, 19, 19, 20, 20, 21, 22, 28\}$ (10 points) $\implies c_1 = \frac{195}{10} = 19.50$.
  - **Cluster 2 ($> 32.23$):** $\{35, 40, 41, 42, 43, 44, 60, 61, 65\}$ (9 points) $\implies c_2 = \frac{431}{9} = 47.89$.

- **Iteration 4 ($c_1 = 19.50,\ c_2 = 47.89$):**
  - Midpoint $= \frac{19.50 + 47.89}{2} = 33.70$.
  - **Cluster 1:** $\{15\text{–}28\} \implies c_1 = 19.50$.
  - **Cluster 2:** $\{35\text{–}65\} \implies c_2 = 47.89$.
  - **No change between Iteration 3 and Iteration 4 → Algorithm converges!**

| Iteration | Centroid 1 ($C_1$) | Centroid 2 ($C_2$) |
| :---: | :---: | :---: |
| Initial | 16.00 | 22.00 |
| 1 | 15.33 | 36.25 |
| 2 | 18.56 | 45.90 |
| 3 | 19.50 | 47.89 |
| 4 (Converged) | **19.50** | **47.89** |

**Final Result:** Two age groups: **15–28** and **35–65**.

---

### Problem 2: 2D K-Means Clustering (7 Individuals, $K = 2$)
**Problem Statement:** Cluster the following 7 individuals into $K = 2$ groups using Euclidean distance:

| Individual | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Variable 1 ($x$)** | 1.0 | 1.5 | 3.0 | 5.0 | 3.5 | 4.5 | 3.5 |
| **Variable 2 ($y$)** | 1.0 | 2.0 | 4.0 | 7.0 | 5.0 | 5.0 | 4.5 |

**Step 1 (Initialization):** Choose Individual 1 as $m_1 = (1.0, 1.0)$ and Individual 4 as $m_2 = (5.0, 7.0)$.

**Step 2 (Iteration 1 — Distances to $m_1=(1,1)$ and $m_2=(5,7)$):**

| Ind | Point $(x,y)$ | Distance to $C_1=(1,1)$ | Distance to $C_2=(5,7)$ | Nearest Cluster |
| :---: | :---: | :---: | :---: | :---: |
| 1 | $(1, 1)$ | $\sqrt{(1-1)^2+(1-1)^2} = \mathbf{0.00}$ | $\sqrt{(5-1)^2+(7-1)^2} = 7.21$ | **1** |
| 2 | $(1.5, 2)$ | $\sqrt{(1-1.5)^2+(1-2)^2} = \mathbf{1.12}$ | $\sqrt{(5-1.5)^2+(7-2)^2} = 6.10$ | **1** |
| 3 | $(3, 4)$ | $\sqrt{(1-3)^2+(1-4)^2} = \mathbf{3.61}$ | $\sqrt{(5-3)^2+(7-4)^2} = 3.61$ | **1** (tie) |
| 4 | $(5, 7)$ | $\sqrt{(1-5)^2+(1-7)^2} = 7.21$ | $\sqrt{(5-5)^2+(7-7)^2} = \mathbf{0.00}$ | **2** |
| 5 | $(3.5, 5)$ | $\sqrt{(1-3.5)^2+(1-5)^2} = 4.72$ | $\sqrt{(5-3.5)^2+(7-5)^2} = \mathbf{2.50}$ | **2** |
| 6 | $(4.5, 5)$ | $\sqrt{(1-4.5)^2+(1-5)^2} = 5.31$ | $\sqrt{(5-4.5)^2+(7-5)^2} = \mathbf{2.06}$ | **2** |
| 7 | $(3.5, 4.5)$ | $\sqrt{(1-3.5)^2+(1-4.5)^2} = 4.30$ | $\sqrt{(5-3.5)^2+(7-4.5)^2} = \mathbf{2.92}$ | **2** |

- **Clusters:** Group 1 $= \{1, 2, 3\}$, Group 2 $= \{4, 5, 6, 7\}$.
- **New Centroids:**
  $$\text{Group 1} = \left(\frac{1 + 1.5 + 3}{3},\ \frac{1 + 2 + 4}{3}\right) = (1.83,\ 2.33)$$
  $$\text{Group 2} = \left(\frac{5 + 3.5 + 4.5 + 3.5}{4},\ \frac{7 + 5 + 5 + 4.5}{4}\right) = (4.12,\ 5.38)$$

**Step 3 (Iteration 2 — Distances to $C_1=(1.83, 2.33)$ and $C_2=(4.12, 5.38)$):**

| Ind | Distance to $C_1=(1.83, 2.33)$ | Distance to $C_2=(4.12, 5.38)$ | Nearest Cluster |
| :---: | :---: | :---: | :---: |
| 1 | **1.57** | 5.38 | **1** |
| 2 | **0.47** | 4.29 | **1** |
| 3 | 2.04 | **1.78** | **2** *(moved!)* |
| 4 | 5.64 | **1.84** | **2** |
| 5 | 3.15 | **0.73** | **2** |
| 6 | 3.78 | **0.54** | **2** |
| 7 | 2.74 | **1.08** | **2** |

- **New Clusters:** Group 1 $= \{1, 2\}$, Group 2 $= \{3, 4, 5, 6, 7\}$.
- **New Centroids:**
  $$\text{Group 1} = \left(\frac{1 + 1.5}{2},\ \frac{1 + 2}{2}\right) = (1.25,\ 1.50)$$
  $$\text{Group 2} = \left(\frac{3 + 5 + 3.5 + 4.5 + 3.5}{5},\ \frac{4 + 7 + 5 + 5 + 4.5}{5}\right) = (3.90,\ 5.10)$$

**Step 4 (Iteration 3 — Distances to $C_1=(1.25, 1.5)$ and $C_2=(3.9, 5.1)$):**

| Ind | Distance to $C_1=(1.25, 1.5)$ | Distance to $C_2=(3.9, 5.1)$ | Nearest Cluster |
| :---: | :---: | :---: | :---: |
| 1 | **0.58** | 5.02 | **1** |
| 2 | **0.56** | 3.92 | **1** |
| 3 | 3.05 | **1.42** | **2** |
| 4 | 6.66 | **2.20** | **2** |
| 5 | 4.16 | **0.41** | **2** |
| 6 | 4.78 | **0.61** | **2** |
| 7 | 3.75 | **0.72** | **2** |

- **Clusters remain $\{1, 2\}$ and $\{3, 4, 5, 6, 7\}$.** No change → **Algorithm halts!**

---

### Problem 3: Perceptron Weight Update Calculation
**Problem Statement:** A single Perceptron receives inputs $x_1 = 1,\ x_2 = 0,\ x_3 = 1$ with initial weights $w_1 = 0.5,\ w_2 = 0.2,\ w_3 = 0.8$.
- Output threshold $= 1.2$
- Desired output $= 0$
- Learning rate $\alpha = 1$

Compute the actual output and update the weights.

**Step-by-Step Solution:**
1. **Compute Weighted Sum:**
   $$z = (1 \times 0.5) + (0 \times 0.2) + (1 \times 0.8) = 0.5 + 0 + 0.8 = 1.3$$
2. **Apply Threshold:** Since $1.3 > 1.2$, the Perceptron fires: $\text{output} = 1$.
3. **Check Error:** $\text{desired} - \text{output} = 0 - 1 = -1 \neq 0$ (incorrect → update weights).
4. **Apply Weight Update Rule** $w_{\text{new}} = w_{\text{old}} + \alpha(\text{desired} - \text{output}) \times x_i$:
   - $w_{1,\text{new}} = 0.5 + 1 \times (0 - 1) \times 1 = \mathbf{-0.5}$
   - $w_{2,\text{new}} = 0.2 + 1 \times (0 - 1) \times 0 = \mathbf{0.2}$
   - $w_{3,\text{new}} = 0.8 + 1 \times (0 - 1) \times 1 = \mathbf{-0.2}$

---

### Problem 4: CNN Output Spatial Dimension Calculation
**Problem Statement:** Given an input image of size $N = 256$, padding $P = 0$, filter size $F = 3$, and stride $S = 1$, find the output spatial dimension after convolution.

**Solution:**
$$\text{Output Size} = \frac{N + 2P - F}{S} + 1 = \frac{256 + 2(0) - 3}{1} + 1 = 253 + 1 = \mathbf{254}$$

---

### Problem 5: 2D Convolution Element-Wise Calculation (Figure 6-4)
**Problem Statement:** Apply the $3 \times 3$ kernel $K = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$ to the first two $3 \times 3$ patches of a $7 \times 7$ image (stride $S = 1$, padding $P = 0$).

- **Output feature map size:** $\frac{7 + 0 - 3}{1} + 1 = 5 \times 5$.
- **Patch 1 (top-left):** $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 21 \\ 0 & 85 & 71 \end{bmatrix} \odot \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix} = (0)(1) + (0)(1) + (0)(1) = \mathbf{0}$.
- **Patch 2 (shifted 1 pixel right):** $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 21 & 0 \\ 85 & 71 & 0 \end{bmatrix} \odot \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix} = (0)(1) + (21)(1) + (85)(1) = \mathbf{106}$.

---

### Problem 6: Max Pooling ($2 \times 2$ Filter, Stride 2 — Figure 6-6)
**Problem Statement:** Apply $2 \times 2$ Max Pooling with stride $S = 2$ to the $4 \times 4$ input slice:
$$\begin{bmatrix} 1 & 1 & 2 & 4 \\ 5 & 6 & 7 & 8 \\ 3 & 2 & 1 & 0 \\ 1 & 2 & 3 & 4 \end{bmatrix}$$

**Solution:** Divide into four non-overlapping $2 \times 2$ quadrants and take the maximum of each:
- Top-Left: $\max(1, 1, 5, 6) = \mathbf{6}$
- Top-Right: $\max(2, 4, 7, 8) = \mathbf{8}$
- Bottom-Left: $\max(3, 2, 1, 2) = \mathbf{3}$
- Bottom-Right: $\max(1, 0, 3, 4) = \mathbf{4}$

$$\text{Pooled Output } (2 \times 2) = \begin{bmatrix} 6 & 8 \\ 3 & 4 \end{bmatrix}$$

---

## 7. Formula & Algorithm Quick-Reference Sheet

| Topic | Formula / Rule |
| :--- | :--- |
| **1D Distance (K-Means)** | $d(x_i, c_k) = \|x_i - c_k\|$ |
| **Euclidean Distance** | $d(\mathbf{x}, \mathbf{c}) = \sqrt{\sum_{j=1}^{n} (x_j - c_j)^2}$ |
| **TLU Weighted Sum** | $z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n = \mathbf{x}^T \mathbf{w}$ |
| **Heaviside Step** | $0$ if $z < 0$; $1$ if $z \ge 0$ |
| **Sign Function** | $-1$ if $z < 0$; $0$ if $z = 0$; $+1$ if $z > 0$ |
| **Perceptron Weight Update** | $w_{\text{new}} = w_{\text{old}} + \alpha(\text{desired} - \text{output}) \cdot x_i$ |
| **Linear Perceptron Loss** | $E = \sum_{k=1}^{R} (y_k - \mathbf{w}^T \mathbf{x}_k)^2$ |
| **Delta / LMS / Widrow-Hoff Rule** | $\delta_i = y_i - \mathbf{w}^T \mathbf{x}_i$, $\quad w_j \leftarrow w_j + \eta \sum_{i=1}^{R} \delta_i x_{ij}$ |
| **Sigmoid & Derivative** | $\sigma(z) = \frac{1}{1 + e^{-z}}$, $\quad \sigma'(z) = \sigma(z)(1 - \sigma(z))$ |
| **CNN Output Spatial Size** | $\text{Out} = \frac{N + 2P - F}{S} + 1$ |

---

## 8. Official 20 MCQ Practice Bank — Verified Answer Key & Explanations

> All 20 questions and answers below are verified directly against the official Part III MCQ sheet and textbook.

| Q# | Question Summary | Correct Answer | Explanation |
| :-: | :--- | :---: | :--- |
| **1** | What is available in an unsupervised learning dataset? | **A** — Input features $X$ only, without target labels $y$ | Unsupervised learning operates strictly on unlabeled data ($X$ without $y$). |
| **2** | Which unsupervised task groups similar instances into distinct groups? | **B** — Clustering | Clustering partitions similar instances into clusters (e.g., customer segmentation). |
| **3** | Main objective of anomaly detection? | **B** — Learn what 'normal' data looks like and identify abnormal instances | Models normal behavior so unusual or defective items can be flagged. |
| **4** | How is density estimation connected to anomaly detection? | **A** — Instances in very low-density regions of the estimated PDF are likely anomalies | Estimating the PDF highlights rare points in low-density areas as potential anomalies. |
| **5** | In K-Means, what happens after assigning each point to its nearest centroid? | **B** — The centroid locations are updated based on the assigned points | K-Means alternates between assigning points to nearest centroids and recomputing centroids until convergence. |
| **6** | Which distance measure is commonly used in K-Means? | **A** — Euclidean distance | Euclidean distance is the standard measure between numerical points and centroids in K-Means. |
| **7** | Why is unsupervised learning advantageous for thousands of daily manufacturing images? | **A** — Because labeling thousands of images manually can be slow, costly, and tedious | Manual labeling at scale is expensive and slow; unsupervised methods exploit unlabeled images directly. |
| **8** | Who introduced the first simplified artificial neuron model in 1943? | **A** — Warren McCulloch and Walter Pitts | Introduced in their 1943 paper *"A Logical Calculus of Ideas Immanent in Nervous Activity"*. |
| **9** | In a biological neuron, electrical impulses arrive primarily through: | **A** — Synapses | Biological neurons receive short electrical signals from other neurons via synapses. |
| **10** | How is pre-activation $z$ computed in a Perceptron TLU? | **A** — As a weighted sum of inputs ($z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n$) | A TLU computes $z = \mathbf{x}^T \mathbf{w}$ before applying a step function (e.g., Heaviside). |
| **11** | Role of a bias neuron ($x_0 = 1$) in a neural network layer? | **A** — It provides a constant offset input equal to 1 at all times | Allows the activation threshold / decision boundary to shift without being forced through the origin. |
| **12** | What defines a 'fully connected' (dense) layer? | **A** — Every neuron in the layer is connected to every neuron in the previous layer | Every input/previous-layer neuron connects to every neuron in the current layer. |
| **13** | Why are convolutional layers well suited for image data? | **A** — Nearby pixels in an image tend to be spatially and semantically related (local structure) | Convolutional layers exploit local spatial covariance across neighboring pixels. |
| **14** | What is a 'convolutional kernel' (filter) in a CNN? | **A** — A matrix of weights applied across local receptive fields as a sliding window | Slid over local patches of the input to compute feature map activations. |
| **15** | What does the 'stride' parameter control in a convolutional layer? | **A** — How many steps/pixels the convolutional window moves across the input | Stride sets the step size by which the receptive field shifts across the input grid. |
| **16** | Input $N=256, P=0, F=3, S=1$: new spatial dimension using $(N + 2P - F)/S + 1$? | **A** — 254 | $(256 + 2(0) - 3)/1 + 1 = 253 + 1 = 254$. |
| **17** | Which layer is designed to learn from sequences where state evolves step by step? | **A** — Recurrent Neural Network (RNN) layer | RNNs process sequential inputs step by step (e.g., language modeling). |
| **18** | What training problem occurs in very deep networks, and how did ResNet address it? | **A** — Vanishing gradients; addressed using bypass (skip) connections | Signals attenuate multiplicatively across deep layers; ResNet bypass connections let signals pass undiminished. |
| **19** | Which CNN architecture won ILSVRC 2012 on GPUs and boosted deep learning in vision? | **A** — AlexNet | AlexNet (2012) halved the error rate on ImageNet using GPUs, sparking the deep learning boom. |
| **20** | Main benefit of 'end-to-end training' in modern deep learning systems? | **A** — It reduces reliance on separate, hand-crafted preprocessing or feature pipelines | Allows direct learning from inputs to outputs without separate manual feature extraction (e.g., SIFT). |
