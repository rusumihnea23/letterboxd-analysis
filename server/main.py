from flask import Flask, jsonify, request
import os
from flask_cors import CORS
from werkzeug.utils import secure_filename
from zipfile import ZipFile
import pandas as pd
import numpy as np
import analysis_utils as au

UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {"zip"}

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
CORS(app)  # allow frontend requests

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def unzip_csv(filename, csv_name):
    with ZipFile(filename, 'r') as zObject:
        csv_path = zObject.extract(csv_name)
    return pd.read_csv(csv_path)


# ANALYSIS

# def watchedAnalysis(df):
#     stats={}
#     stats['total_movies'] = len(df)
#     stats['oldest movie']=df.iloc[df['date_column'].argmin()]
#     stats['newest movie']=int(df['Year'].max())
#     print(stats)
#     return stats

#ROUTES

@app.route('/upload', methods=['POST'])
def upload_file():

    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400

    file = request.files['file']

    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if not allowed_file(file.filename):
        return jsonify({"error": "Only zip files allowed"}), 400

    filename = secure_filename(file.filename)
    x=filename.find("letterboxd-")
    y = filename.find("-", x + len("letterboxd-"))
    name=filename[x + len("letterboxd-"):y]
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(file_path)

    watched = unzip_csv(file_path, "watched.csv")
    ratings = unzip_csv(file_path, "ratings.csv")
    stats=au.watchedAnalysis(watched,ratings)
    
    return jsonify({
        "message": "File uploaded successfully",
        "filename": filename,
        "name":name,
        "stats":stats
    }), 200




if __name__ == "__main__":
    app.run(debug=True, port=8080)
