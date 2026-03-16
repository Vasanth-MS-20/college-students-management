export type DocumentType =
  | "BONAFIDE"
  | "TRANSFER_CERTIFICATE"
  | "MARKSHEET"

export type TcContent =  {
  "certificateNo": string,
  "studentName": string,
  "rollNumber": string,
  "department": string,
  "admissionDate": string,
  "leavingDate": string,
  "reasonForLeaving": string,
  "conduct": string,
  "issuedBy": string,
  "principalName": string
}

export type BonafideContent = {
  "certificateNo": string,
  "studentName": string,
  "rollNumber": string,
  "department": string,
  "year": number,
  "purpose": string,
  "issuePlace": string,
  "principalName": string
}

export type Subject = {
  "subject": string,
  "marksObtained": number,
  "maxMarks": number
}

export type MarksheetContent = {
  "studentName": string,
  "rollNumber": string,
  "semester": number,
  "subjects": Subject[],
  "totalMarks": number,
  "maxTotal": number,
  "percentage": number,
  "result": string
}


        

export type DocumentOfStudent = {
  id: number
  studentId: number
  documentType: DocumentType
  issueDate: string
  content: TcContent | BonafideContent | MarksheetContent
  createdBy: number
}