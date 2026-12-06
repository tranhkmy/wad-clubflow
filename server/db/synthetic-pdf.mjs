// Synthetic fixture only: no student document or downloaded asset.
export function syntheticPdf(applicationId) {
  if (!/^A\d+$/.test(applicationId)) throw new TypeError('Invalid fixture ID.');
  const stream = 'BT /F1 12 Tf 50 730 Td (ClubFlow synthetic CV ' + applicationId + ') Tj ET\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + Buffer.byteLength(stream) + ' >>\nstream\n' + stream + 'endstream',
  ];
  function build(padding = '') {
    let text = '%PDF-1.4\n%ClubFlow synthetic fixture\n' + padding;
    const offsets = [0];
    for (let i = 0; i < objects.length; i++) {
      offsets.push(Buffer.byteLength(text));
      text += (i + 1) + ' 0 obj\n' + objects[i] + '\nendobj\n';
    }
    const xref = Buffer.byteLength(text);
    text += 'xref\n0 6\n0000000000 65535 f \n';
    for (const offset of offsets.slice(1)) text += String(offset).padStart(10, '0') + ' 00000 n \n';
    text += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    return Buffer.from(text, 'ascii');
  }
  const remaining = 1024 - build().length;
  if (remaining < 2) throw new Error('Fixture exceeds its documented size.');
  // Padding precedes the objects; rebuilding keeps all xref offsets correct.
  const bytes = build('%' + ' '.repeat(remaining - 2) + '\n');
  if (bytes.length !== 1024) throw new Error('Fixture size mismatch.');
  return bytes;
}
