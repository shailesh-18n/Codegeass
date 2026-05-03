from flask import Blueprint, jsonify, request

explain_bp = Blueprint('explain', __name__)

@explain_bp.route('/explain-tx', methods=['POST'])
def explain_tx():
    return jsonify({"status": "not implemented"}), 501
