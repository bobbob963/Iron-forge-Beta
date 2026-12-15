import type { TourStep } from './ForgeTour';
import type { UpdateStop } from './releaseNotes';

type Step = TourStep & { view: 'home' | 'stages' | 'general' | 'themes' | 'settings' | 'biologyPreview' | 'daily' | 'dailyPreview' | 'topicPreview' | 'explanationPreview' | 'unlockPreview' | 'breakPreview' };
export type UpdateWalk = { steps: Step[]; index: number; scroll: number };

export function updateSteps(stops: UpdateStop[], hasStages: boolean): Step[] {
  // Group related changes on the same screen even if they shipped separately.
  const steps: Step[] = [];
  if (stops.includes('super')) {
    steps.push({
      id: 'new-super', view: 'home', target: '[data-tour="stages"], [data-update="super-callout"]',
      title: 'Super Test has moved', action: 'click',
      instruction: 'This is a preview. When every stage in a subject and year is unlocked, this pop-up appears beside Stages. Click Stages to look inside.',
    }, {
      id: 'new-mix', view: 'stages', action: 'continue',
      target: hasStages ? '[data-update="super-card"]' : '[data-tour="stage-list"]',
      title: 'Practise past mistakes',
      instruction: hasStages
        ? 'Start here after unlocking every stage. Missed questions can return alongside exam-style problems. Correct answers make repeats less likely.'
        : 'This year has no stages for this subject yet. Try a subject with stages to get exam-style questions and another go at past mistakes.',
    });
  }
  if (stops.includes('balance')) steps.push({
    id: 'new-balance', view: 'home', target: '[data-update="balance"]', action: 'continue',
    title: 'Your subjects at a glance',
    instruction: 'Compare time and recall here. Choose a subject or use Work on next for a suggestion.',
  });
  if (stops.includes('daily')) steps.push({
    id: 'new-daily', view: 'home', target: '[data-update="daily"]', action: 'click',
    title: 'Open Daily',
    instruction: 'Click Daily to preview your test. You can also start from Home or Stages. This tour won’t start the clock or change your scores.',
  }, {
    id: 'new-daily-test', view: hasStages ? 'daily' : 'dailyPreview', action: 'continue',
    target: hasStages ? '[data-tour="daily-intro"]' : '[data-update="daily-preview"]',
    title: hasStages ? 'A fresh mix of 10 questions' : 'Choose an available test',
    instruction: hasStages
      ? 'Check the subject and year here. Mark Daily Test saves your score to that selection. Reset gives you a new mix, even after a reload.'
      : 'When this year has no questions for your subject, you’ll see available tests here. Choose one to switch and start, or cancel to keep your current selection.',
  });
  if (stops.includes('clock')) steps.push({
    id: 'new-clock', view: 'general', action: 'continue', target: '[data-update="clock-preview"]',
    title: 'Your clock pauses here',
    instruction: 'This is an example. General, Stats and marked answers keep your time on hold. Open a test to start. After a minute without input, scroll through the questions, answer one or choose Resume.',
  });
  if (stops.includes('break')) steps.push({
    id: 'new-break', view: 'breakPreview', target: '[data-update="break-preview"]', action: 'continue',
    title: 'A quieter break',
    instruction: 'This is a preview. Start break begins the countdown. Keep revising skips this break and starts a fresh work block.',
  });
  if (stops.includes('knowledge')) steps.push({
    id: 'new-knowledge', view: 'general', action: 'continue', target: '[data-update="knowledge-preview"]',
    title: 'Search General knowledge',
    instruction: 'In General, press / to search your notes. Hover over a dot to see what connects to it. Open a note or choose List to browse by topic. Your clock stays paused while you read.',
  });
  if (stops.includes('topics')) steps.push({
    id: 'new-topics', view: 'topicPreview', action: 'continue', target: '[data-update="topic-preview"]',
    title: 'Compare your topics',
    instruction: 'In this example, Topic 2 needs the most work. Open General → Stats for your own chart. Select a topic to see its stages, or choose Strongest first to see what’s going well.',
  });
  if (stops.includes('explanations')) steps.push({
    id: 'new-explanations', view: 'explanationPreview', action: 'continue', target: '[data-update="explanation-preview"]',
    title: 'See why the answer works',
    instruction: 'Here’s an example from Biology. After marking a test, hover over the ? or Tab to it for a short explanation. Click to keep it open. Press Esc to close it.',
  });
  if (stops.includes('unlock')) steps.push({
    id: 'new-unlock', view: 'unlockPreview', target: '[data-update="unlock-preview"]', action: 'continue',
    title: 'Find your next stage',
    instruction: 'In this example, a perfect score unlocked Aerobic Respiration. The New badge stays until you open the stage from your results or the list.',
  });
  if (stops.includes('biology')) steps.push({
    id: 'new-biology', view: 'biologyPreview', action: 'continue', target: '[data-update="bio-preview"]',
    title: 'Christmas Revision',
    instruction: 'In Year 11 → Bio → Stages, look for the two Recommended groups. Start either topic straight away. This preview keeps your own subject and year unchanged.',
  });
  if (stops.includes('gallery')) steps.push({
    id: 'new-gallery', view: 'themes', action: 'continue', target: '.theme-toolbar',
    title: 'Explore all 11 themes',
    instruction: 'Filter by unlock status and preview any locked design. Default Forge keeps its original colours, and Cyber Forge has a simpler skyline.',
  });
  if (stops.includes('effects')) steps.push({
    id: 'new-effects', view: 'themes', action: 'continue', target: '[data-artwork="ocean"]',
    title: 'See the new effects',
    instruction: 'The boat moves above the fish in Ocean Forge. In Japan, hold your pointer in the car’s path for five seconds. In Gold, move towards the thief to make it dodge.',
  });
  if (stops.includes('background')) steps.push({
    id: 'new-background', view: 'themes', action: 'continue', target: '[data-update="full-background"]',
    title: 'Fill the screen with your theme',
    instruction: 'Apply an unlocked illustrated theme, then use this switch to fill the window with its artwork. View artwork shows the scene on its own. Turn the switch off to return to the smaller header. Default Forge stays as it is.',
  });
  if (stops.includes('calm')) steps.push({
    id: 'new-calm', view: 'themes', action: 'continue', target: '.theme-heading [aria-label="Calm mode"]',
    title: 'Pause the movement', instruction: 'Use Calm mode when you want a still background. The setting is saved in this browser.',
  });
  if (stops.includes('updates')) steps.push({
    id: 'new-history', view: 'settings', action: 'continue', target: '[data-update="history"]',
    title: 'Catch up in one place',
    instruction: 'When you return, you’ll see every update you missed together. Open What’s new here to read the full history or replay the tour.',
  });
  return steps.map((step, i) => ({ ...step, buttonLabel: i + 1 === steps.length ? 'Finish tour' : 'Next' }));
}
