import { Document, Page, Text, StyleSheet } from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: { padding: 40 },
  title: { fontSize: 20, marginBottom: 20 },
  text: { fontSize: 12, marginBottom: 5 }
})

const TcPdf = ({ data }: any) => {

  const c = data.content

  return (
    <Document>
      <Page style={styles.page}>

        <Text style={styles.title}>TRANSFER CERTIFICATE</Text>

        <Text style={styles.text}>Student: {c.studentName}</Text>
        <Text style={styles.text}>Roll Number: {c.rollNumber}</Text>
        <Text style={styles.text}>Department: {c.department}</Text>

        <Text style={styles.text}>
          Admission Date: {c.admissionDate}
        </Text>

        <Text style={styles.text}>
          Leaving Date: {c.leavingDate}
        </Text>

        <Text style={styles.text}>
          Reason: {c.reasonForLeaving}
        </Text>

        <Text style={styles.text}>
          Conduct: {c.conduct}
        </Text>

        <Text style={styles.text}>
          Principal: {c.principalName}
        </Text>

      </Page>
    </Document>
  )
}

export default TcPdf