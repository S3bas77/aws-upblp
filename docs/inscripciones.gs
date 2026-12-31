/**
 * Recibe el formulario del sitio y agrega una fila a esta hoja de cálculo.
 * Va en Extensiones > Apps Script. Los pasos están en docs/formulario.md.
 */
const HOJA = 'Inscritos';
const COLUMNAS = [
  'Fecha',
  'Nombre completo',
  'Correo',
  '¿Es de la UPB?',
  'Código',
  'Carrera',
  'Semestre',
];
const LARGO_MAXIMO = 120;

function doPost(e) {
  const datos = (e && e.parameter) || {};
  // Campo oculto: una persona no lo ve, un robot suele llenarlo.
  if (datos.sitio) return responder({ ok: true });

  const texto = (campo) =>
    String(datos[campo] || '')
      .trim()
      .slice(0, LARGO_MAXIMO);
  const fila = ['nombre', 'correo', 'upb', 'codigo', 'carrera', 'semestre'].map(texto);
  const [nombre, correo, upb, codigo, carrera, semestre] = fila;
  const esValido =
    nombre &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) &&
    ['Sí', 'No'].includes(upb) &&
    (upb === 'No' || codigo) &&
    carrera &&
    semestre;
  if (!esValido) return responder({ ok: false, error: 'datos' });

  // Si dos personas envían a la vez, cada una espera su turno.
  const turno = LockService.getScriptLock();
  try {
    turno.waitLock(20000);
    const hoja = abrirHoja();
    const destino = hoja.getRange(hoja.getLastRow() + 1, 1, 1, COLUMNAS.length);
    // Como texto, para no perder los ceros del código.
    destino.offset(0, 1, 1, fila.length).setNumberFormat('@');
    destino.setValues([[new Date(), ...fila.map(sinFormula)]]);
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } catch (error) {
    console.error(error);
    return responder({ ok: false, error: 'hoja' });
  } finally {
    turno.releaseLock();
  }
}

function abrirHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
  }
  return hoja;
}

/** Evita que alguien escriba una fórmula en lugar de su nombre. */
function sinFormula(valor) {
  return /^[=+\-@]/.test(valor) ? `'${valor}` : valor;
}

function responder(resultado) {
  return ContentService.createTextOutput(JSON.stringify(resultado)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
