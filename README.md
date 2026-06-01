# Iris Supervised Learning Pipeline 🌸

A premium, end-to-end Machine Learning pipeline implemented in Python utilizing the classic **Iris Dataset** and a **K-Nearest Neighbors (KNN)** Classifier. 

This pipeline contains complete steps from loading data to exploratory analysis, scaling, model training, evaluation, hyperparameter tuning via the **Elbow Method**, and beautiful visual graphics generation.

---

## 🚀 Features & Pipeline Stages

1. **Pipeline Initialization**: Automatically loads essential libraries (`pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`).
2. **Exploratory Data Analysis**: Converts the Iris dataset into a structured Pandas DataFrame, presenting dimensions, class distributions, and samples.
3. **Feature scaling**: Standardizes inputs to zero mean and unit variance using `StandardScaler` to ensure the distance calculations in KNN work optimally.
4. **Train-Test Split**: Divides data with an 80/20 ratio ensuring standard reproducibility (`random_state=42`).
5. **Model Fitting (KNN)**: Fits and predicts using `KNeighborsClassifier` (K=5).
6. **Elbow Method Optimizer**: Explores the error rates for `K` values from `1` to `20` to identify the absolute optimal elbow point. Saves the resulting visualization as a clean high-resolution plot.
7. **Performance Evaluation**:
   - Generates and plots a highly-styled **Confusion Matrix Heatmap** using `seaborn`'s premium palettes.
   - Outputs a comprehensive classification report (`precision`, `recall`, `f1-score` per class).
   - Reports overall **Accuracy** and **Weighted F1 Score**.

---

## 📂 Project Structure

```
iris_knn_pipeline/
│
├── pipeline.py          # Complete supervised pipeline executable
├── README.md            # Detailed documentation
└── outputs/             # Generated visual analysis (created during run)
    ├── elbow_method.png      # Error rate vs. K elbow plot
    └── confusion_matrix.png  # Styled confusion matrix heatmap
```

---

## 🛠️ Requirements & Installation

Make sure you have **Python 3.7+** installed. You can install all dependencies via pip:

```bash
pip install pandas numpy scikit-learn matplotlib seaborn
```

---

## 🏃 Running the Pipeline

Simply execute the script via python:

```bash
python pipeline.py
```

### Preview of Execution Log
When run, the terminal outputs a beautifully formatted trace highlighting the success of each stage:

```ansi
============================================================
 1. PIPELINE INITIALIZATION & LIBRARY IMPORTS 
============================================================
✔ Successfully imported core libraries...

============================================================
 2. DATA LOADING & EXPLORATION 
============================================================
Dataset Shape: 150 rows, 6 columns
...
```

The plots will be saved into the `outputs/` folder!
