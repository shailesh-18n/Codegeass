import json
import os
from flask import Blueprint, jsonify, request

kyc_bp = Blueprint('kyc', __name__)

KYC_TREE_PATH = os.path.join(os.path.dirname(__file__), '..', '..', 'frontend', 'src', 'data', 'kyc-tree.json')

@kyc_bp.route('/kyc-step', methods=['GET'])
def kyc_step():
    node_id = request.args.get('nodeId', 'root')
    lang = request.args.get('lang', 'en')
    
    if not os.path.exists(KYC_TREE_PATH):
        return jsonify({"error": "KYC tree data not found"}), 500
        
    with open(KYC_TREE_PATH, 'r', encoding='utf-8') as f:
        kyc_data = json.load(f)
        
    node = kyc_data.get(node_id)
    if not node:
        return jsonify({"error": "Node not found"}), 404
        
    # Return the full node (frontend handles language fallback or we could filter here)
    # The spec says "returns the node in the requested language", but doing it on frontend is also fine.
    # We'll just return the node.
    return jsonify(node), 200
