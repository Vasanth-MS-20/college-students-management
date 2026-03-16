/* eslint-disable @typescript-eslint/no-explicit-any */
import { Document, Page, Text, StyleSheet } from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: { padding: 40 },
  title: { fontSize: 20, marginBottom: 20 },
  text: { fontSize: 12, marginBottom: 5 }
})

const BonafidePdf = ({ data }: any) => {

  const c = data.content

  return (
    <Document>
      <Page style={styles.page}>

        <Text style={styles.title}>BONAFIDE CERTIFICATE</Text>

        <Text style={styles.text}>
          This is to certify that {c.studentName}
        </Text>

        <Text style={styles.text}>
          Roll Number: {c.rollNumber}
        </Text>

        <Text style={styles.text}>
          Department: {c.department}
        </Text>

        <Text style={styles.text}>
          Year: {c.year}
        </Text>

        <Text style={styles.text}>
          Purpose: {c.purpose}
        </Text>

        <Text style={styles.text}>
          Place: {c.issuePlace}
        </Text>

        <Text style={styles.text}>
          Principal: {c.principalName}
        </Text>

      </Page>
    </Document>
  )
}

export default BonafidePdf