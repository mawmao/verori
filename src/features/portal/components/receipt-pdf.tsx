import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer"

export interface ReceiptEvent {
  label: string // e.g. "Created", "First viewed", "Approved"
  timestamp: string // ISO 8601, e.g. "2026-11-21T23:44:12Z"
  detail?: string // optional; only rendered when present
}

export interface ReceiptData {
  receiptId: string
  title: string
  status: "approved" | "changes_requested" | "viewed" | "sent"
  senderName: string
  senderEmail?: string
  recipientName: string
  recipientEmail?: string
  contextNote?: string
  fileName: string
  fileSizeFormatted: string
  sha256?: string
  events: ReceiptEvent[]
  recipientComment?: string
  verifyUrl: string
  qrDataUrl?: string
  generatedAt: string
  localTimeZone?: string
}

const INK = "#18181B"
const MUTED = "#71717A"
const RULE = "#D4D4D8"

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#FFFFFF",
    color: INK,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.4,
    paddingTop: 44,
    paddingBottom: 64,
    paddingHorizontal: 48,
  },

  // Header
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    borderBottomWidth: 1,
    borderBottomColor: INK,
    paddingBottom: 8,
  },
  brand: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    letterSpacing: 2.4,
  },
  headerMeta: {
    fontFamily: "Courier",
    fontSize: 8.5,
    color: MUTED,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 18,
  },
  docTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 20,
    letterSpacing: -0.3,
  },
  statusBox: {
    borderWidth: 1,
    borderColor: INK,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  statusText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  subject: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
    marginTop: 8,
  },
  contextNote: {
    color: MUTED,
    fontSize: 9,
    marginTop: 2,
  },

  // Sections
  sectionLabel: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.5,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: MUTED,
    marginTop: 20,
    marginBottom: 5,
    paddingBottom: 3,
    borderBottomWidth: 0.5,
    borderBottomColor: RULE,
  },

  // Key/value rows
  kvRow: {
    flexDirection: "row",
    paddingVertical: 3.5,
  },
  kvLabel: {
    width: 104,
    color: MUTED,
    fontSize: 9,
  },
  kvValue: {
    flex: 1,
  },
  kvStrong: {
    fontFamily: "Helvetica-Bold",
  },
  kvSub: {
    color: MUTED,
    fontSize: 9,
  },
  mono: {
    fontFamily: "Courier",
    fontSize: 9,
  },

  // Timeline
  tlRow: {
    flexDirection: "row",
    paddingVertical: 4.5,
    borderBottomWidth: 0.5,
    borderBottomColor: RULE,
  },
  tlLabelCol: {
    width: 104,
  },
  tlLabel: {
    fontFamily: "Helvetica-Bold",
  },
  tlDetail: {
    color: MUTED,
    fontSize: 8.5,
  },
  tlTimeCol: {
    flex: 1,
    alignItems: "flex-end",
  },
  tlTime: {
    fontFamily: "Courier",
    fontSize: 9,
  },
  tlLocal: {
    fontFamily: "Courier",
    fontSize: 8,
    color: MUTED,
  },

  comment: {
    marginTop: 8,
    fontSize: 9,
    color: MUTED,
  },
  commentText: {
    fontFamily: "Helvetica-Oblique",
    color: INK,
  },

  // Verify
  verifyRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qr: {
    width: 74,
    height: 74,
    marginRight: 14,
  },
  verifyText: {
    flex: 1,
  },
  verifyUrl: {
    fontFamily: "Courier",
    fontSize: 9.5,
    marginBottom: 4,
  },
  verifyNote: {
    color: MUTED,
    fontSize: 9,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 48,
    right: 48,
    borderTopWidth: 0.5,
    borderTopColor: INK,
    paddingTop: 6,
  },
  footerText: {
    fontSize: 7.5,
    color: MUTED,
    lineHeight: 1.45,
  },
  footerBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 3,
  },
})

function fmtUtc(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return `${d.toISOString().replace("T", " ").slice(0, 19)} UTC`
}

function fmtLocal(iso: string, timeZone?: string): string | null {
  if (!timeZone) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZoneName: "short",
    }).format(d)
  } catch {
    return null
  }
}

const STATUS_LABEL: Record<ReceiptData["status"], string> = {
  approved: "Approved",
  changes_requested: "Changes requested",
  viewed: "Viewed, no response",
  sent: "Sent, not yet viewed",
}

