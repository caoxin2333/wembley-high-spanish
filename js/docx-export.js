/* Yunfei Spanish — Zero-Dependency Editable Word (.docx) Exporter
 * Builds valid uncompressed OOXML .docx files directly in the browser (editable text, headings & tables). */
'use strict';

window.SPANISH_DOCX = (() => {
  const crcTable = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function encodeUtf8(str) {
    return new TextEncoder().encode(String(str));
  }

  function makeZip(files) {
    const parts = [];
    const central = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = encodeUtf8(file.name);
      const dataBytes = typeof file.content === 'string' ? encodeUtf8(file.content) : file.content;
      const crc = crc32(dataBytes);

      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // stored
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      local.set(nameBytes, 30);

      parts.push(local, dataBytes);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);

      offset += local.length + dataBytes.length;
    }

    const centralSize = central.reduce((s, a) => s + a.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...parts, ...central, eocd], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function xmlEscape(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function p(text, { bold = false, italic = false, size = 22, color = '1F2421', spaceBefore = 0, spaceAfter = 100, shading = null, borderBottom = false, pageBreakBefore = false } = {}) {
    const pPr = [
      `<w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}"/>`,
      pageBreakBefore ? '<w:pageBreakBefore/>' : '',
      shading ? `<w:shd w:val="clear" w:color="auto" w:fill="${shading}"/>` : '',
      borderBottom ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="C8B8A2"/></w:pBdr>' : ''
    ].filter(Boolean).join('');

    const rPr = [
      '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>',
      bold ? '<w:b/>' : '',
      italic ? '<w:i/>' : '',
      `<w:color w:val="${color}"/>`,
      `<w:sz w:val="${size}"/>`,
      `<w:szCs w:val="${size}"/>`
    ].filter(Boolean).join('');

    const lines = String(text || '').split('\n');
    const runs = lines.map((line, i) => `${i > 0 ? '<w:br/>' : ''}<w:t xml:space="preserve">${xmlEscape(line)}</w:t>`).join('');
    return `<w:p><w:pPr>${pPr}</w:pPr><w:r><w:rPr>${rPr}</w:rPr>${runs}</w:r></w:p>`;
  }

  function table(rows, { headerFill = 'F3E9DD', colWidths = null } = {}) {
    const trXml = rows.map((row, rIdx) => {
      const cells = row.map((cell, cIdx) => {
        const fill = rIdx === 0 ? headerFill : (rIdx % 2 === 0 ? 'FBF8F3' : 'FFFFFF');
        const widthXml = colWidths && colWidths[cIdx] ? `<w:tcW w:w="${colWidths[cIdx]}" w:type="dxa"/>` : '';
        return `<w:tc><w:tcPr>${widthXml}<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/><w:tcMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tcMar></w:tcPr>${p(cell, { bold: rIdx === 0, size: 20, spaceAfter: 40 })}</w:tc>`;
      }).join('');
      return `<w:tr>${cells}</w:tr>`;
    }).join('');

    return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="B6C5D4"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="B6C5D4"/><w:left w:val="single" w:sz="4" w:space="0" w:color="B6C5D4"/><w:right w:val="single" w:sz="4" w:space="0" w:color="B6C5D4"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="D2DCE6"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="D2DCE6"/></w:tblBorders></w:tblPr>${trXml}</w:tbl>`;
  }

  function buildDocx(bodyXml, { landscape = false } = {}) {
    const pgSz = landscape
      ? '<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>'
      : '<w:pgSz w:w="11906" w:h="16838"/>';

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:sectPr>${pgSz}<w:pgMar w:top="900" w:right="900" w:bottom="900" w:left="900"/></w:sectPr>
  </w:body>
</w:document>`;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    return makeZip([
      { name: '[Content_Types].xml', content: contentTypes },
      { name: '_rels/.rels', content: rels },
      { name: 'word/document.xml', content: documentXml }
    ]);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportSections({ title, subtitle, dueDate, sections, landscape = false, filename = 'Wembley-High-Spanish-Resource.docx' }) {
    const blocks = [
      p(title, { bold: true, size: 32, color: '032D5A', spaceAfter: 60 }),
      subtitle ? p(subtitle, { italic: true, size: 20, color: '4F5D6B', spaceAfter: dueDate ? 40 : 120, borderBottom: !dueDate }) : '',
      dueDate ? p(`Due Date: ${dueDate}`, { bold: true, size: 22, color: '881730', spaceAfter: 140, borderBottom: true }) : ''
    ];

    for (const sec of sections) {
      if (sec.heading) {
        blocks.push(p(sec.heading, {
          bold: true, size: 26, color: '032D5A', spaceBefore: 160, spaceAfter: 80,
          pageBreakBefore: !!sec.pageBreak
        }));
      }
      if (sec.meta) blocks.push(p(sec.meta, { italic: true, size: 19, color: '4F5D6B', spaceAfter: 80 }));
      if (sec.paragraphs) {
        for (const para of sec.paragraphs) {
          if (typeof para === 'string') blocks.push(p(para, { size: 21, spaceAfter: 80 }));
          else blocks.push(p(para.text, para.style || { size: 21, spaceAfter: 80 }));
        }
      }
      if (sec.tableRows) blocks.push(table(sec.tableRows, sec.tableOpts || { headerFill: 'E6EEF6' }));
    }

    blocks.push(p('Wembley High Spanish · Wembley High Technology College · AQA GCSE Spanish (8692)', {
      italic: true, size: 17, color: '4F5D6B', spaceBefore: 200, spaceAfter: 0
    }));

    const blob = buildDocx(blocks.filter(Boolean).join(''), { landscape });
    downloadBlob(blob, filename);
  }

  return Object.freeze({ exportSections, p, table, buildDocx, downloadBlob });
})();
