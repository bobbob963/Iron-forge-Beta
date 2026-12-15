import { writtenQuestion as exam, type BiologyWrittenQuestion } from './biologyWrittenQuestions.ts';

// Original short-answer applications. Each marked idea must be present in the response.
// A stage key lets the Super Test target weak areas without mixing years or subjects.
export const superExamBank: Record<string, BiologyWrittenQuestion[]> = {
  'lang-danger-single-story': [
    exam('A speaker opens with a brief account of a mistake she made as a child, then draws a wider lesson. Name the storytelling technique in the opening.',
      'A personal anecdote.', /\banecdote\b|\bpersonal (story|experience)\b/),
  ],
  'lang-question-5-comparison': [
    exam('One traveller describes a harbour as a refuge. Another calls it a trap. Would you link their attitudes by similarity or contrast?',
      'Contrast.', /\b(contrast\w*|oppos\w*|differ\w*)\b/),
  ],
  'lang-chinese-cinderella': [
    exam('An author describes her own childhood using “I remember” and “my family”. Identify the grammatical narrative perspective.',
      'First person.', /\b(first|1st) person\b/),
  ],
  'lang-section-a-overview': [
    exam('An account reads “Thick mist hid the signals. We waited for an hour, and my interview went ahead without me.” Which weather condition caused the delay? Give one word.',
      'Mist.', /\b(mist(y)?|fog(gy)?)\b/),
  ],
  'lit-my-last-duchess': [
    exam('A poem consists of a collector speaking to a silent visitor. His account gradually exposes his jealousy. Which poetic form fits this structure?',
      'Dramatic monologue.', /\bdramatic monologue\b/),
  ],
  'lit-the-tyger': [
    exam('A speaker repeatedly asks who could have created a fearsome creature, expecting no answer from the reader. What kind of questions are these?',
      'Rhetorical questions.', /\brhetorical\b/),
  ],
  'lit-la-belle-dame': [
    exam('A poet retells a supernatural encounter in short, song-like narrative stanzas. Which traditional storytelling form does this suggest?',
      'A ballad.', /\bballads?\b/),
  ],
  'lit-sonnet-116': [
    exam('A poem about enduring love has three quatrains followed by a rhyming couplet. Name the type of sonnet suggested by that arrangement.',
      'Shakespearean sonnet.', /\b(shakespearean|shakespearian|english|elizabethan)\b/),
  ],
  'geo-coastal-processes': [
    exam('A survey records stronger swash than backwash and a beach that is getting wider. Which type of wave dominates?',
      'Constructive waves.', /\bconstructive\b/),
  ],
  'geo-coastal-landforms': [
    exam('An aerial photograph shows an arch in a headland. The roof later collapses, leaving a tall isolated pillar offshore. Name the new landform.',
      'A stack.', /\bstacks?\b/),
  ],
  'geo-sub-aerial-processes': [
    exam('A cliff breaks into smaller fragments as water freezes in cracks. Its chemical composition stays the same. Name the broad category of weathering.',
      'Mechanical weathering.', /\b(mechanical|physical|freeze thaw|frost shattering)\b/),
  ],
  'geo-economic-activity': [
    exam('A town loses a furniture factory but gains a hotel. Name the employment sector of the factory and then the hotel, in that order.',
      'Secondary, then tertiary.', /\b(secondary|manufacturing)\b.*\b(tertiary|services?)\b/),
  ],
  'pe-components-fitness': [
    exam('A coach wants to compare explosive leg power across a team using a jump measured against a wall. Name the fitness test.',
      'Vertical jump test.', /\b(vertical jump|sargent jump|sargent test)\b/),
  ],
  'pe-ranges-of-movement': [
    exam('A gymnast raises a straight arm sideways from the hip to shoulder height. Which movement occurs at the shoulder?',
      'Abduction.', /\babduct(ion|ing)?\b/),
  ],
  'pe-spor-fitt': [
    exam('A cyclist goes from two sessions a week to four. Session length, effort and activity stay the same. Which FITT variable changes?',
      'Frequency.', /\bfrequency\b/),
  ],
  'pe-classification-skills': [
    exam('A player must change a pass as a defender moves unexpectedly. On the open–closed continuum, which end best fits this skill?',
      'Open.', /\bopen\b/),
  ],
  'bio-chemical-digestion': [
    exam('A digestive enzyme releases glycerol and fatty acids from a meal. Name this enzyme.',
      'Lipase.', /\blipases?\b/),
  ],
  'bio-absorption': [
    exam('A diagram shows a damaged ileum with flattened villi. Which property of the lining has decreased, slowing absorption?',
      'Surface area.', /\bsurface area\b|\babsorptive area\b/),
  ],
  'bio-cardiovascular-system': [
    exam('A vessel has a relatively wide lumen, a thin wall and valves that prevent backflow. Identify the type of vessel.',
      'A vein.', /\bveins?\b/),
  ],
  'bio-thermoregulation': [
    exam('At the finish of a race, more blood flows near the skin as the skin arterioles widen. Give the biological term for this widening.',
      'Vasodilation.', /\bvaso ?dilat(ion|ation|e|es|ing)\b/),
  ],
  'dt-motion-types': [
    exam('The needle of a sewing machine repeatedly travels up and down along one straight line. Identify this type of motion.',
      'Reciprocating motion.', /\breciprocat(ing|ion|es?)\b/),
  ],
  'dt-systems-diagrams': [
    exam('A desk lamp has a light sensor, a controller and an LED. In an input–process–output diagram, which component belongs in the process box?',
      'The controller.', /\b(micro)?controller\b/),
  ],
  'dt-structures-types': [
    exam('A display stand carries its load through rods joined into triangles. Is it a mass, frame or shell structure?',
      'A frame structure.', /\b(frame|framework|framed)\b/),
  ],
  'dt-electronics-materials': [
    exam('Copper wire carries current inside a cable. Which electrical property makes the plastic outer layer suitable to touch?',
      'It is an electrical insulator.', /\binsulat(or|ion|ing|es?)\b|\b(high resistance|poor conductor|non ?conduct\w*)\b/),
  ],
  'chem-electronic-configuration': [
    exam('An atom with electron arrangement 2,8,1 loses its outer electron. Which charge will its ion have? Give the sign and number.',
      '+1.', /^(\+ ?1|1 ?\+|positive (one|1)|(one|1) positive)$/),
  ],
  'chem-ionic-bonding': [
    exam('A solid consists of Mg²⁺ and F⁻ ions. Write its simplest electrically neutral formula.',
      'MgF₂.', /^mg *f *2$/),
  ],
  'chem-energetics': [
    exam('An energy diagram puts the products below the reactants. Classify the reaction and give the sign of the enthalpy change in words.',
      'Exothermic, negative.', /\bexothermic\b/, /\bnegative\b/),
  ],
  'chem-crude-oil': [
    exam('A refinery separates hydrocarbons in a column with a temperature gradient. Which physical property determines where each vapour condenses?',
      'Boiling point.', /\b(boiling (points?|temperatures?|ranges?)|condensation temperature)\b/),
  ],
  'phys-motion-position': [
    exam('A tram covers 240 metres in 30 seconds. Calculate its average speed in metres per second. Give the numerical value.',
      '8', /^(8(\.0+)?|eight)( ?(m\/s|m s ?1|metres? per second))?$/),
  ],
  'phys-force-shape': [
    exam('A driver travels 12 m while reacting and then a further 23 m while braking. Calculate the total stopping distance in metres.',
      '35 m', /^35(\.0+)? *(m|metres?|meters?)?$/),
  ],
  'phys-energy-transfers': [
    exam('A motor transfers 45 J usefully from an input of 60 J. Calculate its efficiency as a percentage.',
      '75%', /^75(\.0+)? *(%|per ?cent)?$/),
  ],
  'phys-electricity': [
    exam('A lamp has a resistance of 12 ohms and carries a current of 0.5 A. Calculate the potential difference across the lamp in volts.',
      '6 V', /^(6(\.0+)?|six) *(v|volts?)?$/),
  ],
  'hist-zollverein-nationalism': [
    exam('A merchant in 1835 reports that many internal customs duties have disappeared between German states. Which Prussian-led organisation explains this?',
      'The Zollverein.', /\bzollverein\b/),
  ],
  'hist-german-unification-1848-50': [
    exam('A cartoon shows a crown offered by the Frankfurt Parliament in 1849. Which German state did the king who refused it rule?',
      'Prussia.', /\bprussia(n)?\b/),
  ],
  'hist-bismarck-austria-1866': [
    exam('A map shows Prussia leading the new North German Confederation after the war of 1866. Which defeated rival was excluded from that arrangement?',
      'Austria.', /\baustria(n)?\b/),
  ],
  'hist-france-1848': [
    exam('A historian groups evidence about poor harvests, food prices and unemployment. Would this paragraph address economic or constitutional causes of unrest in France in 1848?',
      'Economic causes.', /\beconomic\b/),
  ],
  'rs-three-marks': [
    exam('A Buddhist uses the changing colours of autumn leaves to illustrate that nothing stays the same. Name this Mark of Existence.',
      'Anicca (impermanence).', /\b(anicca|anitya|impermanence)\b/),
  ],
  'rs-eightfold-path': [
    exam('Someone refuses to repeat a rumour because it may damage a friendship. Which aspect of the Eightfold Path specifically concerns the words they choose?',
      'Right speech.', /\b(right|wise|correct|skilful|skillful) speech\b/),
  ],
  'rs-existence-of-god': [
    exam('A writer compares the order of the universe to the arrangement of parts in a clock and infers a creator. Name the argument.',
      'The design argument.', /\b(design|teleological)\b/),
  ],
  'rs-revelation-divine': [
    exam('A believer describes a private vision as a direct experience of God. Which type of revelation does this illustrate?',
      'Special revelation.', /\b(special|specific|direct) revelation\b|^special$/),
  ],
  'bio-y11-t1-obtaining-nutrition': [
    exam('A menu provides enough iron and vitamin D but lacks the main mineral needed for strong bones. Which mineral should be added?',
      'Calcium.', /\bcalcium\b|^ca$/),
  ],
  'bio-y11-t1-chemical-digestion': [
    exam('A diagram shows bile separating a large fat globule into tiny droplets. Name this process and the enzyme that now has a larger area to act on.',
      'Emulsification and lipase.', /\bemulsif\w*\b/, /\blipases?\b/),
  ],
  'bio-y11-t1-absorption': [
    exam('A cell takes up glucose against its concentration gradient. Name the transport process and the molecule that supplies its energy.',
      'Active transport and ATP.', /\bactive transport\b/, /\b(atp|adenosine triphosphate)\b/),
  ],
  'bio-y11-t1-removing-waste': [
    exam('After a long run with little water, the blood becomes more concentrated. Name the hormone released in greater amounts and the kidney duct whose permeability it changes.',
      'ADH and the collecting duct.', /\b(adh|anti ?diuretic hormone|vasopressin)\b/, /\bcollecting ducts?\b/),
  ],
  'bio-y11-t2-exercise': [
    exam('During a withdrawal reflex, an impulse leaves the spinal cord and travels to a muscle. Identify the type of neurone carrying this outgoing impulse.',
      'Motor neurone.', /\b(motor|efferent) (neurones?|neurons?|nerves?)\b|^(motor|efferent)$/),
  ],
  'bio-y11-t2-thermoregulation': [
    exam('A person is sweating in humid air but very little sweat changes into water vapour. Which heat-loss process is being limited?',
      'Evaporation.', /\bevaporat\w*\b/),
  ],
  'bio-y11-t2-lifestyle-diseases': [
    exam('A pollution report describes a gas that reduces oxygen carriage by binding to a protein in red blood cells. Name the gas and that protein.',
      'Carbon monoxide and haemoglobin.', /\b(carbon monoxide|co)\b/, /\bh(ae|e)moglobin\b/),
  ],
  'bio-y11-t2-immunity': [
    exam('A graph shows a much faster antibody response following a second exposure to the same antigen. Which long-lived cells explain the difference?',
      'Memory cells.', /\bmemory( b| t)? (cells?|lymphocytes?)\b/),
  ],
  'bio-y11-t3-variation': [
    exam('Identical twins have different scars after growing up in different places. Classify this difference by its cause.',
      'Environmental variation.', /\b(environmental|environment|acquired)\b/),
  ],
  'bio-y11-t3-mitosis': [
    exam('A human skin cell with 46 chromosomes divides during repair. Give the number of chromosomes in each new cell.',
      '46', /^46( chromosomes?)?( in each( cell)?)?$/),
  ],
  'bio-y11-t3-alleles': [
    exam('A family tree shows a child with two different alleles for a trait. The child displays the dominant characteristic. What term describes the allele combination?',
      'Heterozygous.', /\bheterozygo(us|te)\b/),
  ],
  'bio-y11-t3-crosses': [
    exam('A genetic diagram shows four equally likely outcomes, BB, Bb, Bb and bb. Only bb gives the recessive phenotype. Give its probability as a percentage.',
      '25%', /^25(\.0+)? *(%|per ?cent)?$/),
  ],
};
