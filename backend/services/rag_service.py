from services.vector_store import (
    VectorStoreManager
)

vector_db = VectorStoreManager()

def generate_response(query):

    """
    Main RAG pipeline entry point.
    """

    relevant_chunks = vector_db.search(query)

    print(relevant_chunks)

    return """
# RAG Response

This is a markdown response.

## Features

- Markdown support
- Code blocks
- Lists
- Syntax highlighting

```python
def hello():
    print("Hello World")
```
"""