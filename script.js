function addField(sectionId) {
  const div = document.createElement("textarea");
  div.placeholder = "Enter details...";
  document.getElementById(sectionId).appendChild(div);
}

function collectSection(id) {
  let text = "";
  document.querySelectorAll(#${id} textarea).forEach(t => {
    text += "• " + t.value + "\n";
  });
  return text;
}

function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let y = 10;

  function addText(text, size = 12, bold = false) {
    doc.setFont("Times", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.text(text, 10, y);
    y += 8;
  }

  addText(document.getElementById("name").value.toUpperCase(), 16, true);
  addText(document.getElementById("address").value);
  addText(document.getElementById("contact").value);
  y += 5;

  addText("OBJECTIVE", 13, true);
  addText(document.getElementById("objective").value);

  addText("EDUCATION", 13, true);
  addText(collectSection("education"));

  addText("PROJECTS", 13, true);
  addText(collectSection("projects"));

  addText("SKILLS", 13, true);
  addText(document.getElementById("skills").value);

  addText("EXPERIENCE", 13, true);
  addText(collectSection("experience"));

  addText("CERTIFICATIONS", 13, true);
  addText(collectSection("certifications"));

  addText("LANGUAGES", 13, true);
  addText(document.getElementById("languages").value);

  addText("ACHIEVEMENTS", 13, true);
  addText(collectSection("achievements"));

  doc.save("Professional_CV.pdf");
}