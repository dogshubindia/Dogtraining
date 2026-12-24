import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { PDF_FILENAME } from './src/data/bookAssembly.ts';
import { HINDI_BOOK_META } from './src/data/hindiI18n.ts';
import { generateBookPdfBuffer } from './server/pdfGenerator.ts';
import { generateHindiPdfBuffer } from './server/hindiPdfGenerator.ts';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', filename: PDF_FILENAME });
  });

  app.post('/api/export-pdf', async (req, res) => {
    try {
      const author = req.body && typeof req.body === 'object' ? req.body.author : undefined;
      const lang = req.body && typeof req.body === 'object' && req.body.lang === 'hi' ? 'hi' : 'en';
      const pdfBuffer =
        lang === 'hi' ? await generateHindiPdfBuffer(author) : await generateBookPdfBuffer(author);
      const filename = lang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (err) {
      console.error('PDF export error:', err);
      res.status(500).json({ error: 'Failed to generate A4 PDF edition.' });
    }
  });

  app.get('/api/export-pdf', async (req, res) => {
    try {
      const lang = req.query.lang === 'hi' ? 'hi' : 'en';
      const pdfBuffer = lang === 'hi' ? await generateHindiPdfBuffer() : await generateBookPdfBuffer();
      const filename = lang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (err) {
      console.error('PDF export error:', err);
      res.status(500).json({ error: 'Failed to generate A4 PDF edition.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(process.cwd(), 'dist');

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
