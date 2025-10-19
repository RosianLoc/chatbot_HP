from flask import Flask
from Config.oauth import init_oauth
from Controller.ChatBotController import chatbot
from Controller.UserController import user_dp
from Controller.AuthController import auth
from flask_cors import CORS

app = Flask(__name__)
init_oauth(app)
app.secret_key = "SUPPER_SECRECT"
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}}, supports_credentials=True)
app.config.update(
    SESSION_COOKIE_SAMESITE='None',
    SESSION_COOKIE_SECURE=True,
    SESSION_COOKIE_HTTPONLY=False,
)

app.register_blueprint(user_dp)
app.register_blueprint(auth)
app.register_blueprint(chatbot)


if __name__ =='__main__':
    app.run(debug=True)