import pandas as pd
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import AdaBoostClassifier
from sklearn.metrics import accuracy_score, classification_report
import pickle
# Load the dataset
data = pd.read_csv("heart_cleveland_upload.csv")

# Get the input features and the output feature
X = data.drop(columns=['condition'])
y = data['condition']

# Divide the data into training and testing data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Optionally use a stump:
# dt_stump = DecisionTreeClassifier(max_depth=1)
# estimator = AdaBoostClassifier(base_estimator=dt_stump)

estimator = AdaBoostClassifier()   #By default it uses a stump only

params = {
    "n_estimators": [100, 200, 300],
    "learning_rate": [0.5, 1.0, 2.0],
    "random_state": [42]  # fixed
}

model = GridSearchCV(estimator, params, cv=3, scoring='accuracy')  # FIXED

model.fit(X_train, y_train)

y_pred = model.predict(X_test)

# Checking the accuracy and the classification report
acc = accuracy_score(y_test, y_pred)
report = classification_report(y_test, y_pred)

print("The accuracy is:", acc)
print("The report is as follows:\n", report)
print("\nTarget variable distribution:\n", y.value_counts())


with open("model.pkl", "wb") as f:
    pickle.dump(model, f)