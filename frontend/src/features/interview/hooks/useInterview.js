import { getAllInterviewReports, generateInterviewReport, getInterviewReportById} from "../services/interview.api"
import { useContext } from "react"
import { InterviewContext } from "../interview.context"



export const InterviewContext = () => {
  
const context = useContext(InterviewContext) 

if(!context) {
    throw new Error("useInterview must be used within an InterviewProvider")
}

const { loading, setLoading, report, setReport, reports, setReports} = context

const generateReport = async({ jobDescription, selfDescription, resumeFile }) => {
    setLoading(true)
    let response = null
    try{
        const response = await generateInterview({ jobDescription, selfDescription, resumeFile})
        setReport(response.interviewReport)
    }
    catch(err){
        console.log(error)
    }
    finally {
        setLoading(false)
    }
    return response.interviewReport
}

const getReportById = async (interviewId) => {
    setLoading(true)
    let response = null
    try{
        const response = await getInterviewReportById(interviewId)
        setReport(response.interviewReport)
    } catch(error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
    return response.interviewReport
}


const getReports = async () => {
    setLoading(true)
    let response = null
    try {
        const response = await getAllInterviewReports()
        setReports(response.interviewReports)
    } catch(error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
    return response.interviewReports 
}

return { loading, report, reports, generationReport, getReportsById, getReports}

}
