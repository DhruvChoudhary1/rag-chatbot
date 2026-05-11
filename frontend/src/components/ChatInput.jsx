import { useState } from "react"

function ChatInput({ onSend, loading }) {

    const [message, setMessage] =
        useState("")

    const handleSend = () => {

        if (!message.trim()) return

        onSend(message)

        setMessage("")
    }

    return (

        <div
            style={{
                display: "flex",

                backgroundColor: "white",

                padding: "14px",

                borderRadius: "18px",

                border: "1px solid #e5e7eb",

                gap: "12px",

                flexDirection:
                    window.innerWidth < 768
                        ? "column"
                        : "row"
            }}
        >

            <input
                type="text"

                value={message}

                onChange={(e) =>
                    setMessage(e.target.value)
                }

                placeholder="Ask something..."
                disabled={loading}

                style={{
                    flex: 1,

                    padding: "16px",

                    borderRadius: "12px",

                    border: "1px solid #d1d5db",

                    fontSize: "16px",
                    outline: "none"
                }}
            />

            <button
                onClick={handleSend}
                disabled={loading}

                style={{

                    padding: "16px 28px",

                    borderRadius: "12px",

                    border: "none",

                    backgroundColor:
                        "#2563eb",

                    color: "white",

                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "15px",
                    width:
                        window.innerWidth < 768
                            ? "100%"
                            : "auto"

                }}
            >
                {
                  loading
                     ? "Thinking..."
                     : "Send"
                }
            </button>

        </div>
    )
}

export default ChatInput