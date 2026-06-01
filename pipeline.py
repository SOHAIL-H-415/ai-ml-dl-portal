"""
Iris Dataset Supervised Learning Pipeline
Using K-Nearest Neighbors (KNN) Classifier

This script implements a complete end-to-end machine learning pipeline:
1. Library imports
2. Data loading and exploratory data analysis (EDA)
3. Feature scaling (Standardization)
4. Train-test split
5. KNN training and evaluation (n_neighbors=5)
6. Elbow method to find the optimal k-value (1 to 20)
7. Final evaluations (Classification report & Seaborn confusion matrix heatmap)
"""

import os
import pandas as pd
import numpy as np

# Use a non-interactive backend for Matplotlib to prevent blocking or GUI window generation
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import confusion_matrix, classification_report, f1_score, accuracy_score

# Styling setup for premium visual aesthetics in Matplotlib & Seaborn
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_theme(style="whitegrid", palette="muted")
plt.rcParams['figure.figsize'] = (10, 6)
plt.rcParams['font.family'] = 'sans-serif'
plt.rcParams['font.sans-serif'] = ['Inter', 'DejaVu Sans', 'Arial']

# ANSI colors for premium console output
class Style:
    HEADER = '\033[95m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    GREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'
    UNDERLINE = '\033[4m'

def log_section(title):
    print(f"\n{Style.BOLD}{Style.HEADER}{'='*60}{Style.ENDC}")
    print(f"{Style.BOLD}{Style.CYAN} {title} {Style.ENDC}")
    print(f"{Style.BOLD}{Style.HEADER}{'='*60}{Style.ENDC}\n")

