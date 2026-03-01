const API_BASE = "/api";

const fallbackDoctors = [
  { name: "Dr. Asha Menon", specialty: "Cardiology", timing: "10:00 AM - 1:00 PM", available: true },
  { name: "Dr. Rakesh Sharma", specialty: "General Medicine", timing: "9:00 AM - 12:00 PM", available: true },
  { name: "Dr. Neha Reddy", specialty: "Orthopedics", timing: "2:00 PM - 6:00 PM", available: true },
  { name: "Dr. Imran Khan", specialty: "Pediatrics", timing: "11:00 AM - 3:00 PM", available: true },
];

const fallbackMedicines = [
  { name: "Paracetamol 500mg", use: "For fever and mild pain relief." },
  { name: "ORS Sachet", use: "Hydration support in loose motions or dehydration." },
  { name: "Pantoprazole", use: "Acidity and gastric irritation control." },
  { name: "Cetirizine", use: "Allergy symptom relief under doctor advice." },
];

const fallbackDiets = {
  Diabetes: [
    "High-fiber foods: oats, brown rice, green vegetables.",
    "Avoid refined sugar, sweet drinks, and deep-fried snacks.",
    "Eat small meals every 3 to 4 hours.",
  ],
  Hypertension: [
    "Low-salt diet with fruits, salads, and potassium-rich foods.",
    "Avoid processed food, pickles, and excess caffeine.",
    "Use steamed and grilled options over fried meals.",
  ],
  "Heart Disease": [
    "Use whole grains, nuts, and olive oil in moderation.",
    "Avoid trans-fat and excess red meat.",
    "Keep daily sodium intake controlled.",
  ],
  "Kidney Disease": [
    "Follow doctor-prescribed fluid limits.",
    "Reduce potassium/phosphorus-heavy foods based on reports.",
    "Choose boiled and low-salt meals.",
  ],
};

