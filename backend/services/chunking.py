def chunk_text(text):
    """ Split large text into chunks."""
    return[
        text[i:i+500]
        for i in range(0, len(text),500)
    ]