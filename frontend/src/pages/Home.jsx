import{ useEffect, useState} from "react"
import{ getBackendStatus, getDocuments } from "../services/api"
import UploadBox from "../components/UploadBox"
import DocumentList from "../components/DocumentList"
function Home() {
    const[status, setStatus] = useState("Loading...")
    const[documents, setDocuments] = useState([])
    async function loadDocuments() {

        const documentData =
            await getDocuments()

        setDocuments(
            documentData.documents
        )
    }
    useEffect(() => {
        async function fetchStatus(){
            const data = await getBackendStatus()

            setStatus(data.status)
            const documentData = await getDocuments()
            setDocuments(documentData.documents)
        }
        

        fetchStatus()
    }, [])

    return (
        <div>
            <h1>RAG Chatbot</h1>
            <p>{status}</p>
            <UploadBox
             onUploadSuccess={loadDocuments}
             />
            <DocumentList documents={documents} />
        </div>
    )
}

export default Home