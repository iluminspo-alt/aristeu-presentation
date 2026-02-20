const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        // Use the local absolute file path directly to avoid network issues
        const filePath = `file://${path.join(__dirname, 'index.html')}`;
        await page.goto(filePath, { waitUntil: 'networkidle0' });

        // Since the presentation is interactive and hides slides with 'opacity: 0', 
        // we need to inject CSS to force all slides to be visible sequentially or stacking for the PDF.
        await page.evaluate(() => {
            const style = document.createElement('style');
            style.textContent = `
                /* Override presentation styles for print */
                body { overflow: visible !important; height: auto !important; background: #020617 !important; }
                .presentation-container { height: auto !important; position: static !important; }
                
                /* Make all slides visible and stack them vertically */
                .slide { 
                    position: static !important;
                    opacity: 1 !important; 
                    visibility: visible !important;
                    transform: none !important;
                    height: 100vh !important;
                    page-break-after: always;
                    background-color: #020617 !important;
                }
                
                /* Hide navigation controls */
                .controls, .progress-bar { display: none !important; }
            `;
            document.head.appendChild(style);
        });

        const pdfPath = path.join(__dirname, 'ARISTEU_Presentation.pdf');
        await page.pdf({
            path: pdfPath,
            format: 'A4',
            landscape: true,
            printBackground: true,
            margin: { top: '0', right: '0', bottom: '0', left: '0' }
        });

        console.log(`PDF successfully generated at: ${pdfPath}`);
        await browser.close();
    } catch (error) {
        console.error('Error generating PDF:', error);
        process.exit(1);
    }
})();