def main():
    # Ensure save directory for outputs exists
    output_dir = 'outputs'
    os.makedirs(output_dir, exist_ok=True)
    
    # ----------------------------------------------------
    # 1. IMPORT LIBRARIES (Already done above)
    # ----------------------------------------------------
    log_section("1. PIPELINE INITIALIZATION & LIBRARY IMPORTS")
    print(f"{Style.GREEN}[SUCCESS] Successfully imported core libraries:{Style.ENDC}")
    print("  - pandas, numpy for data structures & arrays")
    print("  - scikit-learn for dataset, preprocessing, modeling & metrics")
    print("  - matplotlib, seaborn for modern publication-ready visualizations")

    # ----------------------------------------------------
    # 2. LOAD & EXPLORE DATASET
    # ----------------------------------------------------
    log_section("2. DATA LOADING & EXPLORATION")
    iris = load_iris()
    
    # Create pandas DataFrame
    df = pd.DataFrame(data=iris.data, columns=iris.feature_names)
    df['target'] = iris.target
    
    # Map target numbers to species names for better exploration readability
    species_map = {i: name for i, name in enumerate(iris.target_names)}
    df['species'] = df['target'].map(species_map)
    
    print(f"{Style.BOLD}Dataset Shape:{Style.ENDC} {df.shape[0]} rows, {df.shape[1]} columns\n")
    
    print(f"{Style.BOLD}First 5 Rows of DataFrame:{Style.ENDC}")
    print(df.head().to_string())
    print()
    
    print(f"{Style.BOLD}Class (Species) Distribution:{Style.ENDC}")
    dist = df['species'].value_counts()
    for species, count in dist.items():
        print(f"  - {species.capitalize()}: {count} samples ({count/len(df)*100:.1f}%)")
        
    # ----------------------------------------------------
    # 3. FEATURE SCALING
    # ----------------------------------------------------
    log_section("3. FEATURE SCALING (STANDARDIZATION)")
    # Separate features and target (per prompt: "Separate features (X) and labels (y)")
    X = df[iris.feature_names]
    y = df['target']
    
    print("Original features statistics (first 2 columns):")
    print(f"  - Sepal Length: Mean = {X.iloc[:,0].mean():.3f}, Std = {X.iloc[:,0].std():.3f}")
    print(f"  - Sepal Width:  Mean = {X.iloc[:,1].mean():.3f}, Std = {X.iloc[:,1].std():.3f}")
    
    # Apply StandardScaler
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    print(f"\n{Style.GREEN}[SUCCESS] Applied StandardScaler (Normalizing to mean=0, variance=1){Style.ENDC}")
    print("Scaled features statistics (first 2 columns):")
    print(f"  - Sepal Length: Mean = {X_scaled[:,0].mean():.1f}, Std = {X_scaled[:,0].std():.1f}")
    print(f"  - Sepal Width:  Mean = {X_scaled[:,1].mean():.1f}, Std = {X_scaled[:,1].std():.1f}")

    # ----------------------------------------------------
    # 4. TRAIN-TEST SPLIT
    # ----------------------------------------------------
    log_section("4. TRAIN-TEST SPLIT (80% Train, 20% Test)")
    X_train, X_test, y_train, y_test = train_test_split(
        X_scaled, y, test_size=0.2, random_state=42, shuffle=True
    )
    
    print(f"Training set: X_train = {X_train.shape}, y_train = {y_train.shape}")
    print(f"Testing set:  X_test  = {X_test.shape},  y_test  = {y_test.shape}")
    print(f"{Style.GREEN}[SUCCESS] Data successfully split with shuffle=True and random_state=42.{Style.ENDC}")

    # ----------------------------------------------------
    # 5. TRAIN KNN MODEL (k=5)
    # ----------------------------------------------------
    log_section("5. TRAINING K-NEAREST NEIGHBORS (KNN) MODEL (K=5)")
    knn = KNeighborsClassifier(n_neighbors=5)
    knn.fit(X_train, y_train)
    y_pred = knn.predict(X_test)
    
    print(f"{Style.GREEN}[SUCCESS] KNeighborsClassifier trained successfully with n_neighbors=5.{Style.ENDC}")
    initial_acc = accuracy_score(y_test, y_pred)
    print(f"Initial Test Accuracy (K=5): {Style.BOLD}{initial_acc:.4f} ({initial_acc*100:.1f}%){Style.ENDC}")

    # ----------------------------------------------------
    # 6. FIND OPTIMAL K (ELBOW METHOD)
    # ----------------------------------------------------
    log_section("6. OPTIMAL K SELECTION via ELBOW METHOD")
    print("Evaluating K values from 1 to 20...")
    
    error_rates = []
    for k in range(1, 21):
        knn_k = KNeighborsClassifier(n_neighbors=k)
        knn_k.fit(X_train, y_train)
        pred_k = knn_k.predict(X_test)
        # Error rate is the proportion of misclassified samples
        error_rate = np.mean(pred_k != y_test)
        error_rates.append(error_rate)
        print(f"  - K = {k:02d}: Error Rate = {error_rate:.4f} | Accuracy = {accuracy_score(y_test, pred_k):.4f}")
        
    # Plotting the Elbow Method
    plt.figure(figsize=(10, 6), dpi=150)
    plt.plot(range(1, 21), error_rates, color='#6366F1', linestyle='dashed', marker='o',
             markerfacecolor='#EC4899', markersize=10, linewidth=2.5, label='Error Rate')
    
    # Highlight the optimal point (typically 3-11 is optimal, let's locate the minimum or elbow)
    min_error = min(error_rates)
    # Find the smallest K that achieves the minimum error rate
    optimal_k = error_rates.index(min_error) + 1
    
    plt.axvline(x=optimal_k, color='#10B981', linestyle='--', linewidth=1.5, 
                label=f'Optimal K Point (K={optimal_k})')
    
    plt.title('KNN Elbow Method: Error Rate vs. K Value', fontsize=14, fontweight='bold', pad=15)
    plt.xlabel('Value of K (Number of Neighbors)', fontsize=12, fontweight='semibold')
    plt.ylabel('Error Rate (Fraction of Misclassifications)', fontsize=12, fontweight='semibold')
    plt.xticks(range(1, 21))
    plt.legend(frameon=True, facecolor='white', framealpha=0.9, edgecolor='#E5E7EB')
    plt.tight_layout()
    
    plot_path = os.path.join(output_dir, 'elbow_method.png')
    plt.savefig(plot_path, dpi=300)
    plt.close()
    
    print(f"\n{Style.GREEN}[SUCCESS] Elbow method plot generated and saved to '{plot_path}'{Style.ENDC}")
    print(f"Recommended K value (lowest error on test split): {Style.BOLD}K = {optimal_k}{Style.ENDC}")

    # ----------------------------------------------------
    # 7. OUTPUT & EVALUATION
    # ----------------------------------------------------
    log_section("7. FINAL MODEL PERFORMANCE & EVALUATION")
    
    # Generate Confusion Matrix
    cm = confusion_matrix(y_test, y_pred)
    
    # Plotting Confusion Matrix Heatmap
    plt.figure(figsize=(8, 6), dpi=150)
    
    # Premium color palette: "crest" or standard custom gradient
    sns.heatmap(
        cm, 
        annot=True, 
        fmt='d', 
        cmap='crest', 
        xticklabels=iris.target_names, 
        yticklabels=iris.target_names,
        cbar=True,
        annot_kws={"size": 14, "weight": "bold"},
        linewidths=1.5,
        linecolor='white'
    )
    
    plt.title('KNN (K=5) Confusion Matrix Heatmap', fontsize=14, fontweight='bold', pad=15)
    plt.xlabel('Predicted Label', fontsize=12, fontweight='semibold', labelpad=10)
    plt.ylabel('True Label', fontsize=12, fontweight='semibold', labelpad=10)
    plt.xticks(fontsize=10)
    plt.yticks(fontsize=10, rotation=0)
    plt.tight_layout()
    
    cm_path = os.path.join(output_dir, 'confusion_matrix.png')
    plt.savefig(cm_path, dpi=300)
    plt.close()
    
    print(f"{Style.GREEN}[SUCCESS] Confusion matrix heatmap generated and saved to '{cm_path}'{Style.ENDC}\n")
    
    print(f"{Style.BOLD}Classification Report:{Style.ENDC}")
    report = classification_report(y_test, y_pred, target_names=iris.target_names)
    print(report)
    
    # Accuracy and Weighted F1-score
    accuracy = accuracy_score(y_test, y_pred)
    weighted_f1 = f1_score(y_test, y_pred, average='weighted')
    
    print("-" * 50)
    print(f"{Style.BOLD}Overall Metrics (K=5 KNN Model):{Style.ENDC}")
    print(f"  - Overall Accuracy:  {Style.BOLD}{Style.GREEN}{accuracy:.4f} ({accuracy*100:.2f}%){Style.ENDC}")
    print(f"  - Weighted F1-Score: {Style.BOLD}{Style.GREEN}{weighted_f1:.4f} ({weighted_f1*100:.2f}%){Style.ENDC}")
    print("-" * 50)

if __name__ == '__main__':
    main()
