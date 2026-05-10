const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs');

// 載入原始的 PDF 檔案
async function modifyPdf() {
  const existingPdfBytes = fs.readFileSync('sample.pdf');

  // 建立 PDFDocument 實例並載入 PDF
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  // 讀取要插入的圖片
  const imageBytes = fs.readFileSync('image.png');
  const image = await pdfDoc.embedPng(imageBytes); // 若為 JPG，使用 embedJpg()

  // 獲取第一頁
  const page = pdfDoc.getPage(0);

  // 指定圖片的寬高
  const imageWidth = 200;
  const imageHeight = 100;

  // 插入圖片到指定位置 (X, Y 為從左下角開始的座標)
  page.drawImage(image, {
    x: 400, // 指定 X 座標
    y: 50, // 指定 Y 座標
    width: imageWidth, // 圖片寬度
    height: imageHeight, // 圖片高度
  });

  // 儲存修改後的 PDF
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync('output.pdf', pdfBytes);
}

modifyPdf().then(() => {
  console.log('PDF 生成成功');
}).catch(err => {
  console.error('發生錯誤:', err);
});
