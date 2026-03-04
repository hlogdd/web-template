// src/utils/pdfFont.ts
import jsPDF from "jspdf";
import { FONT_BASE64 } from "./fontBase64";

export const registerRobotoFont = (doc: jsPDF) => {
  doc.addFileToVFS("Roboto-Regular.ttf", FONT_BASE64);
  doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
  doc.setFont("Roboto");
};
