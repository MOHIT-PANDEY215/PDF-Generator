import { Router } from "express";
import type { Request,Response } from "express";
import { txtToHtml } from "../utils/txt2Html.js";
import { htmlToPdf } from "../lib/pdf.js";
import { mdToHtml } from "../utils/mdToHtml.js";

const router = Router();

router.post("/txt-to-pdf", async (req: Request, res: Response) => {
  try {
    const { content, options } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "Text content is required" });
    }

    const html = txtToHtml(content, options);
    const pdfBuffer = await htmlToPdf(html);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=output.pdf"
    );

    return res.send(pdfBuffer);
  } catch (err) {
    console.error("TXT → PDF error:", err);
    return res.status(500).json({ error: "Failed to generate PDF" });
  }
});
router.post("/txt-to-html", async (req: Request, res: Response) => {
  try {
    const { content, options } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "Text content is required" });
    }

    const html = txtToHtml(content, options);

    return res.json({html});
  } catch (err) {
    console.error("TXT → HTML error:", err);
    return res.status(500).json({ error: "Failed to generate HTML" });
  }
});

router.post("/md-to-html", async (req: Request, res: Response) => {
  try {
    const { content, options } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "Markdown content is required" });
    }

    const html = await mdToHtml(content, options);

    return res.json({ html });
  } catch (err) {
    console.error("MD → HTML error:", err);
    return res.status(500).json({ error: "Failed to generate HTML" });
  }
});

router.post("/md-to-pdf", async (req: Request, res: Response) => {
  try {
    const { content, options } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "Markdown content is required" });
    }

    const html = await mdToHtml(content, options);
    const pdfBuffer = await htmlToPdf(html);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=output.pdf"
    );

    return res.send(pdfBuffer);
  } catch (err) {
    console.error("MD → PDF error:", err);
    return res.status(500).json({ error: "Failed to generate PDF" });
  }
});


export default router;