const i18n = {
  en: {
    tagline: "Compassionate, Fast, and Trusted Care",
    language: "Language",
    heroBadge: "Emergency Ready Hospital",
    heroTitle: "Hospital Management and Patient Referral Support",
    heroText:
      "Book doctor appointments, check medicine and diet guidance by disease, and use voice commands for quick support during emergencies.",
    bookNow: "Book Appointment",
    emergencyHelp: "Emergency Help",
    voiceSupportTitle: "Voice Support",
    voiceSupportText: "Speak commands like \"book appointment\" or \"emergency help.\"",
    startVoice: "Start Voice Command",
    voiceIdle: "Voice assistant is idle.",
    doctorsTitle: "Available Doctors",
    doctorsSubtitle: "Choose from specialists available this week.",
    appointmentTitle: "Doctor Appointment",
    appointmentSubtitle: "Fill basic details to reserve a consultation slot.",
    patientName: "Patient Name",
    patientAge: "Age",
    selectDoctor: "Select Doctor",
    appointmentDate: "Appointment Date",
    symptoms: "Symptoms",
    confirmAppointment: "Confirm Appointment",
    medicalTitle: "Medical List",
    medicalSubtitle: "Common medicines and safe usage notes.",
    dietTitle: "Diet List by Disease",
    dietSubtitle: "Select a condition to view recommended food guidance.",
    chooseDisease: "Choose Disease",
    emergencyTitle: "Emergency Referral Help",
    emergencySubtitle: "Quick referral details for patients and caretakers.",
    emergencyText: "In emergency, call hospital hotline immediately and keep patient details ready.",
    emergency1: "Emergency Hotline: +91-1800-450-900",
    emergency2: "Ambulance Desk: +91-1800-450-901",
    emergency3: "24x7 Trauma & ICU Unit Available",
    readEmergency: "Read Emergency Instructions",
    footerText: "Life Care Hospital | Patient-first digital support system.",
    appointmentSuccess: "Appointment confirmed successfully.",
    referralName: "Referral Patient Name",
    referralContact: "Caretaker Contact",
    referralReason: "Emergency Reason",
    submitReferral: "Submit Emergency Referral",
    referralSuccess: "Emergency referral submitted. Our team will contact you immediately.",
    genericError: "Something went wrong. Please try again.",
    missingFields: "Please complete all fields.",
    missingReferralFields: "Please complete all referral fields.",
  },
  hi: {
    tagline: "Dayalu, tez aur bharosemand dekhbhal",
    language: "Bhasha",
    heroBadge: "Aapatkal ke liye taiyar aspatal",
    heroTitle: "Aspatal prabandhan aur mareez referral sahayata",
    heroText:
      "Doctor appointment book karein, bimari ke anusaar dawa aur diet guide dekhein, aur aapatkal mein voice command ka upyog karein.",
    bookNow: "Appointment Book Karein",
    emergencyHelp: "Aapatkal Sahayata",
    voiceSupportTitle: "Voice Sahayata",
    voiceSupportText: "\"book appointment\" ya \"emergency help\" jaise command bolen.",
    startVoice: "Voice Command Shuru Karein",
    voiceIdle: "Voice assistant abhi nishkriya hai.",
    doctorsTitle: "Upalabdh Doctors",
    doctorsSubtitle: "Is hafte upalabdh specialists chunen.",
    appointmentTitle: "Doctor Appointment",
    appointmentSubtitle: "Consultation slot reserve karne ke liye details bharen.",
    patientName: "Mareez ka naam",
    patientAge: "Umr",
    selectDoctor: "Doctor chunen",
    appointmentDate: "Appointment tithi",
    symptoms: "Lakshan",
    confirmAppointment: "Appointment Confirm Karein",
    medicalTitle: "Dawa Suchi",
    medicalSubtitle: "Samaanya dava aur surakshit upyog notes.",
    dietTitle: "Bimari ke anusaar Diet Suchi",
    dietSubtitle: "Diet guidance dekhne ke liye bimari chunen.",
    chooseDisease: "Bimari chunen",
    emergencyTitle: "Aapatkal Referral Sahayata",
    emergencySubtitle: "Mareez aur caretaker ke liye tvarit details.",
    emergencyText: "Aapat sthiti mein turant hospital hotline par call karein aur patient details taiyar rakhein.",
    emergency1: "Emergency Hotline: +91-1800-450-900",
    emergency2: "Ambulance Desk: +91-1800-450-901",
    emergency3: "24x7 Trauma aur ICU unit uplabdh",
    readEmergency: "Emergency Nirdesh Sunen",
    footerText: "Life Care Hospital | Patient-first digital support system.",
    appointmentSuccess: "Appointment safalta se book ho gaya.",
    referralName: "Referral patient ka naam",
    referralContact: "Caretaker contact",
    referralReason: "Emergency reason",
    submitReferral: "Emergency Referral Submit Karein",
    referralSuccess: "Emergency referral submit ho gaya. Hamari team turant sampark karegi.",
    genericError: "Kuch galat hua. Kripya dobara koshish karein.",
    missingFields: "Kripya sabhi fields bharen.",
    missingReferralFields: "Kripya sabhi referral fields bharen.",
  },
  te: {
    tagline: "Dayato, veganga, nammakamaina chikitsa",
    language: "Bhasha",
    heroBadge: "Atyavasaraniki siddhamaina aasupatri",
    heroTitle: "Aasupatri nirvahana mariyu rogi referral sahayam",
    heroText:
      "Doctor appointment book cheyandi, vyadhi prakaram medicine mariyu diet guidance chudandi, mariyu atyavasaram lo voice command vadandi.",
    bookNow: "Appointment Book Cheyandi",
    emergencyHelp: "Atyavasara Sahayam",
    voiceSupportTitle: "Voice Sahayam",
    voiceSupportText: "\"book appointment\" leka \"emergency help\" laanti command maatlaadandi.",
    startVoice: "Voice Command Prarambhinchandi",
    voiceIdle: "Voice assistant ippudu idle lo undi.",
    doctorsTitle: "Andubatulo unna Doctors",
    doctorsSubtitle: "Ee varam andubatulo unna specialists ni enchukondi.",
    appointmentTitle: "Doctor Appointment",
    appointmentSubtitle: "Consultation slot reserve cheyadaniki vivaralu fill cheyandi.",
    patientName: "Rogi peru",
    patientAge: "Vayasu",
    selectDoctor: "Doctor enchukondi",
    appointmentDate: "Appointment tedi",
    symptoms: "Lakshanalu",
    confirmAppointment: "Appointment Confirm Cheyandi",
    medicalTitle: "Medical List",
    medicalSubtitle: "Sadharana medicines mariyu surakshita upayoga notes.",
    dietTitle: "Vyadhi vari diet list",
    dietSubtitle: "Diet guidance kosam vyadhi ni enchukondi.",
    chooseDisease: "Vyadhi enchukondi",
    emergencyTitle: "Atyavasara Referral Sahayam",
    emergencySubtitle: "Rogi mariyu caretaker kosam tvarita details.",
    emergencyText: "Atyavasara samayam lo ventane hospital hotline ki call cheyandi mariyu patient details siddhanga unchandi.",
    emergency1: "Emergency Hotline: +91-1800-450-900",
    emergency2: "Ambulance Desk: +91-1800-450-901",
    emergency3: "24x7 Trauma mariyu ICU unit andubatulo undi",
    readEmergency: "Emergency Nirdeshalu Vinandi",
    footerText: "Life Care Hospital | Patient-first digital support system.",
    appointmentSuccess: "Appointment vijayavantanga book ayyindi.",
    referralName: "Referral patient peru",
    referralContact: "Caretaker contact",
    referralReason: "Emergency reason",
    submitReferral: "Emergency Referral Submit Cheyandi",
    referralSuccess: "Emergency referral submit ayyindi. Maa team tvaralo sampradistundi.",
    genericError: "Edo tappu jarigindi. Dayachesi marala try cheyandi.",
    missingFields: "Dayachesi anni fields fill cheyandi.",
    missingReferralFields: "Dayachesi anni referral fields fill cheyandi.",
  },
};

