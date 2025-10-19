import os
import firebase_admin
from firebase_admin import credentials, db
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
cred_path = os.path.join(BASE_DIR, "serviceAccountKey.json")


cred = credentials.Certificate(cred_path)
firebase_admin.initialize_app(cred, {
        'databaseURL': 'https://chatbot-71133-default-rtdb.firebaseio.com/'
    })

db=db