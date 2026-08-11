export const AppConfig = {
  texts: {
    intro: [
      "Hola ❤️",
      "Hay algo que llevo mucho tiempo queriendo preguntarte…",
      "Pensé mucho cómo hacerlo.",
      "Y decidí hacerlo de una manera diferente.",
      "¿Aceptarías salir conmigo?"
    ],
    yesButton: "❤️ Sí",
    noButton: "🙈 No",
    noButtonMessages: [
      "No es una opción 😅",
      "Casi me atrapas.",
      "Creo que querías presionar el otro botón.",
      "Eso estuvo cerca.",
      "¿Segura? Piénsalo otra vez ❤️",
      "No puedo aceptar un no."
    ],
    successTitle: "❤️ Sabía que aceptarías.",
    successSubtitle: "Ahora ya no puedes arrepentirte. Organicemos nuestra cita.",
    dateSelectionPrompt: "Elige un día perfecto:",
    planSelectionPrompt: "Selecciona nuestro plan:",
    plans: [
      { id: 'dinner', label: 'Ir a comer', icon: '🍝' },
      { id: 'coffee', label: 'Tomar café', icon: '☕' },
      { id: 'icecream', label: 'Comer helado', icon: '🍦' },
      { id: 'movie', label: 'Cine', icon: '🎬' },
      { id: 'walk', label: 'Caminar', icon: '🌳' },
      { id: 'sunset', label: 'Ver el atardecer', icon: '🌅' },
      { id: 'picnic', label: 'Picnic', icon: '🧺' },
      { id: 'other', label: 'Otra idea', icon: '✨' }
    ],
    finalConfirmationTitle: "Confirmaste la cita ❤️",
    finalConfirmationMessage: "Ahora sí… oficialmente tenemos una cita ❤️",
    confirmButton: "Confirmar"
  },
  design: {
    particleColor: '#ffffff',
    particleDensity: 80,
    background: 'assets/background-night.jpg', // Placeholder background
  },
  music: {
    enabled: true,
    src: 'assets/ambient.mp3'
  },
  typingSpeed: 60, // ms per character
  typingPause: 1500 // ms between lines
};
