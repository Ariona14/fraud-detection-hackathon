"""Beginner-friendly Random Forest for mobile payment fraud (PaySim).

1. Download PaySim from Kaggle ("Synthetic Financial Datasets For Fraud Detection")
2. Put the CSV next to this file and name it paysim.csv
3. Run:  python train_model.py
"""
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import precision_recall_curve, classification_report

df = pd.read_csv("paysim.csv")          # add nrows=500000 if your laptop is slow

# Fraud only happens in these two types, so we keep them
df = df[df["type"].isin(["TRANSFER", "CASH_OUT"])].copy()

# Step 1: build the clues (features)
df["type_code"] = (df["type"] == "TRANSFER").astype(int)
df["balance_gap"] = df["oldbalanceOrg"] - df["newbalanceOrig"] - df["amount"]
df["account_emptied"] = (df["newbalanceOrig"] == 0).astype(int)
features = ["type_code", "amount", "oldbalanceOrg", "newbalanceOrig", "balance_gap", "account_emptied"]

X_train, X_test, y_train, y_test = train_test_split(
    df[features], df["isFraud"], test_size=0.3, stratify=df["isFraud"], random_state=42)

# Step 2: train the forest
model = RandomForestClassifier(n_estimators=100, class_weight="balanced", n_jobs=-1, random_state=42)
model.fit(X_train, y_train)
scores = model.predict_proba(X_test)[:, 1]

# Step 3: pick the threshold (catch at least 90% of scams, keep precision as high as possible)
precision, recall, thresholds = precision_recall_curve(y_test, scores)
ok = [i for i in range(len(thresholds)) if recall[i] >= 0.90]
best = max(ok, key=lambda i: precision[i]) if ok else 0
threshold = thresholds[best]
print(f"Chosen threshold: {threshold:.2f}  precision={precision[best]:.2f}  recall={recall[best]:.2f}")
print(classification_report(y_test, scores >= threshold))