export function ReceiptPdf({ data }: { data: ReceiptData }) {
  const fingerprint = data.sha256?.toLowerCase()
  const fpLines = fingerprint
    ? [fingerprint.slice(0, 32), fingerprint.slice(32)]
    : []

  const comment =
    data.recipientComment && data.recipientComment.length > 280
      ? `${data.recipientComment.slice(0, 277)}...`
      : data.recipientComment

  return (
    <Document
      title={`Delivery receipt — ${data.title}`}
      author="Verori"
      subject={`Delivery receipt ${data.receiptId}`}
    >
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.brand}>VERORI</Text>
          <Text style={styles.headerMeta}>{data.receiptId}</Text>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.docTitle}>Delivery receipt</Text>
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>{STATUS_LABEL[data.status]}</Text>
          </View>
        </View>
        <Text style={styles.subject}>{data.title}</Text>
        {data.contextNote ? (
          <Text style={styles.contextNote}>{data.contextNote}</Text>
        ) : null}

        {/* Parties */}
        <Text style={styles.sectionLabel}>Parties</Text>
        <View style={styles.kvRow}>
          <Text style={styles.kvLabel}>Sender</Text>
          <View style={styles.kvValue}>
            <Text style={styles.kvStrong}>{data.senderName}</Text>
            {data.senderEmail ? <Text style={styles.kvSub}>{data.senderEmail}</Text> : null}
          </View>
        </View>
        <View style={styles.kvRow}>
          <Text style={styles.kvLabel}>Recipient</Text>
          <View style={styles.kvValue}>
            <Text style={styles.kvStrong}>{data.recipientName}</Text>
            {data.recipientEmail ? (
              <Text style={styles.kvSub}>{data.recipientEmail}</Text>
            ) : null}
            <Text style={styles.kvSub}>As entered by the sender; not verified.</Text>
          </View>
        </View>

        {/* Deliverable */}
        <Text style={styles.sectionLabel}>Deliverable</Text>
        <View style={styles.kvRow}>
          <Text style={styles.kvLabel}>File</Text>
          <Text style={[styles.kvValue, styles.mono]}>{data.fileName}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={styles.kvLabel}>Size</Text>
          <Text style={[styles.kvValue, styles.mono]}>{data.fileSizeFormatted}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={styles.kvLabel}>SHA-256</Text>
          <View style={styles.kvValue}>
            {fingerprint ? (
              fpLines.map((line, i) => (
                <Text key={i} style={styles.mono}>
                  {line}
                </Text>
              ))
            ) : (
              <Text style={styles.kvSub}>Not recorded</Text>
            )}
          </View>
        </View>

        {/* Timeline */}
        <Text style={styles.sectionLabel}>Timeline</Text>
        {data.events.map((event, idx) => {
          const local = fmtLocal(event.timestamp, data.localTimeZone)
          return (
            <View
              key={`${event.label}-${event.timestamp}-${idx}`}
              style={styles.tlRow}
              wrap={false}
            >
              <View style={styles.tlLabelCol}>
                <Text style={styles.tlLabel}>{event.label}</Text>
                {event.detail ? <Text style={styles.tlDetail}>{event.detail}</Text> : null}
              </View>
              <View style={styles.tlTimeCol}>
                <Text style={styles.tlTime}>{fmtUtc(event.timestamp)}</Text>
                {local ? <Text style={styles.tlLocal}>{local}</Text> : null}
              </View>
            </View>
          )
        })}
        {comment ? (
          <Text style={styles.comment}>
            Recipient comment (unverified):{" "}
            <Text style={styles.commentText}>&ldquo;{comment}&rdquo;</Text>
          </Text>
        ) : null}

        {/* Verify */}
        <Text style={styles.sectionLabel}>Verify</Text>
        <View style={styles.verifyRow} wrap={false}>
          {data.qrDataUrl ? <Image src={data.qrDataUrl} style={styles.qr} /> : null}
          <View style={styles.verifyText}>
            <Text style={styles.verifyUrl}>{data.verifyUrl}</Text>
            <Text style={styles.verifyNote}>
              Verification confirms that this record is unchanged and matches the file
              fingerprint above.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            A system-generated record of activity on this Verori link. It shows that the file was
            opened and a response was submitted. It is not a legal signature and does not verify
            the recipient&rsquo;s identity.
          </Text>
          <View style={styles.footerBottom}>
            <Text style={styles.footerText}>Issued {fmtUtc(data.generatedAt)}</Text>
            <Text
              style={styles.footerText}
              render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
            />
          </View>
        </View>
      </Page>
    </Document>
  )
}
