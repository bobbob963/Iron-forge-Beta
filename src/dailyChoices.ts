type Subject = {
  id: string;
  title: string;
  topics: readonly { section: string; questions: readonly unknown[] }[];
};

export type DailyChoice = { subjectId: string; title: string; year: string };

// Offer a real question bank in the same subject first, then other subjects
// from this student's list in the selected year. Never switch on their behalf.
export function dailyChoices(subjects: readonly Subject[], subjectId: string, year: string, years: readonly string[]) {
  const choices: DailyChoice[] = [];
  function add(subject: Subject, section: string) {
    if (!subject.topics.some(topic => topic.section === section && topic.questions.length)) return;
    const title = subject.id === 'bio' ? 'Biology' : subject.title;
    choices.push({ subjectId: subject.id, title, year: section });
  }
  const current = subjects.find(subject => subject.id === subjectId);
  if (current) for (const other of years) if (other !== year) add(current, other);
  for (const subject of subjects) if (subject.id !== subjectId) add(subject, year);
  return choices;
}
