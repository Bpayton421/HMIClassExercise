import { PatientRecord } from './types';

export const INITIAL_PATIENT_RECORDS: PatientRecord[] = [
  {
    id: 'PT-1001',
    patientName: 'Arthur Vance',
    comment: 'The nurse, Sarah, was wonderful, but the check-in portal was so hard to use! It took me 20 minutes to find my appointment, and there was no one at the front desk to help. I am 72 and my vision is not great.',
    serviceLine: 'Geriatric Psychiatry',
    visitType: 'In-Patient',
    satisfactionScore: 2,
    communicationRating: 4,
    date: '2026-06-15',
    persona: 'Elder Tech-Struggler',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'Yes',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1002',
    patientName: 'Liam K.',
    comment: 'I had to wait for 2 hours in the waiting room for my psychiatric consultation without any explanation. When I asked the receptionist, they were incredibly rude. This is unacceptable for someone suffering from severe anxiety.',
    serviceLine: 'Adult Outpatient Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 1,
    communicationRating: 1,
    date: '2026-06-18',
    persona: 'High Anxiety Patient',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'No'
  },
  {
    id: 'PT-1003',
    patientName: 'Maria S.',
    comment: 'The doctor prescribed a new medication but did not explain how to take it or what the side effects are. When I got home, the pharmacy labels said something completely different. I felt so unsafe and confused.',
    serviceLine: 'Psychiatric Services',
    visitType: 'Out-Patient',
    satisfactionScore: 1,
    communicationRating: 1,
    date: '2026-06-20',
    persona: 'Confused Senior',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'No'
  },
  {
    id: 'PT-1004',
    patientName: 'Chloe D.',
    comment: 'I received a bill for $450 even though my insurance was supposed to cover everything. The billing office keeps transferring me to automated voicemail and won\'t return my calls. This is stressing me out so much.',
    serviceLine: 'Billing & Administration',
    visitType: 'Out-Patient',
    satisfactionScore: 2,
    communicationRating: 2,
    date: '2026-06-22',
    persona: 'Low-Income Parent',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1005',
    patientName: 'Robert G.',
    comment: 'Extremely clean facility and amazing medical staff. Doctor James took his time to explain my recovery plan clearly. Best experience I\'ve had at a behavioral clinic.',
    serviceLine: 'Addiction Recovery Services',
    visitType: 'In-Patient',
    satisfactionScore: 5,
    communicationRating: 5,
    date: '2026-06-24',
    persona: 'Grateful Veteran',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1006',
    patientName: 'Elena M.',
    comment: 'No transition plan was offered when I was discharged yesterday. I have no idea when my follow-up appointment is, and they didn\'t send my prescription to the pharmacy. Now I am out of my meds!',
    serviceLine: 'Crisis Stabilization Unit',
    visitType: 'In-Patient',
    satisfactionScore: 1,
    communicationRating: 1,
    date: '2026-06-26',
    persona: 'Discharged Patient in Crisis',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'No'
  },
  {
    id: 'PT-1007',
    patientName: 'David T.',
    comment: 'The clinic was not wheelchair accessible; the ramp was blocked by garbage bins and the automatic door opener was broken. I had to crawl up the step to get in. This is a massive safety hazard and discriminatory.',
    serviceLine: 'Adult Outpatient Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 1,
    communicationRating: 3,
    date: '2026-06-28',
    persona: 'Disabled Advocate',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1008',
    patientName: 'Sophia L.',
    comment: 'I don\'t speak English well and requested an interpreter 3 days in advance. When I arrived, they told me they didn\'t have one and made my 10-year-old daughter translate my personal psychiatric symptoms. I felt so humiliated and violated.',
    serviceLine: 'Child & Family Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 1,
    communicationRating: 1,
    date: '2026-06-30',
    persona: 'Non-English Speaking Mother',
    languageBarrier: 'Yes',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'No'
  },
  {
    id: 'PT-1009',
    patientName: 'Julian R.',
    comment: 'The telehealth app kept crashing during my therapy session. I lost 25 minutes of my 45-minute session, but they still billed me the full co-pay! I want a refund.',
    serviceLine: 'Telehealth Psychiatry',
    visitType: 'Tele-Health',
    satisfactionScore: 2,
    communicationRating: 2,
    date: '2026-07-01',
    persona: 'Digital Professional',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1010',
    patientName: 'Naomi P.',
    comment: 'The therapist was highly professional, and our sessions have been a lifeline. Scheduling, however, is a nightmare. You can never get through on the phone and online booking is always broken.',
    serviceLine: 'Adult Outpatient Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 3,
    communicationRating: 5,
    date: '2026-07-02',
    persona: 'Busy Working Mother',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'Yes',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1011',
    patientName: 'Samuel W.',
    comment: 'I had an intake appointment today and everyone was so respectful. They asked for my preferred pronouns and respected my pace. Very queer-friendly space, which is rare around here.',
    serviceLine: 'LGBTQ+ Affirming Services',
    visitType: 'Out-Patient',
    satisfactionScore: 5,
    communicationRating: 5,
    date: '2026-07-03',
    persona: 'Transgender Young Adult',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1012',
    patientName: 'Grace H.',
    comment: 'The nurse whispered to her colleague and laughed when I was crying in the lobby. I felt completely judged and my privacy was violated. I won\'t be returning to this clinic.',
    serviceLine: 'Adult Outpatient Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 1,
    communicationRating: 1,
    date: '2026-07-05',
    persona: 'Stigmatized Patient',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'No'
  },
  {
    id: 'PT-1013',
    patientName: 'Marcus Y.',
    comment: 'The doctor spent the entire 15 minutes typing on his computer, never looking at me once. He just handed me a refill and sent me out. I feel like a line item, not a patient who is struggling.',
    serviceLine: 'Psychiatric Services',
    visitType: 'Out-Patient',
    satisfactionScore: 2,
    communicationRating: 2,
    date: '2026-07-06',
    persona: 'Disconnected Patient',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1014',
    patientName: 'Olga P.',
    comment: 'The therapist was great but I could hear the entire therapy session next door through the thin drywall. It made me realize everyone in the waiting room can probably hear my personal trauma as well. Complete privacy failure.',
    serviceLine: 'Adult Outpatient Therapy',
    visitType: 'Out-Patient',
    satisfactionScore: 2,
    communicationRating: 4,
    date: '2026-07-07',
    persona: 'Privacy-Sensitive Adult',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'No',
    followUpCompliant: 'Yes'
  },
  {
    id: 'PT-1015',
    patientName: 'Raymond F.',
    comment: 'The facility is in a very remote area, and there is no public transit. I had to pay $60 for an Uber to make my appointment. There needs to be a mobile clinic or more virtual telehealth therapists available.',
    serviceLine: 'Community Mental Health',
    visitType: 'Out-Patient',
    satisfactionScore: 3,
    communicationRating: 3,
    date: '2026-07-08',
    persona: 'Rural Low-Income Senior',
    languageBarrier: 'No',
    digitalLiteracyChallenge: 'Yes',
    followUpCompliant: 'No'
  }
];

export function convertToCSV(records: PatientRecord[]): string {
  const headers = [
    'Patient_ID',
    'Patient_Name',
    'Patient_Feedback',
    'Service_Line',
    'Visit_Type',
    'Satisfaction_Score',
    'Communication_Rating',
    'Date_Of_Visit',
    'Persona',
    'Language_Barrier',
    'Digital_Literacy_Challenge',
    'Follow_Up_Compliant'
  ];

  const csvRows = [
    headers.join(','),
    ...records.map(r => {
      const escape = (text: string) => {
        const str = String(text ?? '').replace(/"/g, '""');
        return `"${str}"`;
      };
      return [
        r.id,
        r.patientName,
        escape(r.comment),
        escape(r.serviceLine),
        r.visitType,
        r.satisfactionScore,
        r.communicationRating,
        r.date,
        escape(r.persona),
        r.languageBarrier,
        r.digitalLiteracyChallenge,
        r.followUpCompliant
      ].join(',');
    })
  ];

  return csvRows.join('\n');
}
