from services.vector_store import (VectorStoreManager)
vector_db = VectorStoreManager()

def process_document(filepath):
    """ Document Ingestion Pipeline"""
    print(f"Processing: {filepath}")
    chunks = ["Chunk 1", "Chunk 2", "Chunk 3"]

    vector_db.add_documents(chunks)
