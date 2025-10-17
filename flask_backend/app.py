from flask import Flask, jsonify, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

app = Flask(__name__, static_folder="static")
CORS(app)

MAP_FOLDER = os.path.join(app.static_folder, "maps")

@app.route("/api/maps/<region>")
def list_maps(region):
    folder = os.path.join(MAP_FOLDER, region)
    if not os.path.exists(folder):
        return jsonify({"error": "Region not found"}), 404

    # List all .jpg files
    files = [f.split(".")[0].capitalize() for f in os.listdir(folder) if f.endswith(".jpg")]
    return jsonify(sorted(files))

@app.route("/download/<region>/<filename>")
def download_map(region, filename):
    folder = os.path.join(MAP_FOLDER, region)
    file_path = os.path.join(folder, filename)
    if not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 404

    return send_from_directory(folder, filename, as_attachment=True, mimetype="image/jpeg")

if __name__ == "__main__":
    app.run(port=5001, debug=True)