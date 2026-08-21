import React, { createContext, useContext, useState } from 'react';

const ConsultationContext = createContext(null);

export function ConsultationProvider({ children }) {
  const [consultation, setConsultation] = useState({
    patientName: '',
    patientAge: '',
    patientGender: '',
    quickHistory: '',
    symptomsText: '',
    symptomsChips: [],
    followupAnswers: [],
    uploadedFiles: [],
    savedId: null,
  });

  const update = (fields) => setConsultation((prev) => ({ ...prev, ...fields }));
  const reset = () =>
    setConsultation({
      patientName: '',
      patientAge: '',
      patientGender: '',
      quickHistory: '',
      symptomsText: '',
      symptomsChips: [],
      followupAnswers: [],
      uploadedFiles: [],
      savedId: null,
    });

  return (
    <ConsultationContext.Provider value={{ consultation, update, reset }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  return useContext(ConsultationContext);
}
