const BASE_URL = "http://127.0.0.1:5000"
export async function getBackendStatus(){
    const response = await fetch(BASE_URL)

    return response.json()
}
export async function getDocuments() {

    const response = await fetch(
        "http://127.0.0.1:5000/documents"
    )

    return response.json()
}
export async function sendChatMessage(
    message,
    selectedDocuments
) {

    const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                message,

                selected_documents:
                    selectedDocuments
            })
        }
    )

    return response.json()
}
export async function streamChatMessage(
    message,
    onChunk
) {

    const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({
                message
            })
        }
    )

    const reader =
        response.body.getReader()

    const decoder =
        new TextDecoder()

    let done = false

    while (!done) {

        const result =
            await reader.read()

        done = result.done

        const chunk =
            decoder.decode(
                result.value || new Uint8Array(),
                {
                    stream: true
                }
            )

        onChunk(chunk)
    }
}