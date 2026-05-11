import ReactMarkdown from "react-markdown"

import {
    Prism as SyntaxHighlighter
} from "react-syntax-highlighter"

import {
    oneDark
} from "react-syntax-highlighter/dist/esm/styles/prism"

function MessageBubble({
    sender,
    text,
    sources = []
}) {

    const isUser =
        sender === "User"

    return (

        <div
            style={{
                display: "flex",

                justifyContent:
                    isUser
                        ? "flex-end"
                        : "flex-start"
            }}
        >

            <div
                style={{

                    background:
                        isUser
                            ? "linear-gradient(to right, #2563eb, #1d4ed8)"
                            : "#f3f4f6",

                    color:
                        isUser
                            ? "white"
                            : "#111827",

                    padding: "16px 20px",

                    border:
                        isUser
                            ? "none"
                            : "1px solid #e5e7eb",

                    borderRadius: "18px",

                    maxWidth:
                        window.innerWidth < 768
                            ? "90%"
                            : "65%",

                    fontSize: "15px",

                    lineHeight: "1.6",

                    boxShadow:
                        "0 1px 3px rgba(0,0,0,0.08)",

                    overflowX: "auto"
                }}
            >

                <ReactMarkdown

                    components={{

                        code({
                            inline,
                            className,
                            children,
                            ...props
                        }) {

                            const match =
                                /language-(\w+)/.exec(
                                    className || ""
                                )

                            return !inline &&
                                match ? (

                                <SyntaxHighlighter
                                    style={oneDark}

                                    language={
                                        match[1]
                                    }

                                    PreTag="div"

                                    customStyle={{
                                        borderRadius:
                                            "12px",

                                        padding:
                                            "16px",

                                        fontSize:
                                            "14px"
                                    }}

                                    {...props}
                                >

                                    {String(children)
                                        .replace(
                                            /\n$/,
                                            ""
                                        )}

                                </SyntaxHighlighter>

                            ) : (

                                <code
                                    style={{
                                        backgroundColor:
                                            "#e5e7eb",

                                        padding:
                                            "2px 6px",

                                        borderRadius:
                                            "6px",

                                        fontSize:
                                            "14px",

                                        color:
                                            "#111827"
                                    }}

                                    {...props}
                                >

                                    {children}

                                </code>
                            )
                        }
                    }}

                >

                    {text}

                </ReactMarkdown>

                {
                    sources.length > 0 && (

                        <div
                            style={{
                                marginTop: "18px",

                                borderTop:
                                    "1px solid rgba(0,0,0,0.1)",

                                paddingTop: "14px"
                            }}
                        >

                            <p
                                style={{
                                    fontSize: "13px",

                                    fontWeight:
                                        "bold",

                                    marginBottom:
                                        "10px"
                                }}
                            >

                                Sources

                            </p>

                            {
                                sources.map(
                                    (
                                        source,
                                        index
                                    ) => (

                                        <div
                                            key={index}

                                            style={{
                                                backgroundColor:
                                                    "rgba(255,255,255,0.7)",

                                                padding:
                                                    "10px",

                                                borderRadius:
                                                    "10px",

                                                marginBottom:
                                                    "10px",

                                                fontSize:
                                                    "13px",

                                                color:
                                                    "#111827"
                                            }}
                                        >

                                            <strong>
                                                {
                                                    source.document
                                                }
                                            </strong>

                                            <p>
                                                Page:
                                                {" "}
                                                {
                                                    source.page
                                                }
                                            </p>

                                            <p>
                                                {
                                                    source.text
                                                }
                                            </p>

                                        </div>
                                    )
                                )
                            }

                        </div>
                    )
                }

            </div>

        </div>
    )
}

export default MessageBubble