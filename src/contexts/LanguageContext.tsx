import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es' | 'fr' | 'de' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    'Dashboard': 'Dashboard',
    'Generate QR': 'Generate QR',
    'Scan QR': 'Scan QR',
    'Sessions': 'Sessions',
    'Attendance': 'Attendance',
    'Reports': 'Reports',
    'Messages': 'Messages',
    'Calendar': 'Calendar',
    'Contacts': 'Contacts',
    'Settings': 'Settings',
    'Students': 'Students',
    'Avg Attendance': 'Avg Attendance',
    'Active': 'Active',
    'Need Attention': 'Need Attention',
    'Sign Out': 'Sign Out',
    'Smart Attendance': 'Smart Attendance',
  },
  es: {
    'Dashboard': 'Panel de Control',
    'Generate QR': 'Generar QR',
    'Scan QR': 'Escanear QR',
    'Sessions': 'Sesiones',
    'Attendance': 'Asistencia',
    'Reports': 'Reportes',
    'Messages': 'Mensajes',
    'Calendar': 'Calendario',
    'Contacts': 'Contactos',
    'Settings': 'Configuración',
    'Students': 'Estudiantes',
    'Avg Attendance': 'Asistencia Promedio',
    'Active': 'Activo',
    'Need Attention': 'Necesita Atención',
    'Sign Out': 'Cerrar Sesión',
    'Smart Attendance': 'Asistencia Inteligente',
  },
  fr: {
    'Dashboard': 'Tableau de Bord',
    'Generate QR': 'Générer QR',
    'Scan QR': 'Scanner QR',
    'Sessions': 'Sessions',
    'Attendance': 'Présence',
    'Reports': 'Rapports',
    'Messages': 'Messages',
    'Calendar': 'Calendrier',
    'Contacts': 'Contacts',
    'Settings': 'Paramètres',
    'Students': 'Étudiants',
    'Avg Attendance': 'Présence Moyenne',
    'Active': 'Actif',
    'Need Attention': 'Besoin d\'Attention',
    'Sign Out': 'Se Déconnecter',
    'Smart Attendance': 'Présence Intelligente',
  },
  de: {
    'Dashboard': 'Dashboard',
    'Generate QR': 'QR Generieren',
    'Scan QR': 'QR Scannen',
    'Sessions': 'Sitzungen',
    'Attendance': 'Anwesenheit',
    'Reports': 'Berichte',
    'Messages': 'Nachrichten',
    'Calendar': 'Kalender',
    'Contacts': 'Kontakte',
    'Settings': 'Einstellungen',
    'Students': 'Studenten',
    'Avg Attendance': 'Durchschnittliche Anwesenheit',
    'Active': 'Aktiv',
    'Need Attention': 'Braucht Aufmerksamkeit',
    'Sign Out': 'Abmelden',
    'Smart Attendance': 'Intelligente Anwesenheit',
  },
  hi: {
    'Dashboard': 'डैशबोर्ड',
    'Generate QR': 'QR जनरेट करें',
    'Scan QR': 'QR स्कैन करें',
    'Sessions': 'सत्र',
    'Attendance': 'उपस्थिति',
    'Reports': 'रिपोर्ट',
    'Messages': 'संदेश',
    'Calendar': 'कैलेंडर',
    'Contacts': 'संपर्क',
    'Settings': 'सेटिंग्स',
    'Students': 'छात्र',
    'Avg Attendance': 'औसत उपस्थिति',
    'Active': 'सक्रिय',
    'Need Attention': 'ध्यान देने की आवश्यकता',
    'Sign Out': 'साइन आउट',
    'Smart Attendance': 'स्मार्ट उपस्थिति',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
