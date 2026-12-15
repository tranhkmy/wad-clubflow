// Public fictional account suggestions only. Passwords and access roles still come through real sign-in.
export const demoAccounts = [
  { key: 'applicant', label: 'Applicant', email: 'studenta@clubflow.test', role: 'applicant' },
  { key: 'executive', label: 'Executive', email: 'exec@clubflow.test', role: 'executive' },
  {
    key: 'interviewer',
    label: 'Interviewer',
    email: 'int-content@clubflow.test',
    role: 'interviewer',
  },
];
export const suggestedAccount = (key) => demoAccounts.find((account) => account.key === key);
