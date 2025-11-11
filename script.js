const boton = document.getElementById('idioma-btn');
let idioma = 'es';

boton.addEventListener('click', () => {
  const elementosES = document.querySelectorAll('.es');
  const elementosEN = document.querySelectorAll('.en');

  if (idioma === 'es') {
    elementosES.forEach(el => el.style.display = 'none');
    elementosEN.forEach(el => el.style.display = 'block');
    boton.textContent = 'Español';
    idioma = 'en';
  } else {
    elementosES.forEach(el => el.style.display = 'block');
    elementosEN.forEach(el => el.style.display = 'none');
    boton.textContent = 'English';
    idioma = 'es';
  }
});

// Mostrar ética profesional
function mostrarEtica(plan) {
  document.getElementById('planA').style.display = 'none';
  document.getElementById('planB').style.display = 'none';
  document.getElementById('recursos').style.display = 'none';
  document.getElementById('etica').style.display = 'block';
  
  const titulo = document.getElementById('tituloEtica');
  const texto = document.getElementById('textoEtica');

  if (plan === 'A') {
    titulo.innerHTML = idioma === 'es' ? 
      "Ética Profesional en Ingeniería Biomédica" : 
      "Professional Ethics in Biomedical Engineering";
    texto.innerHTML = idioma === 'es' ? `
      <p>La ética profesional en la ingeniería biomédica implica actuar con responsabilidad, integridad y respeto por la vida humana. Los ingenieros biomédicos deben garantizar que sus desarrollos tecnológicos sean seguros, beneficien a los pacientes y respeten la dignidad humana. También deben cumplir con las normas de confidencialidad y proteger los datos médicos.</p>
      <p>Además, deben rechazar prácticas que pongan en riesgo la salud pública o generen conflictos de interés, trabajando siempre con transparencia y compromiso ético.</p>
    ` : `
      <p>Professional ethics in biomedical engineering involves acting with responsibility, integrity, and respect for human life. Biomedical engineers must ensure that their technological developments are safe, benefit patients, and respect human dignity. They must also comply with confidentiality standards and protect medical data.</p>
      <p>In addition, they must reject practices that endanger public health or create conflicts of interest, always working with transparency and ethical commitment.</p>
    `;
  }

  if (plan === 'B') {
    titulo.innerHTML = idioma === 'es' ? 
      "Ética Profesional en Neurocirugía" : 
      "Professional Ethics in Neurosurgery";
    texto.innerHTML = idioma === 'es' ? `
      <p>La ética profesional en la neurocirugía se centra en el respeto por la vida, la confidencialidad del paciente y la toma de decisiones informadas. Un neurocirujano debe actuar siempre en beneficio del paciente, evitando procedimientos innecesarios y manteniendo la honestidad con los resultados esperados.</p>
      <p>También debe trabajar en equipo con otros profesionales de la salud y mantener una formación constante para ofrecer la mejor atención posible, basada en principios morales sólidos y respeto por la dignidad humana.</p>
    ` : `
      <p>Professional ethics in neurosurgery focuses on respect for life, patient confidentiality, and informed decision-making. A neurosurgeon must always act in the patient’s best interest, avoiding unnecessary procedures and being honest about the expected outcomes.</p>
      <p>They must also work collaboratively with other healthcare professionals and pursue continuous education to provide the best possible care, guided by strong moral principles and respect for human dignity.</p>
    `;
  }
}

// Volver a los planes
function volver() {
  document.getElementById('etica').style.display = 'none';
  document.getElementById('planA').style.display = 'block';
  document.getElementById('planB').style.display = 'block';
  document.getElementById('recursos').style.display = 'block';
}