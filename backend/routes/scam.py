from flask import Blueprint, jsonify, request

scam_bp = Blueprint('scam', __name__)

@scam_bp.route('/scam-check', methods=['POST'])
def scam_check():
    return jsonify({"status": "not implemented"}), 501