let doctors = [...fallbackDoctors];
let medicines = [...fallbackMedicines];
let diets = { ...fallbackDiets };
let currentLang = "en";

const doctorGrid = document.getElementById("doctorGrid");
const doctorSelect = document.getElementById("doctorSelect");
const medicalList = document.getElementById("medicalList");
const diseaseSelect = document.getElementById("diseaseSelect");
const dietResult = document.getElementById("dietResult");
const languageSelect = document.getElementById("languageSelect");
const appointmentForm = document.getElementById("appointmentForm");
const appointmentMessage = document.getElementById("appointmentMessage");
const voiceBtn = document.getElementById("voiceBtn");
const voiceStatus = document.getElementById("voiceStatus");
const readEmergencyBtn = document.getElementById("readEmergency");
const referralForm = document.getElementById("referralForm");
const referralMessage = document.getElementById("referralMessage");

function renderDoctors() {
  doctorGrid.innerHTML = "";
  doctorSelect.innerHTML = "";

  doctors.forEach((doc) => {
    const div = document.createElement("article");
    div.className = "doctor-card";
    div.innerHTML = `
      <h3>${doc.name}</h3>
      <p>${doc.specialty}</p>
      <p>${doc.timing}</p>
      <span class="status">${doc.available ? "Available" : "Unavailable"}</span>
    `;
    doctorGrid.appendChild(div);

    const option = document.createElement("option");
    option.value = doc.name;
    option.textContent = `${doc.name} - ${doc.specialty}`;
    doctorSelect.appendChild(option);
  });
}

function renderMedicalList() {
  medicalList.innerHTML = "";
  medicines.forEach((item) => {
    const div = document.createElement("div");
    div.className = "list-item";
    div.innerHTML = `<h4>${item.name}</h4><p>${item.use}</p>`;
    medicalList.appendChild(div);
  });
}

function renderDiseaseOptions() {
  diseaseSelect.innerHTML = "";
  Object.keys(diets).forEach((disease) => {
    const option = document.createElement("option");
    option.value = disease;
    option.textContent = disease;
    diseaseSelect.appendChild(option);
  });
  renderDietResult(diseaseSelect.value);
}

function renderDietResult(disease) {
  const items = diets[disease] || [];
  dietResult.innerHTML = items.map((line) => `<div class="list-item"><p>${line}</p></div>`).join("");
}

function applyTranslations(lang) {
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dict[key]) node.textContent = dict[key];
  });
  voiceStatus.textContent = dict.voiceIdle;
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLang === "hi" ? "hi-IN" : currentLang === "te" ? "te-IN" : "en-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

