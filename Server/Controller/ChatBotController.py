from openai import OpenAI

from flask import Blueprint, request, jsonify, session, redirect, url_for
from pyexpat.errors import messages

from Model.ChatBotModel import ChatBotModel

chatbot=Blueprint('chatbot', __name__, url_prefix='/chatbot')
chat_model=ChatBotModel()


client = OpenAI(
    api_key = ""
)

@chatbot.route("/getchat")
def getChat():
    try:
        user_id = session.get('user_id')
        if not user_id:
            return jsonify({"status": False, "meaasge": 'bạn chưa đăng nhập'}), 400
        messages=chat_model.chathistory(user_id)
        return jsonify({"status": True, "message": messages}), 200

    except Exception as e:
        return jsonify({"status": False, "message": f"{e}"}), 500

@chatbot.route('/chat', methods=['POST'])
def chat():
    user_id=session.get('user_id')
    if not user_id:
        return jsonify({"status": False, "meaasge": 'bạn chưa đăng nhập'}),400
    data=request.get_json()
    print(data)
    user_message=data.get('content')
    messages=chat_model.chathistory(user_id)
    messages.append({"role": "user", "content": user_message})


    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Please answer briefly"},
            *messages
        ],
        temperature=0.7,
        max_tokens=50
    )
    answer = response.choices[0].message.content
    chat_model.CreateData(user_message,answer )
    return jsonify({"role": "assistant", "content": answer}),200