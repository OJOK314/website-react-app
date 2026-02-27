import { useState } from "react";

const COLORS = {
  bg: "#F7F4EF",
  surface: "#FFFFFF",
  ink: "#1A1A2E",
  muted: "#6B7280",
  accent: "#C9A84C",
  accentLight: "#F5EDD3",
  border: "#E5E0D8",
  pass: "#2D6A4F",
  fail: "#C0392B",
  passLight: "#D8F3DC",
  failLight: "#FDECEA",
  blue: "#2C3E8C",
  blueLight: "#EEF1FF",
};

// Mock student data
const MOCK_STUDENTS = [
  {
    id: "STU001",
    name: "Amara Nakato",
    class: "S.4 East",
    term: "Term 2",
    year: "2024",
    photo: null,
    subjects: [
      { name: "Mathematics", score: 88, grade: "A", remarks: "Excellent" },
      { name: "English Language", score: 76, grade: "B", remarks: "Very Good" },
      { name: "Biology", score: 91, grade: "A", remarks: "Outstanding" },
      { name: "Chemistry", score: 72, grade: "B", remarks: "Good" },
      { name: "Physics", score: 65, grade: "C", remarks: "Satisfactory" },
      { name: "History", score: 83, grade: "A", remarks: "Excellent" },
      { name: "Geography", score: 70, grade: "B", remarks: "Good" },
      { name: "Computer Studies", score: 95, grade: "A", remarks: "Outstanding" },
    ],
  },
  {
    id: "STU002",
    name: "Kato Emmanuel",
    class: "S.4 West",
    term: "Term 2",
    year: "2024",
    photo: null,
    subjects: [
      { name: "Mathematics", score: 54, grade: "C", remarks: "Satisfactory" },
      { name: "English Language", score: 68, grade: "C", remarks: "Satisfactory" },
      { name: "Biology", score: 45, grade: "D", remarks: "Below Average" },
      { name: "Chemistry", score: 40, grade: "F", remarks: "Needs Improvement" },
      { name: "Physics", score: 58, grade: "C", remarks: "Satisfactory" },
      { name: "History", score: 72, grade: "B", remarks: "Good" },
      { name: "Geography", score: 61, grade: "C", remarks: "Satisfactory" },
      { name: "Computer Studies", score: 77, grade: "B", remarks: "Very Good" },
    ],
  },
  {
    id: "STU003",
    name: "Nalwanga Grace",
    class: "S.6 Science",
    term: "Term 1",
    year: "2024",
    photo: null,
    subjects: [
      { name: "Mathematics", score: 97, grade: "A", remarks: "Outstanding" },
      { name: "Physics", score: 92, grade: "A", remarks: "Outstanding" },
      { name: "Chemistry", score: 89, grade: "A", remarks: "Excellent" },
      { name: "Biology", score: 85, grade: "A", remarks: "Excellent" },
      { name: "General Paper", score: 74, grade: "B", remarks: "Very Good" },
    ],
  },
];


function gradeColor(grade) {
  if (["A", "B"].includes(grade)) return { bg: COLORS.passLight, text: COLORS.pass };
  if (grade === "C") return { bg: COLORS.blueLight, text: COLORS.blue };
  return { bg: COLORS.failLight, text: COLORS.fail };
}

function getAverage(subjects) {
  if (!subjects.length) return 0;
  return Math.round(subjects.reduce((s, sub) => s + sub.score, 0) / subjects.length);
}

function getPosition(avg) {
  if (avg >= 80) return "1st Division";
  if (avg >= 65) return "2nd Division";
  if (avg >= 50) return "3rd Division";
  if (avg >= 40) return "4th Division";
  return "Failed";
}

function ScoreBar({ score }) {
  return (
    <div style={{
      width: "100%", height: 6, background: COLORS.border, borderRadius: 99, overflow: "hidden"
    }}>
      <div style={{
        height: "100%",
        width: `${score}%`,
        background: score >= 70 ? COLORS.pass : score >= 50 ? COLORS.blue : COLORS.fail,
        borderRadius: 99,
        transition: "width 0.8s ease",
      }} />
    </div>
  );
}

