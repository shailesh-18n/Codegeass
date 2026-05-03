from flask import Flask, jsonify
from flask_cors import CORS
import db

app = Flask(__name__)
CORS(app)

# Initialize DB
db.init_db()

# Register Blueprints (stubs for Phase 2/3)
from routes.scam import scam_bp
from routes.explain import explain_bp
from routes.kyc import kyc_bp

app.register_blueprint(scam_bp, url_prefix='/api')
app.register_blueprint(explain_bp, url_prefix='/api')
app.register_blueprint(kyc_bp, url_prefix='/api')

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})

if __name__ == '__main__':
    app.run(port=5000, debug=True)
