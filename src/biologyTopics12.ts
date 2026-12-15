import { writtenQuestion, type BiologyWrittenQuestion } from './biologyWrittenQuestions.ts';

function choice(q: string, options: [string, string, string, string], correct: number) {
  return { q, options, answer: options[correct] };
}

function stage(
  id: string, topicGroup: string, title: string, notes: string[],
  choices: ReturnType<typeof choice>[], recall: BiologyWrittenQuestion,
) {
  return {
    id, topicGroup, title, notes, recommended: true, section: 'Year 11', level: 'Revision Forge',
    status: 'Not forged', questions: [...choices, recall], recall,
  };
}

export const biologyTopics12Stages = [
  stage("bio-y11-t1-what-is-life", "Christmas Revision · Topic 1", "What is Life?", [
    "A living organism obtains nutrients, respires, excretes metabolic waste, detects and responds to stimuli, moves, regulates internal conditions, reproduces, and grows and develops. A plant bending towards light shows that movement can occur while an organism stays rooted.  ·  4BI1 1.1 · Book 2–6 · CGP 1",
  ], [
    choice("A shoot bends towards a window. Which two life processes does this most directly show?", ["Movement and sensitivity", "Nutrition and respiration", "Reproduction and growth", "Excretion and homeostasis"], 0),
    choice("Which observation is an example of excretion?", ["An animal egests undigested fibre", "A seed absorbs water", "Carbon dioxide from respiration leaves a cell", "A cell takes up glucose"], 2),
  ], writtenQuestion("What term describes keeping internal conditions within narrow limits?", "Homeostasis.", /homeosta/)),
  stage("bio-y11-t1-aerobic-respiration", "Christmas Revision · Topic 1", "Aerobic Respiration", [
    "Glucose + oxygen → carbon dioxide + water. In symbols, C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. Count atoms on each side to check the balance.  ·  4BI1 2.37 · Book 71 · CGP 29",
    "Cells transfer some of the energy released from glucose to ATP. ATP then supplies energy where the cell needs it, for example during muscle contraction.  ·  4BI1 2.34 · Book 70 · CGP 29",
    "Germinating seeds release heat and carbon dioxide. A temperature rise and a carbon dioxide indicator change are two different observations. Compare each with a control containing the same mass of non-respiring material.  ·  4BI1 2.39 · Book 72, 74–75 · CGP 30",
  ], [
    choice("Which pair of substances must appear on the left of the aerobic respiration equation?", ["Glucose and water", "Glucose and oxygen", "Carbon dioxide and water", "Oxygen and carbon dioxide"], 1),
    choice("A flask of germinating seeds warms more than a control flask. Which conclusion best fits the result?", ["Seeds absorb heat only when they photosynthesise", "Oxygen is the source of the heat energy", "Heat is converted into glucose", "Respiration transfers some energy as heat"], 3),
  ], writtenQuestion("Name the molecule that transfers energy from respiration to muscle contraction.", "ATP.", /\batp\b|adenosine triphosphate/)),
  stage("bio-y11-t1-obtaining-nutrition", "Christmas Revision · Topic 1", "Obtaining Nutrition", [
    "A balanced diet supplies carbohydrate, protein, fat, vitamins, minerals, fibre and water in proportions suited to the person.  ·  4BI1 2.24 · Book 61 · CGP 15",
    "Bread supplies carbohydrate for respiration, pulses supply protein for growth, and oils supply lipids for energy storage. Carrots supply a precursor of vitamin A for vision, citrus fruit supplies vitamin C for connective tissue, and oily fish supplies vitamin D for calcium absorption. Dairy foods supply calcium for bones and beans supply iron for haemoglobin. Water is a solvent and wholegrain fibre helps food move through the gut.  ·  4BI1 2.25 · Book 61 · CGP 15",
    "An athlete usually needs more energy than the same person at rest. Growth increases demand in children and pregnancy increases demand as new tissue forms.  ·  4BI1 2.26 · Book 62 · CGP 15",
    "Estimate food energy by measuring how much a known mass of water warms when a known mass of food burns. Energy transferred to water in joules ≈ mass of water in grams × 4.2 × temperature rise in °C. Divide by mass of food burned for J/g. Heat lost to the surroundings lowers the estimate.  ·  4BI1 2.33B · Book 63 · CGP 16",
  ], [
    choice("A diet provides enough energy but very little iron. Which substance is the body likely to struggle to make?", ["Glycogen", "Bile salts", "Haemoglobin", "Vitamin D"], 2),
    choice("During food calorimetry some heat escapes without warming the water. What happens to the calculated energy per gram?", ["It is lower than the true value", "It is higher than the true value", "It is unchanged", "It measures the mass of carbohydrate directly"], 0),
  ], writtenQuestion("A person eats almost no fruit or vegetables. Which vitamin deficiency can cause scurvy?", "Vitamin C.", /vitamin c\b|ascorbic/)),
  stage("bio-y11-t1-biological-molecules", "Christmas Revision · Topic 1", "Biological Molecules", [
    "Starch and glycogen are chains of glucose units. Proteins are chains of amino acids. A triglyceride contains glycerol joined to three fatty acids.  ·  4BI1 2.8 · Book 19–26 · CGP 13",
    "Carbohydrates and lipids contain carbon, hydrogen and oxygen. Proteins also contain nitrogen and some contain sulfur.  ·  4BI1 2.7 · Book 19–26 · CGP 13",
    "Match each food test to a positive observation. Glucose gives a green to brick-red result when heated with Benedict’s solution, starch turns iodine blue-black, protein turns Biuret reagent lilac, and lipid gives a cloudy white emulsion in the ethanol emulsion test.  ·  4BI1 2.9 · Book 19–26 · CGP 14",
  ], [
    choice("A food sample turns lilac with Biuret reagent. Which building blocks make up the detected nutrient?", ["Glucose units", "Fatty acids only", "Glycerol only", "Amino acids"], 3),
    choice("Which test and result indicate starch?", ["Benedict’s solution turns brick-red", "Iodine turns blue-black", "Biuret reagent turns lilac", "An ethanol emulsion becomes white"], 1),
  ], writtenQuestion("Name the two kinds of building block in a triglyceride.", "Glycerol and fatty acids.", /glycerol/, /fatty acid/)),
  stage("bio-y11-t1-ingestion-and-mechanical-digestion", "Christmas Revision · Topic 1", "Ingestion and Mechanical Digestion", [
    "Trace a meal from mouth to oesophagus, stomach, duodenum, ileum, colon, rectum and anus. Chewing breaks food into smaller pieces. The stomach churns food, the duodenum receives pancreatic enzymes, the ileum absorbs digested nutrients, the colon absorbs water and the rectum stores faeces. Food does not pass through the pancreas.  ·  4BI1 2.27 · Book 64 · CGP 18",
    "Peristalsis is a wave of muscular contraction and relaxation in the gut wall. Circular muscles contract behind the food and relax ahead of it.  ·  4BI1 2.28 · Book 65 · CGP 17",
    "Build an example across the levels of organisation: a mitochondrion in a muscle cell, muscle cells in muscle tissue, muscle tissue in the stomach, and the stomach in the digestive system.  ·  4BI1 2.1 · Book 15 · CGP 2",
    "Enzymes speed up metabolic reactions and can be reused. An active site binds a substrate with a complementary shape.  ·  4BI1 2.10 · Book 27 · CGP 6",
  ], [
    choice("Which event is mechanical digestion?", ["Teeth break a food particle into smaller pieces", "Amylase releases maltose from starch", "Lipase releases fatty acids", "Protease breaks peptide bonds"], 0),
    choice("Which sequence goes from smallest to largest level of organisation?", ["Cell, organelle, tissue, organ system, organ", "Tissue, cell, organelle, organ, organ system", "Organelle, cell, tissue, organ, organ system", "Organelle, tissue, organ, cell, organ system"], 2),
  ], writtenQuestion("Name the coordinated waves of muscular contraction that propel food along the gut.", "Peristalsis.", /peristal/)),
  stage("bio-y11-t1-chemical-digestion", "Christmas Revision · Topic 1", "Chemical Digestion", [
    "Amylase breaks starch into maltose and maltase breaks maltose into glucose. Proteases produce amino acids from proteins. Lipases release fatty acids and glycerol from lipids.  ·  4BI1 2.29 · Book 66–67 · CGP 17",
    "To compare enzyme activity at different temperatures, keep pH and starting concentrations constant. With amylase and starch, compare the time until iodine stops turning blue-black. For a fixed endpoint, a shorter time means a higher rate.  ·  4BI1 2.12 · Book 29 · CGP 7",
    "Warming towards the optimum increases successful collisions. Above the optimum, the active site may change shape and the rate falls. Cooling usually slows an enzyme without denaturing it.  ·  4BI1 2.11 · Book 28–29 · CGP 6",
    "The liver makes bile. The gall bladder stores it until it is released into the duodenum.  ·  4BI1 2.30 · Book 66 · CGP 17",
    "Alkaline bile helps neutralise acid from the stomach. It separates fat into smaller droplets, increasing the surface available to lipase.  ·  4BI1 2.31 · Book 66 · CGP 17",
    "Each enzyme has an optimum pH. A change in pH can alter the active site and reduce binding of its substrate.  ·  4BI1 2.13 · Book 30 · CGP 6",
    "Compare the same enzyme reaction in buffers of different pH at a fixed temperature. Measure the same endpoint each time, repeat the measurements and plot rate against pH.  ·  4BI1 2.14B · Book 30–31 · CGP 7",
  ], [
    choice("Bile divides fat into many small droplets. Why does this speed up digestion?", ["Bile turns fatty acids into glucose", "Lipase can act on a larger surface area", "Lipase becomes a carbohydrate", "Bile digests the fat into glycerol"], 1),
    choice("Which design best tests the effect of pH on amylase?", ["Increase pH and temperature together", "Change the substrate each time", "Compare different enzymes at different pH values", "Vary buffer pH while holding temperature and starting concentrations constant"], 3),
  ], writtenQuestion("Which enzyme converts maltose into glucose?", "Maltase.", /\bmaltase\b/)),
  stage("bio-y11-t1-absorption", "Christmas Revision · Topic 1", "Absorption", [
    "Diffusion is net particle movement down a concentration gradient. Osmosis is net water movement across a partially permeable membrane from a more dilute to a more concentrated solution. Active transport uses energy to move substances against a concentration gradient.  ·  4BI1 2.15 · Book 33–35 · CGP 8–11",
    "A large surface area relative to volume, a short diffusion distance, a steep gradient and a higher temperature generally speed up exchange by diffusion.  ·  4BI1 2.16 · Book 38 · CGP 11",
    "Villi and microvilli give the ileum a large absorptive surface. A thin lining shortens the diffusion path. Blood carries glucose and amino acids away, while lacteals take up products of fat absorption.  ·  4BI1 2.32 · Book 67 · CGP 18",
    "Plasma carries dissolved nutrients, hormones, urea and carbon dioxide, much of it as hydrogencarbonate. Circulating plasma also distributes heat.  ·  4BI1 2.60 · Book 112–113 · CGP 37",
  ], [
    choice("A cell absorbs an ion from a dilute solution into a higher internal concentration using energy. Which process explains this?", ["Osmosis", "Simple diffusion", "Active transport", "Filtration"], 2),
    choice("Which feature of a villus reduces the distance glucose must travel to the blood?", ["A lining one cell thick", "A long loop of muscle", "A thick outer layer", "A large central fat store"], 0),
  ], writtenQuestion("Which liquid component of blood carries urea and dissolved glucose?", "Plasma.", /\bplasma\b/)),
  stage("bio-y11-t1-obtaining-oxygen", "Christmas Revision · Topic 1", "Obtaining Oxygen", [
    "Many alveoli provide a large surface. Alveolar and capillary walls give a short diffusion path. Ventilation and blood flow maintain gradients for oxygen to enter the blood and carbon dioxide to leave.  ·  4BI1 2.48 · Book 94 · CGP 35",
    "Label ribs, intercostal muscles, diaphragm and pleural membranes. Trace inhaled air down the trachea, through bronchi and bronchioles, into alveoli.  ·  4BI1 2.46 · Book 93 · CGP 33",
    "During inhalation the diaphragm contracts and flattens and the external intercostals lift the ribs. Chest volume increases, pressure falls below atmospheric pressure and air flows in. These changes reverse during quiet exhalation.  ·  4BI1 2.47 · Book 93 · CGP 33",
  ], [
    choice("What happens during a normal inhalation?", ["Thorax volume decreases and pressure falls", "The diaphragm relaxes and flattens", "Alveolar pressure rises above atmospheric pressure", "Thorax volume increases and pressure falls"], 3),
    choice("Which pair of features makes alveolar gas exchange efficient?", ["A small area and rapid blood flow", "A large surface area and a thin barrier", "Thick walls and high pressure", "A thick barrier and a large air volume"], 1),
  ], writtenQuestion("Name the sheet of muscle that contracts and flattens during inhalation.", "Diaphragm.", /diaphragm/)),
  stage("bio-y11-t1-blood", "Christmas Revision · Topic 1", "Blood", [
    "Red blood cells carry oxygen. White blood cells defend against disease. Platelets help blood clot. The liquid component is plasma.  ·  4BI1 2.59 · Book 112–115 · CGP 37",
    "Recognise a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes on cell diagrams. A typical photosynthetic plant cell also has a cellulose wall, chloroplasts and a large permanent vacuole.  ·  4BI1 2.2 · Book 12 · CGP 2",
    "A mature mammalian red blood cell has a biconcave shape for rapid exchange, haemoglobin that binds oxygen, and space for more haemoglobin because it lacks a nucleus.  ·  4BI1 2.61 · Book 113 · CGP 37",
  ], [
    choice("Why does the absence of a nucleus help a mature mammalian red blood cell?", ["It leaves more space for haemoglobin", "It allows the cell to divide faster", "It allows antibody production", "It allows the cell to pump blood"], 0),
    choice("Which cell structure is found in both a typical leaf cell and a human cheek cell?", ["Cellulose wall", "Chloroplast", "Ribosome", "Large permanent central vacuole"], 2),
  ], writtenQuestion("Name the oxygen-binding protein in red blood cells.", "Haemoglobin.", /h(ae|e)moglobin/)),
  stage("bio-y11-t1-cardiovascular-system", "Christmas Revision · Topic 1", "Cardiovascular System", [
    "Trace blood from the right atrium through the right ventricle to the lungs, then from the left atrium through the left ventricle to the body. Valves prevent backflow. The left ventricle has the thickest wall because it generates pressure for the whole body.  ·  4BI1 2.65 · Book 119 · CGP 40",
    "Connect the heart and lungs with the pulmonary artery and veins, and the body with the aorta and vena cava. Identify the renal artery and vein, hepatic artery and vein, and hepatic portal vein carrying blood from the gut to the liver.  ·  4BI1 2.69 · Book 123 · CGP 41",
    "Arteries have thick muscular and elastic walls for high pressure. Veins have a wide lumen and often valves. Capillary walls are one cell thick for exchange.  ·  4BI1 2.68 · Book 122 · CGP 39",
    "Exercise increases the demand for oxygen and glucose and the removal of carbon dioxide. Heart rate rises. Adrenaline also increases heart rate as part of the response to stress.  ·  4BI1 2.66 · Book 120–121 · CGP 40",
  ], [
    choice("Which vessel carries absorbed glucose directly from the gut towards the liver?", ["Hepatic artery", "Hepatic portal vein", "Renal vein", "Pulmonary artery"], 1),
    choice("Why is the left ventricular wall thicker than the right?", ["It pumps blood only to the lungs", "It contains a larger valve", "Oxygenated blood is heavier", "It must generate pressure for circulation around the body"], 3),
  ], writtenQuestion("Name the artery that carries blood from the right ventricle towards the lungs.", "Pulmonary artery.", /pulmonary arter/)),
  stage("bio-y11-t1-removing-waste", "Christmas Revision · Topic 1", "Removing waste", [
    "Interpret diffusion in a non-living model such as indicator agar and osmosis in living potato tissue or across partially permeable tubing. For potato tissue, compare percentage change in mass across solution concentrations. Zero change indicates no net movement of water.  ·  4BI1 2.17 · Book 40 · CGP 10",
    "A stimulus is a change an organism can detect. For example, light intensity can change pupil size and a water shortage can change kidney function.  ·  4BI1 2.80 · Book 155 · CGP 45",
    "Lungs excrete carbon dioxide and water vapour. Kidneys excrete urea, excess ions and water in urine. Skin loses water, salts and a little urea in sweat.  ·  4BI1 2.71 · Book 140 · CGP 1",
    "Follow urine from kidney to ureter to bladder to urethra. The ureters carry urine to the bladder, which stores it before release.  ·  4BI1 2.73B · Book 141 · CGP 42–43",
    "Trace filtrate from Bowman’s capsule to the proximal convoluted tubule, loop of Henle, distal convoluted tubule and collecting duct. The glomerulus is the capillary knot inside Bowman’s capsule.  ·  4BI1 2.74B · Book 142 · CGP 42–43",
    "High pressure in the glomerulus drives water and small solutes, including glucose, ions and urea, into Bowman’s capsule. Blood cells and large plasma proteins normally remain in the blood.  ·  4BI1 2.75B · Book 142 · CGP 42–43",
    "In a healthy person with normal blood glucose, all filtered glucose is selectively reabsorbed at the proximal convoluted tubule. It returns to the blood for use by cells.  ·  4BI1 2.77B · Book 142 · CGP 42–43",
    "Kidneys remove nitrogenous waste and regulate the water and ion balance of the blood. Filtration produces the starting fluid and selective reabsorption recovers useful substances.  ·  4BI1 2.72B · Book 142–143 · CGP 42–43",
    "ADH is made in the hypothalamus and released by the posterior pituitary. It acts on the kidneys and affects the volume and concentration of urine.  ·  4BI1 2.95B · Book 144 · CGP 42–43",
    "When the blood becomes too concentrated, more ADH is released. The collecting ducts become more permeable to water, conserving water and producing a smaller volume of more concentrated urine.  ·  4BI1 2.78B · Book 144 · CGP 42–43",
    "Water moves by osmosis from the collecting duct into the surrounding kidney tissue and returns to the blood. The duct’s permeability helps determine how much water is recovered.  ·  4BI1 2.76B · Book 142–144 · CGP 42–43",
    "Normal urine contains water, urea and varying amounts of ions. Appreciable glucose or large proteins would be unexpected.  ·  4BI1 2.79B · Book 141–144 · CGP 42–43",
  ], [
    choice("Which finding is expected in normal glomerular filtrate?", ["Blood cells and large plasma proteins", "Urea but no water", "Glucose and urea, with no blood cells", "Plasma proteins but no ions"], 2),
    choice("A person loses water in sweat. What does increased ADH do?", ["Increases collecting duct permeability, producing less urine", "Decreases collecting duct permeability, producing less urine", "Stops filtration entirely", "Blocks glucose reabsorption"], 0),
  ], writtenQuestion("Where is filtered glucose normally reabsorbed? Name the part of the nephron.", "Proximal convoluted tubule.", /proximal.*tubule|\bpct\b/)),
  stage("bio-y11-t1-life-without-transport-systems", "Christmas Revision · Topic 1", "Life without transport systems", [
    "In a small single-celled organism the exchange surface is large compared with its volume. Substances travel only a short distance between the surface and the interior.  ·  4BI1 2.51 · Book 32–33 · CGP 25",
    "As a body grows, volume increases faster than surface area and internal diffusion paths become longer. Multicellular organisms use transport systems to supply tissues and remove waste rapidly enough.  ·  4BI1 2.52 · Book 100–103 · CGP 25",
  ], [
    choice("A cube doubles in side length. What happens to its surface area to volume ratio?", ["It doubles", "It stays constant", "It quadruples", "It halves"], 3),
    choice("Why is diffusion alone inadequate in a large animal?", ["Diffusion happens only in single cells", "Internal cells can be far from the exchange surface", "Water cannot cross cell membranes", "Its surface area exceeds its volume in every unit system"], 1),
  ], writtenQuestion("For the same gradient, which takes longer for diffusion, a longer path or a shorter one?", "A longer path.", /long(er)?|greater distance/)),
  stage("bio-y11-t2-exercise", "Christmas Revision · Topic 2", "Exercise", [
    "Trace a response from the stimulus to a receptor, then to an effector such as a muscle or gland. The effector carries out the response.  ·  4BI1 2.82 · Book 32–33",
    "Nervous signals travel along neurones and usually produce a rapid, localised response. Hormones travel in the blood and act on cells with the right receptors. Their effects are often slower and longer lasting.  ·  4BI1 2.86 · Book 40",
    "The brain and spinal cord form the central nervous system. Peripheral nerves link it to sense organs and effectors.  ·  4BI1 2.87 · Book 100–103",
    "In a withdrawal reflex, a skin receptor detects heat. Impulses travel along a sensory neurone, through a relay neurone in the spinal cord and along a motor neurone. A muscle contracts to pull the finger away.  ·  4BI1 2.90 · Book 124",
    "Receptors convert a stimulus into electrical impulses. Sensory neurones carry impulses towards the central nervous system, and motor neurones carry them to effectors.  ·  4BI1 2.88 · Book 98",
    "At a chemical synapse, neurotransmitter travels across a gap and binds to receptors on the next cell. This can start a new electrical impulse.  ·  4BI1 2.89 · Book 262",
    "ATP transfers energy for cell processes including active transport and muscle contraction.  ·  4BI1 2.35 · Book 147–148, 142–143",
    "During exercise a faster heartbeat helps deliver oxygen and glucose and remove carbon dioxide. Adrenaline from the adrenal glands can also raise heart rate.  ·  4BI1 2.66 · Book 144",
    "Compare breathing rate at rest, just after exercise and during recovery. Use the same counting interval. Exhaled air turns limewater cloudy more quickly than inhaled air because it contains more carbon dioxide.  ·  4BI1 2.50 · Book 155–156",
    "Match each hormone to its source and effect. Adrenal glands release adrenaline to prepare for activity. Pancreatic insulin lowers blood glucose. Testosterone from the testes supports male secondary sexual characteristics. Oestrogen from the ovaries helps rebuild the uterine lining and progesterone from the corpus luteum helps maintain it.  ·  4BI1 2.94 · Book 12",
  ], [
    choice("Which route describes a withdrawal reflex?", ["Receptor, sensory neurone, relay neurone, motor neurone, muscle", "Receptor, motor neurone, relay neurone, sensory neurone, muscle", "Muscle, receptor, brain, sensory neurone", "Receptor, blood, motor neurone, muscle"], 0),
    choice("Which observation best shows carbon dioxide is more concentrated in exhaled air?", ["Exhaled air feels warmer", "Chest volume rises during inhalation", "Equal volumes of exhaled air turn limewater cloudy sooner than inhaled air", "An exercising person has a faster pulse"], 2),
  ], writtenQuestion("Name the chemical messenger released into a synaptic gap.", "A neurotransmitter.", /neurotransmitter/)),
  stage("bio-y11-t2-thermoregulation", "Christmas Revision · Topic 2", "Thermoregulation", [
    "Homeostasis keeps internal conditions within narrow limits despite change. Blood water concentration and core body temperature are examples.  ·  4BI1 2.81 · Book 246–249",
    "When hot, sweat evaporation removes heat and skin arterioles dilate to increase heat loss. In the cold, skin arterioles constrict, reducing blood flow near the surface.  ·  4BI1 2.93 · Book 27–28",
    "Body temperature affects the rate of enzyme-controlled reactions. At high temperatures an enzyme’s active site can lose the shape required for substrate binding.  ·  4BI1 2.11 · Book 27–28",
    "Apply the response pathway to overheating. Temperature receptors detect the change, the temperature control centre coordinates a response, and sweat glands and skin blood vessels act as effectors.  ·  4BI1 2.82 · Book 156–157",
  ], [
    choice("Which response increases heat loss on a warm day?", ["Constriction of skin arterioles", "Dilation of arterioles supplying skin capillaries", "Shivering", "Reduced sweat production"], 1),
    choice("Why does evaporating sweat cool the body?", ["Liquid sweat insulates skin", "Sweating raises metabolic rate", "Evaporation reduces blood flow", "Evaporation takes energy from the skin"], 3),
  ], writtenQuestion("What term describes narrowing of skin arterioles in the cold?", "Vasoconstriction.", /vasoconstrict/)),
  stage("bio-y11-t2-lifestyle-diseases", "Christmas Revision · Topic 2", "Lifestyle Diseases", [
    "Smoking, inactivity and a diet high in saturated fat can increase coronary heart disease risk. A narrowed coronary artery supplies less oxygen to heart muscle.  ·  4BI1 2.67 · Book 307",
    "Tobacco smoke damages cilia and alveoli, increasing the risk of bronchitis and emphysema. Carcinogens increase cancer risk. Smoking also increases the risk of coronary heart disease.  ·  4BI1 2.49 · Book 307",
    "Sulfur dioxide irritates airways and contributes to acid rain that harms ecosystems. Carbon monoxide binds to haemoglobin and reduces the blood’s capacity to carry oxygen.  ·  4BI1 4.12 · Book 308–309",
    "Use blood glucose as another example of homeostasis. Internal conditions fluctuate within limits and corrective responses bring them back towards their normal range.  ·  4BI1 2.81 · Book 9",
    "Recall the sources and effects of adrenaline, insulin, testosterone, progesterone and oestrogen. For example, after a carbohydrate-rich meal the pancreas releases insulin, promoting glucose uptake and glycogen storage.  ·  4BI1 2.94 · Book 9",
    "Compare a nerve impulse to a muscle with insulin reaching a target cell. One travels along a neurone. The other is a chemical messenger carried in blood.  ·  4BI1 2.86 · Book 224–225",
    "In a human body cell the nucleus contains chromosomes. Each chromosome is made of DNA and carries many genes.  ·  4BI1 3.15 · Book 114",
    "A genome is the full set of an organism’s DNA. A gene is a section of DNA whose base sequence can specify the amino acid sequence of a protein.  ·  4BI1 3.14 · Book 115–116",
    "DNA has two strands arranged in a double helix. Bases pair across the strands: A with T, and C with G.  ·  4BI1 3.16B · Book 116–117",
    "Restriction enzymes recognise particular DNA sites and cut DNA. DNA ligase joins DNA fragments by sealing the sugar-phosphate backbone.  ·  4BI1 5.12 · Book 15",
    "In genetics, a vector carries genetic material into a cell. Plasmids and some viruses are examples studied at GCSE.  ·  4BI1 5.13 · Book 140",
    "A transgenic organism carries genetic material originating from another species.  ·  4BI1 5.16 · Book 141",
    "Insulin is an example of a human protein made for medicine by genetically modified bacteria. In industrial production a fermenter supports growth of the cells, and the insulin product is recovered and purified.  ·  4BI1 5.14 · Book 142–143",
  ], [
    choice("A faulty heater produces carbon monoxide. Which change most directly reduces oxygen delivery?", ["It blocks bile secretion", "It destroys dietary iron", "Carbon monoxide binds to haemoglobin", "It prevents filtration in the kidney"], 2),
    choice("Which statement correctly distinguishes a genome from a gene?", ["A genome includes all the DNA, while a gene is one section of it", "A gene contains all the chromosomes", "A genome contains only one protein code", "Every gene is a complete chromosome"], 0),
  ], writtenQuestion("Name the pancreatic hormone that lowers blood glucose after a meal.", "Insulin.", /\binsulin\b/)),
  stage("bio-y11-t2-infectious-diseases", "Christmas Revision · Topic 2", "Infectious Diseases", [
    "Bacteria are single-celled prokaryotes. Their chromosomal DNA lies in the cytoplasm. A typical bacterial cell has a membrane, cell wall and ribosomes, and may contain plasmids.  ·  4BI1 1.3 · Book 142",
    "A pathogen causes disease and may be a bacterium, fungus, protoctist or virus. A virus has DNA or RNA in a protein coat and depends on living host cells to reproduce. Recall tobacco mosaic virus in plants, influenza in humans and HIV as the cause of AIDS.  ·  4BI1 1.4 · Book 142",
    "Antibiotic resistance is an inherited feature of some bacteria. Antibiotic treatment can favour resistant variants, making later infections harder to treat.  ·  4BI1 3.39 · Book 142",
  ], [
    choice("Which observation fits a bacterium?", ["Genetic material inside a protein coat with no cellular structure", "A nucleus and many chloroplasts", "A chitin wall surrounding several nuclei", "Ribosomes and circular chromosomal DNA without a nucleus"], 3),
    choice("Which statement explains why an antibiotic may become less effective against an infection?", ["The patient’s body becomes resistant to every drug", "Resistant bacteria can survive treatment and pass on resistance", "Antibiotics make viruses turn into bacteria", "All bacteria lose their DNA"], 1),
  ], writtenQuestion("What general term describes an agent that causes disease?", "Pathogen.", /pathogen/)),
  stage("bio-y11-t2-immunity", "Christmas Revision · Topic 2", "Immunity", [
    "Platelets help a clot form at a damaged blood vessel. A fibrin mesh traps blood cells, limiting blood loss and helping to keep microbes out.  ·  4BI1 2.64B · Book 144",
    "Phagocytes engulf and digest pathogens. Lymphocytes can produce antibodies that bind to specific antigens.  ·  4BI1 2.62 · Book 144",
    "Vaccination exposes the immune system to antigens and leads to memory cells. On later exposure to the same antigen, specific antibodies are produced sooner and in greater quantity.  ·  4BI1 2.63B · Book 142–144",
    "Stem cells can differentiate and may replace damaged tissue. Consider potential benefits alongside risks such as rejection or uncontrolled division, and ethical issues around the source of cells.  ·  4BI1 2.6B · Book 141–144",
  ], [
    choice("Which event best explains a faster response after vaccination?", ["Memory cells recognise the antigen on later exposure", "Platelets start making antibodies", "Red blood cells engulf pathogens", "A clot stores all the antigens"], 0),
    choice("Which comparison of medical stem cell treatments is appropriate?", ["All stem cells can replace any organ without risk", "Stem cells prevent all immune reactions", "Replacing damaged cells is a possible benefit and uncontrolled cell division is a potential risk", "Differentiation stops tissue repair"], 2),
  ], writtenQuestion("Which blood components help initiate a clot at a damaged vessel?", "Platelets.", /platelets?|thrombocytes?/)),
];
