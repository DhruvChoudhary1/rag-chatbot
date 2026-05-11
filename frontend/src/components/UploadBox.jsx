import { useState } from "react"

function UploadBox({onUploadSuccess}) {

    const [selectedFile, setSelectedFile] = useState(null)

    const handleFileChange = (event) => {

        setSelectedFile(event.target.files[0])
    }

    const handleUpload = async () => {

        if (!selectedFile) {

            alert("Please select a file")

            return
        }

        const formData = new FormData()

        formData.append("file", selectedFile)

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/upload",
                {
                    method: "POST",
                    body: formData
                }
            )

            const data = await response.json()

            alert(data.message)
            onUploadSuccess()

        } catch (error) {

            console.error(error)

            alert("Upload failed")
        }
    }

    return (
        <div>

            <input
                type="file"
                onChange={handleFileChange}
                style={{
                    marginBottom:
                        "10px",

                    width: "100%"
                }}
            />

            <button onClick={handleUpload}
                style={{
                    width: "100%",

                    padding: "10px",

                    borderRadius:
                        "8px",

                    border: "none",

                    backgroundColor:
                        "#007bff",

                    color: "white",

                    cursor: "pointer"
                }}
            >
                Upload
            </button>

        </div>
    )
}

export default UploadBox