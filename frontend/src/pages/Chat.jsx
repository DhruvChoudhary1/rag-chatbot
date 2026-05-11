import {
    useEffect,
    useState
} from "react"

import Sidebar from "../components/Sidebar"
import ChatWindow from "../components/ChatWindow"
import ChatInput from "../components/ChatInput"

import {
    sendChatMessage,
    getDocuments
} from "../services/api"

function Chat() {

    const [chatSessions, setChatSessions] =
        useState(() => {

            const saved =
                localStorage.getItem(
                    "chat_sessions"
                )

            return saved
                ? JSON.parse(saved)
                : []
        })

    const [currentChatId, setCurrentChatId] =
        useState(null)

    const currentChat =
        chatSessions.find(
            (chat) =>
                chat.id === currentChatId
        )

    const messages =
        currentChat?.messages || []

    const [loading, setLoading] =
        useState(false)

    const [documents, setDocuments] =
        useState(() => {

            const saved =
                localStorage.getItem(
                    "documents"
                )

            return saved
                ? JSON.parse(saved)
                : []
        })
    const [selectedDocuments,setSelectedDocuments] =
        useState([])

    const [sidebarOpen, setSidebarOpen] =
        useState(true)

    async function loadDocuments() {

        try {

            const data =
                await getDocuments()

            setDocuments(data.documents)

            localStorage.setItem(
                "documents",
                JSON.stringify(data.documents)
            )

        } catch (error) {

            console.error(
                "Failed to load documents:",
                error
            )
        }
    }
    

    function createNewChat() {

        const newChat = {

            id: Date.now(),

            title: "New Chat",

            messages: []
        }

        const updatedChats = [
            newChat,
            ...chatSessions
        ]

        setChatSessions(updatedChats)

        setCurrentChatId(newChat.id)
    }

    useEffect(() => {

        if (
            chatSessions.length === 0
        ) {

            createNewChat()

        } else if (!currentChatId) {

            setCurrentChatId(
                chatSessions[0].id
            )
        }

    }, [])

    useEffect(() => {

        loadDocuments()

    }, [])
    useEffect(() => {

        setSelectedDocuments(documents)

    }, [documents])

    useEffect(() => {

        localStorage.setItem(
            "chat_sessions",
            JSON.stringify(chatSessions)
        )

    }, [chatSessions])

    useEffect(() => {

        function handleResize() {

            if (window.innerWidth < 768) {

                setSidebarOpen(false)

            } else {

                setSidebarOpen(true)
            }
        }

        handleResize()

        window.addEventListener(
            "resize",
            handleResize
        )

        return () => {

            window.removeEventListener(
                "resize",
                handleResize
            )
        }

    }, [])

    async function handleSend(message) {

        const userMessage = {
            sender: "User",
            text: message
        }

        setChatSessions((prev) =>

            prev.map((chat) => {

                if (
                    chat.id === currentChatId
                ) {

                    return {

                        ...chat,

                        title:
                            chat.messages.length === 0
                                ? message.slice(0, 30)
                                : chat.title,

                        messages: [
                            ...chat.messages,
                            userMessage
                        ]
                    }
                }

                return chat
            })
        )

        setLoading(true)

        try {

            const response =
                await sendChatMessage(message, selectedDocuments)

            const aiMessage = {

                sender: "AI",

                text: response.answer,

                sources:
                    response.sources || []
            }

            setChatSessions((prev) =>

                prev.map((chat) => {

                    if (
                        chat.id === currentChatId
                    ) {

                        return {

                            ...chat,

                            messages: [
                                ...chat.messages,
                                aiMessage
                            ]
                        }
                    }

                    return chat
                })
            )

        } catch (error) {

            console.error(error)

        } finally {

            setLoading(false)
        }
    }

    function clearChat() {

        setChatSessions((prev) =>

            prev.map((chat) => {

                if (
                    chat.id === currentChatId
                ) {

                    return {

                        ...chat,

                        messages: []
                    }
                }

                return chat
            })
        )
    }

    return (

        <div
            style={{
                display: "flex",

                width: "100vw",

                height: "100vh",

                overflow: "hidden",

                backgroundColor: "#f5f7fb"
            }}
        >

            <Sidebar

                documents={documents}

                onUploadSuccess={
                    loadDocuments
                }

                sidebarOpen={
                    sidebarOpen
                }

                setSidebarOpen={
                    setSidebarOpen
                }

                chatSessions={
                    chatSessions
                }

                currentChatId={
                    currentChatId
                }

                setCurrentChatId={
                    setCurrentChatId
                }

                createNewChat={
                    createNewChat
                }
                selectedDocuments={
                    selectedDocuments
                }               

                setSelectedDocuments={
                    setSelectedDocuments
                }
            />

            <div
                style={{
                    flex: 1,

                    padding: "24px",

                    display: "flex",

                    flexDirection: "column",

                    gap: "20px",

                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        display: "flex",

                        justifyContent:
                            "space-between",

                        gap: "16px",

                        alignItems:
                            "center"
                    }}
                >

                    {
                        window.innerWidth < 768 && (

                            <button
                                onClick={() =>
                                    setSidebarOpen(
                                        !sidebarOpen
                                    )
                                }

                                style={{
                                    padding:
                                        "10px 14px",

                                    borderRadius:
                                        "10px",

                                    border: "none",

                                    backgroundColor:
                                        "#2563eb",

                                    color: "white",

                                    cursor: "pointer",

                                    marginRight:
                                        "12px"
                                }}
                            >

                                ☰

                            </button>
                        )
                    }

                    <h1
                        style={{
                            fontSize: "36px",

                            fontWeight:
                                "bold",

                            color: "#111827"
                        }}
                    >
                        AI Chat
                    </h1>

                    <button
                        onClick={clearChat}

                        style={{
                            padding:
                                "12px 18px",

                            borderRadius:
                                "12px",

                            border:
                                "1px solid #ddd",

                            backgroundColor:
                                "white",

                            cursor: "pointer",

                            fontWeight:
                                "600"
                        }}
                    >
                        Clear Chat
                    </button>

                </div>

                <ChatWindow
                    messages={messages}
                    loading={loading}
                />

                <ChatInput
                    onSend={handleSend}
                    loading={loading}
                />

            </div>

        </div>
    )
}

export default Chat