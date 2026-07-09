document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contatti-form');
const note = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    note.textContent = 'Invio in corso…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        form.reset();
        note.textContent = 'Messaggio inviato. Ti risponderemo al più presto.';
      } else {
        note.textContent = 'Errore nell\'invio. Riprova o scrivici su WhatsApp.';
      }
    } catch (err) {
      note.textContent = 'Errore nell\'invio. Riprova o scrivici su WhatsApp.';
    }
  });
}
