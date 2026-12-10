# Spot the Fraud: Mobile Payment Fraud Detection

A beginner-friendly hackathon project: engineered features (transaction type + balance change),
a Random Forest, and threshold tuning to catch scams in instant payments.

## What is inside
- `index.html`, `css/`, `js/`: the website (no install needed, just double-click index.html)
- `train_model.py`: the real model code (needs Python, pandas, scikit-learn, and the PaySim CSV)

## Run the website
Double-click `index.html`.

## Run the model (optional)
1. Install Python 3 from python.org
2. `pip install -r requirements.txt`
3. Download PaySim from Kaggle, rename it `paysim.csv`, put it in this folder
4. `python train_model.py`

## Publish on GitHub Pages
1. Create a public repo on github.com
2. Upload everything in this folder (keep the css and js folders)
3. Settings > Pages > Branch: main, folder: / (root) > Save
4. Share the link GitHub gives you

Note: the live feed on the website is a simple demo rule, not the trained model.
