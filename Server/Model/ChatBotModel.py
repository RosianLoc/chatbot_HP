from Config.firebase import db
class ChatBotModel:
    def __init__(self):
        self.ref= db.reference('chats')
        self.messageref=None

    def chathistory(self, user_id):
        self.messageref= self.ref.child(user_id)
        result=self.messageref.get()
        if not result:
            return []
        return list(result.values())

    def CreateData(self, user_message, answer):
        self.messageref.push({"role": "user", "content": user_message})
        self.messageref.push({"role": "assistant", "content": answer})

