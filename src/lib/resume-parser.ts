import { extractText, getDocumentProxy } from "unpdf";
import mammoth from "mammoth";

export async function extractResumeText(
  file: File
): Promise<string> {
  const fileName = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  // PDF
  if (fileName.endsWith(".pdf")) {
    const pdf = await getDocumentProxy(
      new Uint8Array(buffer)
    );

    const result = await extractText(pdf, {
      mergePages: true,
    });

    return cleanText(result.text);
  }

  // DOCX
  if (fileName.endsWith(".docx")) {
    const result = await mammoth.extractRawText({
      buffer,
    });

    return cleanText(result.value);
  }

  throw new Error(
    "Unsupported resume format. Please upload a PDF or DOCX file."
  );
}

function cleanText(text: string): string {
  return text
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}