function ResultCard({ student, onBack }) {
  const avg = getAverage(student.subjects);
  const position = getPosition(avg);
  const isPassing = avg >= 50;

  return (
    <div style={{ maxWidth: 820, margin: "0 auto" }}>
      {/* Header Strip */}
      <div style={{
        background: COLORS.ink,
        borderRadius: "16px 16px 0 0",
        padding: "28px 36px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div>
          <div style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: COLORS.accent,
            textTransform: "uppercase",
            marginBottom: 6,
          }}>Academic Report Card</div>
          <div style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 26,
            color: "#fff",
            fontWeight: 700,
          }}>African College of commerce and technology</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>
            {student.term} — Academic Year {student.year}
          </div>
        </div>
        <div style={{
          textAlign: "right",
          borderLeft: `1px solid rgba(255,255,255,0.1)`,
          paddingLeft: 28,
        }}>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>Student ID</div>
          <div style={{ color: COLORS.accent, fontFamily: "monospace", fontSize: 18, fontWeight: 700 }}>{student.id}</div>
        </div>
      </div>

      {/* Student Info */}
      <div style={{
        background: COLORS.accentLight,
        padding: "20px 36px",
        display: "flex",
        gap: 40,
        borderBottom: `1px solid ${COLORS.border}`,
      }}>
        {[
          { label: "Student Name", value: student.name },
          { label: "Class", value: student.class },
          { label: "Term", value: student.term },
          { label: "Year", value: student.year },
        ].map(({ label, value }) => (
          <div key={label}>
            <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.muted, marginBottom: 2 }}>{label}</div>
            <div style={{ fontWeight: 700, color: COLORS.ink, fontSize: 15, fontFamily: "'Playfair Display', Georgia, serif" }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Subjects Table */}
      <div style={{ background: COLORS.surface, padding: "28px 36px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${COLORS.ink}` }}>
              {["Subject", "Score (/100)", "Performance", "Grade", "Remarks"].map(h => (
                <th key={h} style={{
                  textAlign: h === "Subject" ? "left" : "center",
                  padding: "10px 12px",
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: COLORS.muted,
                  fontWeight: 600,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {student.subjects.map((sub, i) => {
              const gc = gradeColor(sub.grade);
              return (
                <tr key={i} style={{
                  borderBottom: `1px solid ${COLORS.border}`,
                  background: i % 2 === 0 ? "transparent" : "rgba(247,244,239,0.5)",
                }}>
                  <td style={{ padding: "14px 12px", fontWeight: 600, color: COLORS.ink, fontSize: 14 }}>
                    {sub.name}
                  </td>
                  <td style={{ padding: "14px 12px", textAlign: "center", fontFamily: "monospace", fontSize: 16, fontWeight: 700, color: COLORS.ink }}>
                    {sub.score}
                  </td>
                  <td style={{ padding: "14px 24px", width: 160 }}>
                    <ScoreBar score={sub.score} />
                  </td>
                  <td style={{ padding: "14px 12px", textAlign: "center" }}>
                    <span style={{
                      display: "inline-block",
                      background: gc.bg,
                      color: gc.text,
                      fontWeight: 800,
                      fontSize: 14,
                      borderRadius: 6,
                      padding: "2px 12px",
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}>{sub.grade}</span>
                  </td>
                  <td style={{ padding: "14px 12px", textAlign: "center", color: COLORS.muted, fontSize: 13 }}>
                    {sub.remarks}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      <div style={{
        background: COLORS.ink,
        borderRadius: "0 0 16px 16px",
        padding: "24px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", gap: 48 }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Average Score</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 36, fontWeight: 700, color: COLORS.accent }}>{avg}%</div>
          </div>
          <div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Division</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: isPassing ? "#6EE7A0" : "#FF8A80" }}>{position}</div>
          </div>
          <div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Total Subjects</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 36, fontWeight: 700, color: "#fff" }}>{student.subjects.length}</div>
          </div>
        </div>
        <button onClick={onBack} style={{
          background: "transparent",
          border: `1px solid rgba(255,255,255,0.3)`,
          color: "#fff",
          padding: "10px 24px",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 13,
          letterSpacing: "0.08em",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.1)"}
          onMouseLeave={e => e.target.style.background = "transparent"}
        >← Back to Search</button>
      </div>
    </div>
  );
}

function StudentCard({ student, onClick }) {
  const avg = getAverage(student.subjects);
  const position = getPosition(avg);
  const isPassing = avg >= 50;

  return (
    <div onClick={onClick} style={{
      background: COLORS.surface,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 12,
      padding: "20px 24px",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      gap: 20,
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = COLORS.accent;
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = COLORS.border;
        e.currentTarget.style.transform = "none";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: "50%",
        background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.blue})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 18, fontWeight: 700, color: "#fff", flexShrink: 0,
      }}>
        {student.name.charAt(0)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.ink }}>{student.name}</div>
        <div style={{ color: COLORS.muted, fontSize: 13 }}>{student.class} · {student.id}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800, fontSize: 22, color: isPassing ? COLORS.pass : COLORS.fail }}>{avg}%</div>
        <div style={{ fontSize: 11, color: COLORS.muted }}>{position}</div>
      </div>
      <div style={{ color: COLORS.muted, fontSize: 20 }}>›</div>
    </div>
  );
}

// Add Student Modal
function AddStudentModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    id: "", name: "", class: "", term: "Term 1", year: "2024",
    subjects: [{ name: "", score: "", grade: "", remarks: "" }],
  });

  const gradeFromScore = (s) => {
    const n = parseInt(s);
    if (n >= 80) return "A";
    if (n >= 65) return "B";
    if (n >= 50) return "C";
    if (n >= 40) return "D";
    return "F";
  };

  const remarksFromScore = (s) => {
    const n = parseInt(s);
    if (n >= 90) return "Outstanding";
    if (n >= 80) return "Excellent";
    if (n >= 65) return "Very Good";
    if (n >= 50) return "Satisfactory";
    if (n >= 40) return "Below Average";
    return "Needs Improvement";
  };

  const updateSubject = (i, field, val) => {
    const subs = [...form.subjects];
    subs[i] = { ...subs[i], [field]: val };
    if (field === "score") {
      subs[i].grade = gradeFromScore(val);
      subs[i].remarks = remarksFromScore(val);
    }
    setForm({ ...form, subjects: subs });
  };

  const addSubject = () => setForm({ ...form, subjects: [...form.subjects, { name: "", score: "", grade: "", remarks: "" }] });
  const removeSubject = (i) => setForm({ ...form, subjects: form.subjects.filter((_, idx) => idx !== i) });

  const handleSubmit = () => {
    if (!form.id || !form.name || !form.class) return;
    const validSubs = form.subjects.filter(s => s.name && s.score);
    onAdd({ ...form, subjects: validSubs.map(s => ({ ...s, score: parseInt(s.score) })) });
    onClose();
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(26,26,46,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 24, backdropFilter: "blur(4px)",
    }}>
      <div style={{
        background: COLORS.surface, borderRadius: 16, width: "100%", maxWidth: 560,
        maxHeight: "90vh", overflow: "auto",
        boxShadow: "0 32px 80px rgba(0,0,0,0.3)",
      }}>
        <div style={{ padding: "28px 32px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: COLORS.ink }}>Add Student Result</div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: COLORS.muted }}>×</button>
        </div>

        <div style={{ padding: "24px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Student ID", key: "id", placeholder: "e.g. STU004" },
              { label: "Full Name", key: "name", placeholder: "Full name" },
              { label: "Class", key: "class", placeholder: "e.g. S.4 East" },
              { label: "Year", key: "year", placeholder: "2024" },
            ].map(({ label, key, placeholder }) => (
              <div key={key}>
                <label style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.muted, display: "block", marginBottom: 6 }}>{label}</label>
                <input
                  value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  placeholder={placeholder}
                  style={{
                    width: "100%", padding: "10px 14px", borderRadius: 8,
                    border: `1px solid ${COLORS.border}`, fontSize: 14,
                    background: COLORS.bg, color: COLORS.ink, boxSizing: "border-box",
                    outline: "none",
                  }}
                />
              </div>
            ))}
          </div>

          <div>
            <label style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.muted, display: "block", marginBottom: 6 }}>Term</label>
            <select
              value={form.term}
              onChange={e => setForm({ ...form, term: e.target.value })}
              style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, background: COLORS.bg, color: COLORS.ink }}>
              {["Term 1", "Term 2", "Term 3"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.muted }}>Subjects</div>
              <button onClick={addSubject} style={{
                background: COLORS.accentLight, color: COLORS.ink, border: "none",
                borderRadius: 6, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontWeight: 600,
              }}>+ Add Subject</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {form.subjects.map((sub, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    value={sub.name} placeholder="Subject name"
                    onChange={e => updateSubject(i, "name", e.target.value)}
                    style={{ flex: 2, padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, background: COLORS.bg, color: COLORS.ink, outline: "none" }}
                  />
                  <input
                    value={sub.score} placeholder="Score" type="number" min="0" max="100"
                    onChange={e => updateSubject(i, "score", e.target.value)}
                    style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, background: COLORS.bg, color: COLORS.ink, outline: "none" }}
                  />
                  <div style={{
                    minWidth: 32, textAlign: "center", fontWeight: 800, fontSize: 14,
                    color: sub.grade ? gradeColor(sub.grade).text : COLORS.muted,
                  }}>{sub.grade || "—"}</div>
                  <button onClick={() => removeSubject(i)} style={{ background: COLORS.failLight, border: "none", borderRadius: 6, width: 28, height: 28, cursor: "pointer", color: COLORS.fail, fontSize: 16 }}>×</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "16px 32px 28px", display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "none", cursor: "pointer", fontSize: 14, color: COLORS.muted }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            padding: "10px 28px", borderRadius: 8, background: COLORS.ink,
            color: "#fff", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600,
          }}>Save Result</button>
        </div>
      </div>
    </div>
  );
}

