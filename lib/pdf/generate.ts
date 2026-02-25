import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

export async function generatePdf(elementId: string, filename: string) {
  const element = document.getElementById(elementId);
  if (!element) throw new Error("Report element not found");

  const canvas = await html2canvas(element, {
    backgroundColor: "#0a0a0a",
    scale: 2,
    useCORS: true,
    logging: false,
    windowWidth: 1200,
  });

  const imgData = canvas.toDataURL("image/png");
  const imgWidth = 210;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  const pageHeight = 297;

  const pdf = new jsPDF("p", "mm", "a4");
  let position = 0;

  while (position < imgHeight) {
    if (position > 0) pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, -position, imgWidth, imgHeight);
    position += pageHeight;
  }

  pdf.save(filename);
}
