import MessageBubble from "./MessageBubble"
import{ useEffect, useRef} from "react"

function ChatWindow({ messages, loading }) {
    const bottomRef = useRef(null)
    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        })

    }, [messages, loading])

    return (

        <div
            style={{
                flex: 1,

                backgroundColor: "white",

                borderRadius: "20px",

                padding: "25px",

                overflowY: "auto",

                border: "1px solid #e5e7eb",

                display: "flex",

                flexDirection: "column",

                gap: "16px"
            }}
        >
            {
                
                messages.length === 0 && (

                    <div
                        style={{
                            display: "flex",

                            flexDirection:
                                "column",

                            justifyContent:
                                "center",

                            alignItems:
                                "center",

                            height: "100%",

                            color: "#9ca3af",

                            textAlign: "center"
                        }}
                    >

                        <h2
                            style={{
                                fontSize: "32px",

                                marginBottom:
                                    "12px",

                                color: "#111827"
                            }}
                        >

                            Welcome to RAG Chatbot

                        </h2>

                        <p
                            style={{
                                maxWidth: "500px",

                                lineHeight: "1.6"
                            }}
                        >

                            Upload your documents and ask
                            questions grounded in your own
                            knowledge base.

                        </p>
                        <div
                            style={{
                                marginTop: "30px",

                                display: "flex",

                                gap: "12px",

                                flexWrap: "wrap",

                                justifyContent:
                                    "center"
                            }}
                        >

                            {
                                [
                                    "Summarize my documents",

                                    "Explain key concepts",

                                    "Generate study notes",

                                    "Find important topics"
                                ].map((prompt, index) => (

                                    <div
                                        key={index}

                                        style={{
                                            padding:
                                                "12px 18px",

                                            backgroundColor:
                                                "white",

                                            border:
                                                "1px solid #e5e7eb",

                                            borderRadius:
                                                "12px",

                                            cursor: "pointer",

                                            fontSize: "14px",

                                            color: "#111827"
                                        }}
                                    >

                                       {prompt}

                                    </div>
                                ))
                            }

                        </div>

                    </div>
                )

            }

            {messages.map((msg, index) => (

                <MessageBubble
                    key={index}
                    sender={msg.sender}
                    text={msg.text}
                    sources={msg.sources}
                />

            ))}
            {loading && (
                <div 
                style={{
                    display: "flex",
                    justifyContent: "flex-start"
                }}
                >
                    <div
                        style={{
                            backgroundColor: "#f3f4f6",
                            padding: "14px 18px",
                            borderRadius: "18px",
                            fontSize: "14px",
                            color: "#555",
                        }}
                    > AI is thinking...</div>  
                </div>  
            )}
            <div ref={bottomRef}></div>

        </div>
    )
    
}

export default ChatWindow