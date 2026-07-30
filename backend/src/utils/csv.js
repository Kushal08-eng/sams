// RFC 4180 compliant CSV field escaping (the old client-side export in the
// Next.js version joined fields with a bare comma and could corrupt output
// if a value contained a comma or quote - fixed here, and done server-side).

function escapeCsvField(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(headers, rows) {
  const lines = [headers.map(escapeCsvField).join(',')];
  for (const row of rows) {
    lines.push(row.map(escapeCsvField).join(','));
  }
  return lines.join('\r\n');
}

module.exports = { toCsv, escapeCsvField };
