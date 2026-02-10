export const medicalKnowledgeBase = [
  {
    symptoms: ['headache', 'head pain', 'migraine'],
    keywords: ['headache', 'head pain', 'migraine', 'headache relief'],
    guidance: 'For headaches, rest in a quiet, dark room. Apply a cold compress to your forehead. Stay hydrated and avoid screens.',
    tablets: ['Paracetamol 500mg', 'Ibuprofen 400mg'],
    homeCare: 'Rest, cold compress, hydration, avoid triggers like bright lights or loud noise.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  },
  {
    symptoms: ['fever', 'high temperature', 'body ache'],
    keywords: ['fever', 'temperature', 'body ache', 'feverish'],
    guidance: 'For fever, take rest and stay hydrated. Monitor temperature regularly. Use light clothing.',
    tablets: ['Paracetamol 500mg', 'Acetaminophen'],
    homeCare: 'Rest, drink plenty of fluids, use damp cloth on forehead, light clothing.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  },
  {
    symptoms: ['cough', 'cold', 'sore throat'],
    keywords: ['cough', 'cold', 'throat pain', 'sore throat'],
    guidance: 'For cough and cold, stay warm and hydrated. Use honey and lemon for sore throat.',
    tablets: ['Cough syrup', 'Throat lozenges'],
    homeCare: 'Warm fluids, honey, steam inhalation, rest.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  },
  {
    symptoms: ['stomach pain', 'abdominal pain', 'nausea'],
    keywords: ['stomach pain', 'abdominal pain', 'nausea', 'vomiting'],
    guidance: 'For stomach issues, avoid heavy meals. Eat light, bland food. Stay hydrated.',
    tablets: ['Antacids', 'Digestive enzymes'],
    homeCare: 'Light diet, ginger tea, rest, avoid spicy food.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  },
  {
    symptoms: ['back pain', 'muscle pain', 'joint pain'],
    keywords: ['back pain', 'muscle pain', 'joint pain', 'body pain'],
    guidance: 'For body pain, apply warm compress. Gentle stretching may help. Avoid strenuous activity.',
    tablets: ['Ibuprofen 400mg', 'Pain relief gel'],
    homeCare: 'Warm compress, gentle exercise, proper posture, rest.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  },
  {
    symptoms: ['stress', 'anxiety', 'tension'],
    keywords: ['stress', 'anxiety', 'tension', 'worried'],
    guidance: 'For stress, practice deep breathing. Take breaks, exercise regularly.',
    tablets: ['Mild sedatives if prescribed'],
    homeCare: 'Deep breathing, meditation, exercise, adequate sleep.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  }
];

export const getMedicalAdvice = (symptoms) => {
  const lowerSymptoms = symptoms.toLowerCase();
  for (const entry of medicalKnowledgeBase) {
    if (entry.keywords.some(keyword => lowerSymptoms.includes(keyword))) {
      return {
        guidance: entry.guidance,
        tablets: entry.tablets,
        homeCare: entry.homeCare,
        disclaimer: entry.disclaimer
      };
    }
  }
  return {
    guidance: 'Please describe your symptoms in detail for better guidance.',
    tablets: [],
    homeCare: 'Rest and monitor your symptoms.',
    disclaimer: 'This is general information only. Please consult a qualified doctor for medical advice.'
  };
};
