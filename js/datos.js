/* DATOS DE RAMIRO. Todo sale de su CV. Lo que se deja vacío no aparece en la página. */
const CONTACTO = {
  whatsapp: '51951663012', // solo números, con 51 delante
  correo: 'ramirofabianlarosarosas@gmail.com',
  github: 'https://github.com/RamiroLaRosa23',
  linkedin: 'https://www.linkedin.com/in/ramiro-fabian-la-rosa-rosas-66831b313'
};
/* Proyectos donde usó cada tecnología, según su CV. El número es el lugar al que lleva el enlace. */
const PROYECTOS = { academica: 'Gestión Académica', fiscal: 'Plataforma Fiscal', portales: 'Portales de institutos', grade: 'Automatización para GRADE', analizador: 'Analizador de CV con IA', liga: 'Liga Deportiva Villa María', asistencia: 'AsistenciaApp', silferbooks: 'Silferbooks', faresoft: 'Faresoft Solutions' };
const WEB = ['liga', 'asistencia', 'silferbooks'], INST = ['academica', 'fiscal', 'portales'];
const PANTALLA = { academica: 'academica', fiscal: 'fiscal', portales: 'portal', grade: 'grade', analizador: 'analizador', liga: 'liga', asistencia: 'asistencia', silferbooks: 'silferbooks', faresoft: 'faresoft' };
/* Cada tecnología: nombre, capa (0 interfaz, 1 lógica, 2 datos) y proyectos donde la usó */
const HABILIDADES = [
  ['Lenguajes', [['PHP', 1, WEB], ['JavaScript', 0, [...WEB, 'faresoft']], ['Python', 1, ['grade', 'analizador']], ['TypeScript', 0], ['C#', 1]]],
  ['Frontend', [['React', 0, [...INST, 'faresoft']], ['CSS', 0, [...WEB, 'faresoft']], ['HTML', 0]]],
  ['Bases de datos', [['MySQL', 2, [...INST, ...WEB, 'faresoft']], ['SQL Server', 2]]],
  ['Backend y frameworks', [['Laravel', 1, [...INST, ...WEB, 'faresoft']], ['Streamlit', 1, ['analizador']], ['Node.js', 1], ['NestJS', 1], ['.NET', 1]]],
  ['Análisis de datos', [['Power BI', 2, ['grade']], ['Pandas', 2, ['grade']], ['Excel', 2, ['grade']]]],
  ['Inteligencia artificial', [['LangChain', 1, ['analizador']], ['Google Gemini', 1]]],
  ['Herramientas', [['GitHub', null, ['academica', 'portales']], ['Git'], ['Docker'], ['Postman'], ['VS Code']]],
  ['CMS y motor gráfico', [['WordPress'], ['Unity']]]
];
/* Formación e idiomas, en los tres idiomas */
const LENGUAS = {
  es: { seccion: 'Formación académica e idiomas', guia: 'Elige un idioma y esta sección cambia.', carrera: 'Ingeniero de Sistemas e Informática', fechas: 'Marzo de 2021 a diciembre de 2025', titulo: 'Título profesional', es: 'Español nativo', en: 'Inglés avanzado', it: 'Italiano básico' },
  en: { seccion: 'Education and languages', guia: 'Pick a language and this section changes.', carrera: 'Systems and Informatics Engineer', fechas: 'March 2021 to December 2025', titulo: 'Professional degree', es: 'Native Spanish', en: 'Advanced English', it: 'Basic Italian' },
  it: { seccion: 'Formazione accademica e lingue', guia: 'Scegli una lingua e questa sezione cambia.', carrera: 'Ingegnere di Sistemi e Informatica', fechas: 'Da marzo 2021 a dicembre 2025', titulo: 'Titolo professionale', es: 'Spagnolo nativo', en: 'Inglese avanzato', it: 'Italiano di base' }
};