//----------------------------function App------------------------------------>

 function AxiosDemo() {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [filterClass, setFilterClass] = useState("All");

  const classes = ["All", ...new Set(students.map(s => s.class))];
  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
    const matchClass = filterClass === "All" || s.class === filterClass;
    return matchSearch && matchClass;
  });

  const addStudent = (student) => setStudents(prev => [student, ...prev]);

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.bg,
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Top Nav */}
      <div style={{
        background: COLORS.ink,
        padding: "0 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 36, height: 36, background: COLORS.accent,
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 800, fontSize: 16, color: COLORS.ink,
          }}>ACCT</div>
          
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, fontFamily: "'Playfair Display', Georgia, serif" }}>African College of Commerce and Technology</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Result Management System for ACCT</div>
          </div>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          style={{
            background: COLORS.accent, color: COLORS.ink, border: "none",
            borderRadius: 8, padding: "9px 22px", fontWeight: 700,
            fontSize: 13, cursor: "pointer",
          }}>
          + Add Result
        </button>
      </div>

      <div style={{ padding: "40px", maxWidth: 900, margin: "0 auto" }}>
        {selected ? (
          <ResultCard student={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            {/* Stats Bar */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
              {[
                { label: "Total Students", value: students.length, color: COLORS.blue },
                { label: "Passing (≥50%)", value: students.filter(s => getAverage(s.subjects) >= 50).length, color: COLORS.pass },
                { label: "Top Performers (≥80%)", value: students.filter(s => getAverage(s.subjects) >= 80).length, color: COLORS.accent },
              ].map(({ label, value, color }) => (
                <div key={label} style={{
                  background: COLORS.surface,
                  borderRadius: 12, padding: "20px 24px",
                  border: `1px solid ${COLORS.border}`,
                  borderLeft: `4px solid ${color}`,
                }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.muted, marginBottom: 6 }}>{label}</div>
                  <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 36, fontWeight: 800, color: COLORS.ink }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Search & Filter */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name or student ID..."
                style={{
                  flex: 1, padding: "12px 18px", borderRadius: 10,
                  border: `1px solid ${COLORS.border}`, fontSize: 14,
                  background: COLORS.surface, color: COLORS.ink, outline: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              />
              <select
                value={filterClass}
                onChange={e => setFilterClass(e.target.value)}
                style={{
                  padding: "12px 18px", borderRadius: 10,
                  border: `1px solid ${COLORS.border}`, fontSize: 14,
                  background: COLORS.surface, color: COLORS.ink, cursor: "pointer",
                }}>
                {classes.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Results List */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                  <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, color: COLORS.ink, marginBottom: 6 }}>No results found</div>
                  <div style={{ fontSize: 14 }}>Try adjusting your search or filter</div>
                </div>
              ) : (
                filtered.map(student => (
                  <StudentCard key={student.id} student={student} onClick={() => setSelected(student)} />
                ))
              )}
            </div>
          </>
        )}
      </div>

      {showAdd && <AddStudentModal onClose={() => setShowAdd(false)} onAdd={addStudent} />}
    </div>
  );
}

export default AxiosDemo