// simple csv reader, handles "quoted, values"
// returns [{ line, values }]
export function parseCsv(input) {
  const result = [];
  let values = [];
  let field = '';
  let inQuotes = false;
  let line = 1;
  let startLine = 1;

  const endRow = () => {
    values.push(field);
    if (values.length > 1 || values[0].trim() !== '') result.push({ line: startLine, values });
    values = [];
    field = '';
  };

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"' && input[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        if (ch === '\n') line++;
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      values.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && input[i + 1] === '\n') i++;
      endRow();
      line++;
      startLine = line;
    } else {
      field += ch;
    }
  }
  if (field !== '' || values.length > 0) endRow();
  return result;
}
