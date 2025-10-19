from operator import truediv

from Config.firebase import db

class UserModel:
    def __init__(self):
        self.ref = db.reference('users')
        self.user_id=None

    def velidtae_Email(self, email) :
        try:
            result = self.ref.order_by_child('email').equal_to(email).get()
            return bool(result)
        except Exception as e:
            return e

    def create_user(self, data):
        try:
            new_user_ref = self.ref.push(data)
            return new_user_ref.key
        except Exception as e:
            return e

    def get_ID_by_email(self, email):
        try:
            user=self.ref.order_by_child('email').equal_to(email).get()
            self.user_id = list(user.keys())[0]
            return self.user_id
        except Exception as e:
            return e

    def get_infor_by_Id(self):
        try:
            result = self.ref.child(self.user_id).get()
            return result
        except Exception as e:
            return e

    def check_password(self, password):
        try:
            if not self.user_id:
                return False
            result=self.ref.child(self.user_id).get()
            if str(result.get('password'))==str(password):
                return True
            return False
        except Exception as e:
            return e