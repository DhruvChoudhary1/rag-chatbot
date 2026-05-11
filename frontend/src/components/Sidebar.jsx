import UploadBox from "./UploadBox"

function Sidebar({

    documents,

    onUploadSuccess,

    sidebarOpen,

    setSidebarOpen,

    chatSessions,

    currentChatId,

    setCurrentChatId,

    createNewChat,

    selectedDocuments,

    setSelectedDocuments

}) {
    function toggleDocument(doc) {

        if (
            selectedDocuments.includes(doc)
        ){

            setSelectedDocuments(

                selectedDocuments.filter(
                    (d) => d !== doc
                )
            )

        } else {

            setSelectedDocuments([
                ...selectedDocuments,
                doc
            ])
        }
    }

    return (

        <div
            style={{
                width: "320px",

                background:
                    "linear-gradient(to bottom, #0f172a, #111827)",

                color: "white",

                padding: "24px",

                height: "100vh",

                boxSizing: "border-box",

                display: "flex",

                flexDirection: "column",

                borderRight:
                    "1px solid #1f2937",

                position:
                    window.innerWidth < 768
                        ? "absolute"
                        : "relative",

                left:
                    sidebarOpen
                        ? "0"
                        : "-320px",

                top: 0,

                zIndex: 1000,

                transition:
                    "left 0.3s ease"
            }}
        >

            <h2
                style={{
                    fontSize: "32px",

                    marginBottom: "20px",

                    fontWeight: "bold"
                }}
            >
                RAG Chatbot
            </h2>

            <button

                onClick={createNewChat}

                style={{

                    width: "100%",

                    padding: "14px",

                    borderRadius: "12px",

                    border: "none",

                    backgroundColor: "#2563eb",

                    color: "white",

                    cursor: "pointer",

                    fontWeight: "bold",

                    marginBottom: "20px"
                }}
            >

                + New Chat

            </button>

            <div
                style={{
                    marginBottom: "24px"
                }}
            >

                <h3
                    style={{
                        fontSize: "14px",

                        color: "#9ca3af",

                        marginBottom: "15px",

                        textTransform:
                            "uppercase",

                        letterSpacing: "1px"
                    }}
                >

                    Chats

                </h3>

                <div
                    style={{
                        maxHeight: "220px",

                        overflowY: "auto"
                    }}
                >

                    {
                        chatSessions.map(
                            (chat) => (

                                <div

                                    key={chat.id}

                                    onClick={() =>
                                        setCurrentChatId(
                                            chat.id
                                        )
                                    }

                                    style={{

                                        padding: "12px",

                                        borderRadius:
                                            "10px",

                                        marginBottom:
                                            "10px",

                                        cursor: "pointer",

                                        backgroundColor:

                                            currentChatId ===
                                            chat.id

                                                ? "#2563eb"

                                                : "#1f2937",

                                        transition:
                                            "0.2s",

                                        fontSize:
                                            "14px",

                                        wordBreak:
                                            "break-word"
                                    }}
                                >

                                    {chat.title}

                                </div>
                            )
                        )
                    }

                </div>

            </div>

            <hr
                style={{
                    border:
                        "1px solid #1f2937",

                    marginBottom: "20px"
                }}
            />

            <h3
                style={{
                    fontSize: "14px",

                    color: "#9ca3af",

                    marginBottom: "15px",

                    textTransform:
                        "uppercase",

                    letterSpacing: "1px"
                }}
            >
                Upload Document
            </h3>

            <UploadBox
                onUploadSuccess={
                    onUploadSuccess
                }
            />

            <hr
                style={{
                    border:
                        "1px solid #1f2937",

                    margin:
                        "20px 0"
                }}
            />

            <h3
                style={{
                    fontSize: "14px",

                    color: "#9ca3af",

                    marginBottom: "15px",

                    textTransform:
                        "uppercase",

                    letterSpacing: "1px"
                }}
            >
                Documents
            </h3>

            <div
                style={{
                    overflowY: "auto",

                    flex: 1
                }}
            >

                {
                    documents.length === 0 ? (

                        <p
                            style={{
                                color:
                                    "#9ca3af",

                                fontSize:
                                    "14px"
                            }}
                        >

                            No documents uploaded

                        </p>

                    ) : (

                        documents.map(
                            (
                                doc,
                                index
                            ) => (

                                <div
                                    key={index}

                                    onClick={() =>
                                        toggleDocument(doc)
                                    }

                                    style={{

                                        padding: "14px",

                                        marginBottom: "12px",

                                        backgroundColor:

                                        selectedDocuments.includes(doc)
                                            ? "#2563eb"
                                            : "#1f2937",

                                        borderRadius: "12px",

                                        wordBreak:
                                            "break-word",

                                        border:
                                            "1px solid #374151",

                                        fontSize: "14px",

                                        transition: "0.2s",

                                        cursor: "pointer",

                                        display: "flex",

                                        alignItems: "center",

                                        gap: "10px"
                                    }}
                                >

                                    <span>

                                        {
                                            selectedDocuments.includes(doc)
                                                ? "☑"
                                                : "☐"
                                        }

                                    </span>

                                    <span>
                                        {doc}
                                    </span>

                                </div>
                            )
                        )
                    )
                }

            </div>

        </div>
    )
}

export default Sidebar