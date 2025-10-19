from click import password_option
from flask import Blueprint, jsonify, request


from Config.firebase import db


user_dp=Blueprint('user', __name__, url_prefix='/users')

@user_dp.route('/')
def listUser():
   try:
       user_id = '-OblyzOBfz6rovblncQ7'
       result = db.reference('chats').child(user_id).get()
       print(result)
       result.append({"role": "user", "content": "ui"})
       print(result[-5:])
       return jsonify({"status": "ok"})
   except Exception as e:
        return jsonify({"error": str(e)}), 500

