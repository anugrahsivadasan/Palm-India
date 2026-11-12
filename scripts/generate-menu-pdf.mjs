import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const vite = await createServer({
  configFile: path.resolve("vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { cateringSections } = await vite.ssrLoadModule(
    "/src/pages/MenuNew.tsx",
  );
  const categories = cateringSections.map((section) => ({
    title: section.title,
    items: section.items.map((item) => ({ ...item, price: undefined })),
  }));

  const pageWidth = 595;
  const pageHeight = 842;
  const pages = [];
  let commands;
  let y;

  const text = (value, x, baseline, size, color = "0.16 0.22 0.18") => {
    const safe = String(value)
      .normalize("NFKD")
      .replace(/[^\x20-\x7E]/g, "")
      .replaceAll("\\", "\\\\")
      .replaceAll("(", "\\(")
      .replaceAll(")", "\\)");
    commands.push(
      `BT /F1 ${size} Tf ${color} rg 1 0 0 1 ${x} ${baseline} Tm (${safe}) Tj ET`,
    );
  };

  const beginPage = () => {
    commands = [];
    y = 770;
    commands.push("0.965 0.953 0.925 rg 0 0 595 842 re f");
    text("PALM INDIA", 44, 790, 26, "0.13 0.28 0.18");
    text("FULL CATERING MENU", 44, 766, 10, "0.78 0.35 0.06");
    commands.push("0.78 0.35 0.06 RG 44 748 m 551 748 l S");
    y = 728;
  };

  const endPage = () => {
    const pageNumber = pages.length + 1;
    commands.push("0.78 0.35 0.06 RG 44 42 m 551 42 l S");
    text("Palm India  |  Prices in USD", 44, 25, 8, "0.35 0.35 0.35");
    text(`Page ${pageNumber}`, 510, 25, 8, "0.35 0.35 0.35");
    pages.push(commands.join("\n"));
  };

  beginPage();
  for (const category of categories) {
    if (y < 95) {
      endPage();
      beginPage();
    }
    commands.push(`0.90 0.85 0.73 rg 44 ${y - 7} 507 23 re f`);
    text(category.title.toUpperCase(), 54, y, 11, "0.13 0.28 0.18");
    y -= 27;

    for (const item of category.items) {
      if (y < 65) {
        endPage();
        beginPage();
        commands.push(`0.90 0.85 0.73 rg 44 ${y - 7} 507 23 re f`);
        text(
          `${category.title.toUpperCase()} (CONTINUED)`,
          54,
          y,
          11,
          "0.13 0.28 0.18",
        );
        y -= 27;
      }
      text(item.title, 56, y, 10);
      const price = item.price || "Please enquire";
      const rightAlignedX = price.length > 10 ? 455 : 505;
      text(price, rightAlignedX, y, 10, "0.13 0.28 0.18");
      commands.push(`0.84 0.81 0.75 RG 56 ${y - 7} m 539 ${y - 7} l S`);
      y -= 19;
    }
    y -= 8;
  }
  endPage();

  const objects = [];
  const addObject = (value) => {
    objects.push(value);
    return objects.length;
  };
  const catalogId = addObject("");
  const pagesId = addObject("");
  const fontId = addObject(
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  );
  const pageIds = [];

  for (const content of pages) {
    const stream = Buffer.from(content, "ascii");
    const contentId = addObject(
      `<< /Length ${stream.length} >>\nstream\n${stream.toString("ascii")}\nendstream`,
    );
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] =
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n%PalmIndia\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  await mkdir(path.resolve("public"), { recursive: true });
  await writeFile(
    path.resolve("public/palm-india-catering-menu.pdf"),
    pdf,
    "ascii",
  );
  console.log(`Generated catering menu PDF with ${pages.length} pages.`);
} finally {
  await vite.close();
}