async function fetchJSON(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

async function loadInitialData() {
  try {
    const [doctorData, medicineData, dietData] = await Promise.all([
      fetchJSON(`${API_BASE}/doctors`),
      fetchJSON(`${API_BASE}/medicines`),
      fetchJSON(`${API_BASE}/diets`),
    ]);

    doctors = doctorData.map((item) => ({ ...item, available: Boolean(item.available) }));
    medicines = medicineData;
    diets = dietData;
  } catch (error) {
    console.warn("Backend not reachable, using fallback data:", error.message);
  }

  renderDoctors();
  renderMedicalList();
  renderDiseaseOptions();
}

function setupVoiceCommands() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceStatus.textContent = "Voice recognition is not supported in this browser.";
    voiceBtn.disabled = true;
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = currentLang === "hi" ? "hi-IN" : currentLang === "te" ? "te-IN" : "en-IN";
  recognition.interimResults = false;

  recognition.onstart = () => {
    voiceStatus.textContent = "Listening...";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    voiceStatus.textContent = `Command: ${transcript}`;

    if (transcript.includes("appointment") || transcript.includes("book")) {
      window.location.hash = "#appointment";
      speak("Opening appointment section.");
      return;
    }
    if (transcript.includes("doctor")) {
      window.location.hash = "#doctors";
      speak("Showing doctor list.");
      return;
    }
    if (transcript.includes("diet")) {
      window.location.hash = "#diet";
      speak("Showing diet list.");
      return;
    }
    if (transcript.includes("emergency")) {
      window.location.hash = "#emergency";
      speak("Emergency section opened. Call the hotline immediately.");
      return;
    }
    speak("Command not recognized. Please try again.");
  };

  recognition.onerror = () => {
    voiceStatus.textContent = "Unable to recognize voice. Please retry.";
  };

  recognition.onend = () => {
    if (voiceStatus.textContent === "Listening...") {
      voiceStatus.textContent = i18n[currentLang].voiceIdle;
    }
  };

  voiceBtn.addEventListener("click", () => {
    recognition.lang = currentLang === "hi" ? "hi-IN" : currentLang === "te" ? "te-IN" : "en-IN";
    recognition.start();
  });
}

appointmentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const patientName = document.getElementById("patientName").value.trim();
  const age = document.getElementById("patientAge").value.trim();
  const doctor = doctorSelect.value;
  const date = document.getElementById("appointmentDate").value;
  const symptoms = document.getElementById("symptoms").value.trim();

  if (!patientName || !age || !doctor || !date || !symptoms) {
    appointmentMessage.textContent = i18n[currentLang].missingFields;
    return;
  }

  try {
    await fetchJSON(`${API_BASE}/appointments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientName, age, doctor, date, symptoms }),
    });
    appointmentMessage.textContent = `${i18n[currentLang].appointmentSuccess} ${patientName}, ${doctor} on ${date}.`;
    appointmentForm.reset();
  } catch (error) {
    appointmentMessage.textContent = error.message || i18n[currentLang].genericError;
  }
});

languageSelect.addEventListener("change", (event) => {
  currentLang = event.target.value;
  applyTranslations(currentLang);
});

diseaseSelect.addEventListener("change", (event) => {
  renderDietResult(event.target.value);
});

readEmergencyBtn.addEventListener("click", () => {
  speak(i18n[currentLang].emergencyText);
});

referralForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const patientName = document.getElementById("referralName").value.trim();
  const contact = document.getElementById("referralContact").value.trim();
  const reason = document.getElementById("referralReason").value.trim();

  if (!patientName || !contact || !reason) {
    referralMessage.textContent = i18n[currentLang].missingReferralFields;
    return;
  }

  try {
    await fetchJSON(`${API_BASE}/referrals`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientName, contact, reason }),
    });
    referralMessage.textContent = i18n[currentLang].referralSuccess;
    speak(i18n[currentLang].referralSuccess);
    referralForm.reset();
  } catch (error) {
    referralMessage.textContent = error.message || i18n[currentLang].genericError;
  }
});

applyTranslations(currentLang);
setupVoiceCommands();
loadInitialData();
