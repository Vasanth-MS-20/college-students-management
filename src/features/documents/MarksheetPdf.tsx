import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: { padding: 40 },
  title: { fontSize: 20, marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  text: { fontSize: 12, marginBottom: 5 }
})

const MarksheetPdf = ({ data }: any) => {

  const c = data.content

  return (
    <Document>
      <Page style={styles.page}>

        <Text style={styles.title}>MARKSHEET</Text>

        <Text style={styles.text}>Name: {c.studentName}</Text>
        <Text style={styles.text}>Roll: {c.rollNumber}</Text>

        <Text style={styles.text}>Semester: {c.semester}</Text>

        {c.subjects.map((s: any, i: number) => (
          <View key={i} style={styles.row}>
            <Text>{s.subject}</Text>
            <Text>{s.marksObtained}/{s.maxMarks}</Text>
          </View>
        ))}

        <Text style={styles.text}>Total: {c.totalMarks}</Text>
        <Text style={styles.text}>Percentage: {c.percentage}%</Text>
        <Text style={styles.text}>Result: {c.result}</Text>

      </Page>
    </Document>
  )
}

export default MarksheetPdf