from authlib.integrations.flask_client import OAuth

oauth = OAuth()
google = None

def init_oauth(app):
    global google
    oauth.init_app(app)
    google = oauth.register(
        name='google',
        client_id='',
        client_secret='',
        # access_token_url='https://accounts.google.com/o/oauth2/token',
        # authorize_url='https://accounts.google.com/o/oauth2/auth',
        # api_base_url='https://www.googleapis.com/oauth2/v1/',
        # userinfo_endpoint='https://www.googleapis.com/oauth2/v1/userinfo',
        client_kwargs={'scope': 'openid email profile'},
        server_metadata_url='https://accounts.google.com/.well-known/openid-configuration'
    )