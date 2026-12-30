import fs from 'node:fs'
import path from 'node:path'
import PDFDocument from 'pdfkit'

const output = path.resolve('public/Maru-Ambachew-CV.pdf')
fs.mkdirSync(path.dirname(output), { recursive: true })

const doc = new PDFDocument({ size: 'A4', margins: { top: 44, bottom: 44, left: 48, right: 48 }, compress: true })
const stream = fs.createWriteStream(output)
doc.pipe(stream)

doc.font('Helvetica-Bold').fontSize(24).fillColor('#111827').text('MARU AMBACHEW')
doc.moveDown(0.15)
doc.font('Helvetica').fontSize(10).fillColor('#2563eb').text('Computer Science Graduate')
doc.moveDown(0.45)
doc.fillColor('#374151').text('Email: pergaamba03@gmail.com')
doc.text('Phone: 0906681326')
doc.text('Location: Gondar, Ethiopia')
doc.text('GitHub: https://github.com/ambachew123')

function section(title) {
  doc.moveDown(0.7)
  doc.font('Helvetica-Bold').fontSize(12).fillColor('#111827').text(title.toUpperCase())
  doc.moveDown(0.15)
  doc.moveTo(doc.page.margins.left, doc.y).lineTo(547, doc.y).strokeColor('#d1d5db').lineWidth(0.7).stroke()
  doc.moveDown(0.28)
  doc.font('Helvetica').fontSize(10).fillColor('#374151')
}

section('Profile')
doc.text('Computer Science graduate building dependable web applications with JavaScript, React, Node.js, Express.js, and Neon Database (PostgreSQL).')

section('Education')
doc.font('Helvetica-Bold').text('BSc in Computer Science')
doc.font('Helvetica').text('GPA: 3.47')
doc.text('University: UOG')
doc.text('Graduation year: [Add year]')
doc.moveDown(0.25)
doc.font('Helvetica-Bold').text('Grade 12 National Exam')
doc.font('Helvetica').text('440 points')

section('Work Experience')
doc.font('Helvetica-Bold').text('ICT Teacher')
doc.font('Helvetica').text('[School name] | [Dates]')
doc.moveDown(0.25)
doc.font('Helvetica-Bold').text('Secretary')
doc.font('Helvetica').text('[Organization name] | [Dates]')

section('Skills')
doc.text('JavaScript, React, Node.js, Express.js, Neon Database, PostgreSQL, Database Management, ICT, Communication')

section('Projects')
doc.font('Helvetica-Bold').text('TourGo')
doc.font('Helvetica').text('Tourism and booking platform for discovering experiences around Gondar, Ethiopia.')
doc.text('Live demo: https://tourgo-eta.vercel.app')
doc.text('GitHub: https://github.com/ambachew123')
doc.moveDown(0.25)
doc.font('Helvetica-Bold').text('Portfolio / Full-Stack Project')
doc.font('Helvetica').text('Full-stack project placeholder; add project description and live demo URL.')
doc.text('GitHub: https://github.com/ambachew123')

doc.end()

stream.on('finish', () => {
  const size = fs.statSync(output).size
  console.log(`Generated ${output} (${size} bytes)`)
})
