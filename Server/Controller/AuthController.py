from Config import oauth
from flask import Blueprint, request, jsonify, session, redirect, url_for
from Model.AuthModel import UserModel


user_model = UserModel()
auth=Blueprint('auth', __name__, url_prefix='/auth')

@auth.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        required_fields = ['name','password', 'phone', 'name', 'email', 'avata']
        for item in required_fields:
            if not data.get(item):
                return jsonify({ "status": False,"message": f"Trường {item} bị rỗng"}), 400
        email=data.get('email')

        if user_model.velidtae_Email(email):
            return jsonify({"status": False,"message": "Email đã tồn tại"}), 400

        key = user_model.create_user(data)
        return jsonify({"status": True,"message": "Đăng ký thành công", "id": key,}), 201

    except Exception as e:
        return jsonify({"status": False,"message": f"{e}"}), 500

@auth.route('/login', methods=['POST'])
def Login():
    try:
        data=request.get_json()
        email = data.get('email')
        password=data.get('password')

        if user_model.velidtae_Email(email):
            id=user_model.get_ID_by_email(email)
            if user_model.check_password(password):
                infor=user_model.get_infor_by_Id()
                session['user_avata']=infor['avata']
                session['user_id'] = id
                return jsonify({"status": True, "message": "đăng nhập thành công", "user_id": id, "user_avata":infor['avata'] }), 200
            return jsonify({"status": False, "message": "mật khẩu không đúng! hãy nhập lại"}), 401
    except Exception as e:
        return jsonify({"status": False, "message": f"{e}"}), 500

@auth.route('/checklogin', methods=['GET'])
def CkeckLogin():
    try:
        user_id=session.get('user_id')
        user_avata=session.get('user_avata')
        if user_id:
            return jsonify({"status": True, "message": "User is logged in", "user_id": user_id, "user_avata":user_avata}), 200
        return jsonify({"status": False, "message": "bạn chưa đăng nhập"}), 401

    except Exception as e:
        return jsonify({"status": False, "message": f"{e}"}), 500

@auth.route('/logout', methods=['GET'])
def Logout():
    try:
        session.pop('user_id', None)
        return jsonify({"status": True, "message": "Logged out"}), 200
    except Exception as e:
        return jsonify({"status": False, "message": f"{e}"}), 500

@auth.route('/loginwithgg')
def login_with_gg():
    redirect_uri=url_for('auth.authorize', _external=True)
    return oauth.google.authorize_redirect(redirect_uri)

@auth.route("/callback")
def authorize():
    token = oauth.google.authorize_access_token()
    user_info = oauth.google.userinfo()
    print(user_info)
    session["user_id"] = user_info["sub"]
    session["user_avata"] = user_info["picture"]
    print(user_info["picture"])

    return redirect("http://localhost:5173/")

