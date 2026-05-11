from flask import Flask, request
from flask_cors import CORS

import os

from services.rag_service import (
    generate_response
)

from services.ingestion import (
    process_document
)

app = Flask(__name__)

CORS(app)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

@app.route("/")
def home():

    return {
        "status": "Backend running"
    }

@app.route(
    "/upload",
    methods=["POST"]
)
def upload_file():

    if "file" not in request.files:

        return {
            "error":
                "No file uploaded"
        }, 400

    file = request.files["file"]

    if file.filename == "":

        return {
            "error":
                "Empty filename"
        }, 400

    filepath = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(filepath)

    process_document(filepath)

    return {

        "message":
            "File uploaded successfully",

        "filename":
            file.filename
    }

@app.route(
    "/documents",
    methods=["GET"]
)
def get_documents():

    files = os.listdir(
        UPLOAD_FOLDER
    )

    return {
        "documents": files
    }

@app.route(
    "/chat",
    methods=["POST"]
)
def chat():

    data = request.json

    user_message =
        data.get("message")

    selected_documents =
        data.get(
            "selected_documents",
            []
        )

    print(
        "Selected Docs:",
        selected_documents
    )

    answer = generate_response(
        user_message
    )

    return {

        "answer": answer,

        "sources": [

            {
                "document":
                    "RL_Notes.pdf",

                "page": 4,

                "text":
                    "Bellman Equation explanation..."
            },

            {
                "document":
                    "ML_Book.pdf",

                "page": 12,

                "text":
                    "Reinforcement learning overview..."
            }
        ]
    }

if __name__ == "__main__":

    app.run(debug=True)