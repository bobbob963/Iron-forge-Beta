import { useId, useMemo, useState } from 'react';
import { ChartBar, ChevronDown } from 'lucide-react';
import type { RecallPoint } from './revisionResults';
import { accuracy, rankScores, topicScores, type Score, type TopicStage } from './topicAccuracy';
import './topicChart.css';

type Props = { stages: readonly TopicStage[]; history: readonly RecallPoint[] };

function ChartScale() {
  return (
    <div aria-hidden="true" className="topic-grid topic-scale">
      <span>Topic</span>
      <div>{[0, 25, 50, 75, 100].map(value => <span key={value}>{value}%</span>)}</div>
      <span>Accuracy</span>
      <span>Correct</span>
    </div>
  );
}

function Bar({ score, expandable = false }: { score: Score; expandable?: boolean }) {
  const rate = accuracy(score);
  const percent = rate === null ? null : rate * 100;
  const label = percent !== null && percent > 0 && percent < 0.5 ? '<1%'
    : percent !== null && percent >= 99.5 && percent < 100 ? '>99%'
    : Math.round(percent ?? 0) + '%';
  return (
    <>
      <span className="topic-name">
        {expandable && <ChevronDown size={16} aria-hidden="true" />}
        {score.title}
      </span>
      <span aria-hidden="true" className="topic-track">
        {percent !== null && <span className="topic-bar" style={{ width: percent + '%' }} />}
      </span>
      {percent === null ? <span className="topic-unseen">No attempts</span> : (
        <>
          <strong className="topic-percent">{label}</strong>
          <span className="topic-count">{score.correct}/{score.attempted}<span className="sr-only"> correct</span></span>
        </>
      )}
    </>
  );
}

function comparison(scores: readonly Score[]) {
  const rates = scores.filter(score => score.attempted).map(score => score.correct / score.attempted);
  const low = Math.min(...rates), high = Math.max(...rates);
  const comparable = rates.length > 1 && low !== high;
  function rank(score: Score) {
    if (!score.attempted) return 'empty';
    const value = score.correct / score.attempted;
    if (comparable && value === low) return 'low';
    if (comparable && value === high) return 'high';
    return 'normal';
  }
  return { comparable, rank };
}

function StageBreakdown({ scores, strongestFirst }: { scores: Score[]; strongestFirst: boolean }) {
  const { rank } = comparison(scores);
  return (
    <ul className="topic-stages">
      {rankScores(scores, strongestFirst).map(stage => (
        <li className="topic-grid stage-row" key={stage.title} data-rank={rank(stage)}>
          <Bar score={stage} />
        </li>
      ))}
    </ul>
  );
}

export function TopicChart({ stages, history }: Props) {
  const id = useId();
  const topics = useMemo(() => topicScores(stages, history), [stages, history]);
  const [expanded, setExpanded] = useState<string | null>(() => topics.length === 1 ? topics[0].title : null);
  const [strongestFirst, setStrongestFirst] = useState(false);
  const { comparable, rank } = comparison(topics);
  const attempted = topics.some(topic => topic.attempted);
  const olderScores = history.some(point => !Array.isArray(point.questions));

  return (
    <figure className="revision-recall topic-chart" aria-labelledby={id}>
      <figcaption className="revision-recall-heading">
        <div>
          <h3 id={id}><ChartBar aria-hidden="true" size={20} />Topic accuracy</h3>
          {topics.length > 0 && <p>Open a topic to compare its stages. Each answered question counts, including retries.</p>}
        </div>
        {attempted && (
          <select aria-label="Sort topics and stages" value={strongestFirst ? 'high' : 'low'}
            onChange={event => setStrongestFirst(event.target.value === 'high')}>
            <option value="low">Weakest first</option>
            <option value="high">Strongest first</option>
          </select>
        )}
      </figcaption>
      {!topics.length ? <p className="revision-recall-empty">No topics are available for this subject and year yet.</p> : (
        <>
          {!attempted && <p className="topic-start">Mark a test with questions from these topics to see your first bars.</p>}
          <ChartScale />
          {rankScores(topics, strongestFirst).map(topic => {
            const open = topic.title === expanded;
            const panelId = id + '-' + topics.indexOf(topic);
            return (
              <div key={topic.title} className="topic-group">
                <button type="button" className="topic-grid topic-row" data-rank={rank(topic)}
                  aria-expanded={open} aria-controls={panelId} onClick={() => setExpanded(open ? null : topic.title)}>
                  <Bar score={topic} expandable />
                </button>
                <div id={panelId} hidden={!open}>
                  {open && <StageBreakdown scores={topic.stages} strongestFirst={strongestFirst} />}
                </div>
              </div>
            );
          })}
          <div className="topic-footer">
            {(comparable || topics.some(topic => topic.title === expanded && comparison(topic.stages).comparable)) && (
              <div className="topic-key">
                <span data-rank="low">Lowest accuracy</span>
                <span data-rank="high">Highest accuracy</span>
              </div>
            )}
            <p>Includes topic questions from Stages, Daily and Super Test. Skipped questions don’t count.</p>
            {olderScores && <p>Older tests with only an overall score appear in Lifetime recall.</p>}
          </div>
        </>
      )}
    </figure>
  );
}

// This example stays separate from personal results, even on a first visit.
const example: Score[] = [
  { title: 'Topic 2', correct: 4, attempted: 10 },
  { title: 'Topic 3', correct: 7, attempted: 10 },
  { title: 'Topic 1', correct: 9, attempted: 10 },
];

export function TopicChartPreview() {
  const { rank } = comparison(example);
  return (
    <figure className="revision-recall topic-chart topic-preview" data-update="topic-preview">
      <figcaption className="revision-recall-heading">
        <div>
          <h3><ChartBar aria-hidden="true" size={20} />Topic accuracy</h3>
          <p>Example scores · Year 11 Biology</p>
        </div>
      </figcaption>
      <ChartScale />
      {example.map(score => (
        <div key={score.title} className="topic-grid topic-row" data-rank={rank(score)}>
          <Bar score={score} />
        </div>
      ))}
    </figure>
  );
}
