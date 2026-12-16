import type { AnatomySystem } from '../types/anatomy';

export const ANATOMY_SYSTEMS: AnatomySystem[] = [
  {
    id: 'skeletal',
    name: 'Skeletal System',
    shortName: 'Skeletal',
    color: '#e2e8f0',
    accentColor: '#94a3b8',
    animationType: 'static',
    summary: {
      middle:
        'Your skeleton is made of 206 bones that give your body shape, protect soft organs like your brain and heart, and work with muscles so you can move.',
      high:
        'The human skeletal system comprises 206 bones divided into the axial and appendicular skeletons, providing structural leverage, mineral homeostasis (Ca²⁺/PO₄³⁻), hematopoiesis in red bone marrow, and vital organ protection.',
    },
    keyFacts: {
      middle: [
        'Adults have 206 bones, while babies are born with around 270 softer bones that fuse together.',
        'The femur (thigh bone) is the longest and strongest bone in the human body.',
        'Bone marrow inside large bones makes new red and white blood cells every day.',
      ],
      high: [
        'Osteoblasts synthesize bone matrix while osteoclasts resorb bone during continuous remodeling.',
        'Compact (cortical) bone forms the dense diaphysis; spongy (trabecular) bone houses red marrow in epiphyses.',
        'Synovial joints use articular cartilage and synovial fluid to minimize friction during articulation.',
      ],
    },
    hotspots: [
      {
        id: 'sk-skull',
        name: 'Cranium (Skull)',
        position: [0, 0.72, 0.12],
        fullBodyPosition: [0, 0.94, 0.11],
        function: {
          middle: 'A hard bony helmet made of fused plates that shields your brain, eyes, and inner ears.',
          high: 'Composed of 8 cranial and 14 facial bones joined by fibrous sutures; houses the encephalon and special sensory organs.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Encases and protects the brain and cranial nerves from mechanical trauma.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Mandible and temporal bones anchor mastication and facial expression muscles.' },
        ],
      },
      {
        id: 'sk-spine',
        name: 'Vertebral Column',
        position: [0, 0.25, -0.14],
        fullBodyPosition: [0, 0.42, -0.1],
        function: {
          middle: 'A flexible stack of 33 ring-shaped bones (vertebrae) that lets you bend and protects your spinal cord.',
          high: 'Segmented column (7 cervical, 12 thoracic, 5 lumbar, sacrum, coccyx) with fibrocartilaginous intervertebral discs absorbing axial shock.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Vertebral foramen forms the spinal canal enclosing the spinal cord and nerve roots.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Provides attachment sites for erector spinae and deep postural muscles.' },
        ],
      },
      {
        id: 'sk-ribcage',
        name: 'Thoracic Rib Cage',
        position: [0, 0.34, 0.22],
        fullBodyPosition: [0, 0.44, 0.14],
        function: {
          middle: '12 pairs of curved ribs and the breastbone form a protective cage around your heart and lungs.',
          high: 'Sternum and 12 pairs of costal arches (true, false, and floating ribs) that expand via intercostal muscles during ventilation.',
        },
        interactsWith: [
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Rib elevation increases thoracic volume, lowering intrathoracic pressure for inhalation.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Shields the heart and great vessels; sternum is a primary site of adult hematopoiesis.' },
        ],
      },
      {
        id: 'sk-pelvis',
        name: 'Pelvic Girdle',
        position: [0, -0.14, 0.14],
        fullBodyPosition: [0, -0.04, 0.11],
        function: {
          middle: 'A bowl-shaped ring of hip bones that supports your upper body weight and connects your legs.',
          high: 'Formed by fused ilium, ischium, and pubis bones; transfers axial load to the femora and protects pelvic viscera.',
        },
        interactsWith: [
          { systemId: 'reproductive', systemName: 'Reproductive System', note: 'Supports and shields internal reproductive organs and forms the birth canal.' },
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Protects the urinary bladder and distal ureters.' },
        ],
      },
      {
        id: 'sk-femur',
        name: 'Femur (Thigh Bone)',
        position: [-0.22, -0.52, 0.08],
        fullBodyPosition: [-0.14, -0.46, 0.08],
        function: {
          middle: 'The longest, heaviest bone in your body—it supports your weight when standing, walking, and jumping.',
          high: 'Proximal ball-and-socket articulation at the acetabulum; its hollow medullary cavity stores yellow marrow and distributes compressive load.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Quadriceps and hamstrings pull on the femur and patella as a third-class lever.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Red marrow in the proximal epiphysis produces erythrocytes and leukocytes.' },
        ],
      },
      {
        id: 'sk-humerus',
        name: 'Humerus (Upper Arm)',
        position: [0.42, 0.25, 0.04],
        fullBodyPosition: [0.36, 0.36, 0.04],
        function: {
          middle: 'The long bone of your upper arm that connects your shoulder to your elbow so you can reach and lift.',
          high: 'Articulates proximally with the glenoid cavity of the scapula and distally with the radius and ulna at the elbow hinge joint.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Deltoid, biceps brachii, and triceps brachii attach to humeral tubercles and shaft.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Radial and ulnar nerves course closely along the humeral shaft and epicondyles.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'sk-q1',
        targetHotspotId: 'sk-ribcage',
        prompt: {
          middle: 'Tap the bony cage that protects your heart and lungs.',
          high: 'Identify the thoracic structure that expands during inhalation to shield the heart and lungs.',
        },
        hint: 'Look at the chest region.',
      },
      {
        id: 'sk-q2',
        targetHotspotId: 'sk-femur',
        prompt: {
          middle: 'Tap the longest and strongest bone in the human body.',
          high: 'Locate the long bone of the lower limb that articulates with the acetabulum.',
        },
        hint: 'It is located in the upper leg (thigh).',
      },
      {
        id: 'sk-q3',
        targetHotspotId: 'sk-skull',
        prompt: {
          middle: 'Tap the bone structure that protects your brain.',
          high: 'Select the fused cranial vault housing the encephalon.',
        },
        hint: 'Check the top of the skeleton.',
      },
      {
        id: 'sk-q4',
        targetHotspotId: 'sk-spine',
        prompt: {
          middle: 'Tap the stacked bones running down the center of the back.',
          high: 'Identify the axial column that encloses the spinal cord.',
        },
        hint: 'Rotate slightly or look along the central axis.',
      },
    ],
  },
  {
    id: 'muscular',
    name: 'Muscular System',
    shortName: 'Muscular',
    color: '#ef4444',
    accentColor: '#f87171',
    animationType: 'static',
    summary: {
      middle:
        'Over 600 muscles pull on your bones to make you walk, smile, breathe, and pump blood. Muscles only pull—they work in pairs to bend and straighten joints.',
      high:
        'Comprises skeletal (striated, voluntary), cardiac (striated, involuntary), and smooth (non-striated, involuntary) muscle tissues driven by actin-myosin cross-bridge cycling and ATP hydrolysis.',
    },
    keyFacts: {
      middle: [
        'Skeletal muscles attach to bones via tough cords called tendons.',
        'Muscles work in opposing pairs: when your biceps contracts, your triceps relaxes.',
        'Shivering is rapid muscle contraction that generates heat to warm you up.',
      ],
      high: [
        'Sarcomeres shorten as Ca²⁺ binds troponin, exposing myosin-binding sites on actin filaments.',
        'Slow-twitch (Type I) fibers favor aerobic endurance; fast-twitch (Type II) fibers generate rapid anaerobic force.',
        'Neuromuscular junctions release acetylcholine (ACh) to trigger sarcolemmal depolarization.',
      ],
    },
    hotspots: [
      {
        id: 'mu-pectorals',
        name: 'Pectoralis Major',
        position: [0.18, 0.36, 0.24],
        fullBodyPosition: [0.14, 0.48, 0.14],
        function: {
          middle: 'Fan-shaped chest muscles that pull your arms across your body and help you push.',
          high: 'Thick fan-shaped anterior thoracic muscle mediating adduction, flexion, and medial rotation of the humerus.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Originates on sternum and clavicle, inserting on the intertubercular sulcus of the humerus.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Acts as an accessory muscle during forced inspiration when arms are fixed.' },
        ],
      },
      {
        id: 'mu-biceps',
        name: 'Biceps Brachii',
        position: [0.42, 0.24, 0.14],
        fullBodyPosition: [0.36, 0.35, 0.09],
        function: {
          middle: 'The muscle on the front of your upper arm that bends your elbow when you lift something.',
          high: 'Two-headed anterior brachial muscle that flexes the elbow and supinates the forearm.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Pulls on the radial tuberosity as an antagonist to the triceps brachii.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Innervated by the musculocutaneous nerve (C5–C6).' },
        ],
      },
      {
        id: 'mu-abs',
        name: 'Rectus Abdominis',
        position: [0, 0.08, 0.24],
        fullBodyPosition: [0, 0.16, 0.14],
        function: {
          middle: 'Stomach muscles that bend your torso forward, keep your posture upright, and protect your belly.',
          high: 'Paired strap muscle segmented by tendinous intersections; flexes the lumbar spine and compresses abdominal viscera.',
        },
        interactsWith: [
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Protects abdominal organs and assists in increasing intra-abdominal pressure.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Contracts forcefully during coughing, sneezing, and forced exhalation.' },
        ],
      },
      {
        id: 'mu-quadriceps',
        name: 'Quadriceps Femoris',
        position: [-0.22, -0.45, 0.16],
        fullBodyPosition: [-0.15, -0.42, 0.12],
        function: {
          middle: 'Four powerful muscles on the front of your thigh that straighten your knee when you kick or stand up.',
          high: 'Four-headed anterior thigh extensor group (rectus femoris and vastus muscles) converging on the patellar tendon.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Extends the tibiofemoral joint via the patella sesamoid bone.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'High metabolic demand during locomotion increases local vasodilation and cardiac output.' },
        ],
      },
      {
        id: 'mu-deltoid',
        name: 'Deltoid',
        position: [-0.42, 0.44, 0.08],
        fullBodyPosition: [-0.34, 0.54, 0.06],
        function: {
          middle: 'Triangular shoulder cap muscle that lifts your arm out to the side, front, or back.',
          high: 'Multipennate shoulder muscle with anterior, lateral, and posterior fibers abducting, flexing, and extending the glenohumeral joint.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Originates on the clavicle and scapular spine, inserting on the deltoid tuberosity.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Innervated by the axillary nerve.' },
        ],
      },
      {
        id: 'mu-gastrocnemius',
        name: 'Gastrocnemius (Calf)',
        position: [0.22, -0.78, -0.14],
        fullBodyPosition: [0.14, -0.78, -0.09],
        function: {
          middle: 'Calf muscle on the back of your lower leg that points your toes and pushes you forward when running.',
          high: 'Superficial posterior crural muscle inserting via the calcaneal (Achilles) tendon to plantarflex the ankle.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Acts as a "peripheral venous pump," squeezing deep leg veins to return blood to the heart.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Pulls on the calcaneus bone as a second-class lever.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'mu-q1',
        targetHotspotId: 'mu-biceps',
        prompt: {
          middle: 'Tap the arm muscle that contracts to bend your elbow.',
          high: 'Identify the anterior brachial flexor and forearm supinator.',
        },
        hint: 'Look at the front of the upper arm.',
      },
      {
        id: 'mu-q2',
        targetHotspotId: 'mu-quadriceps',
        prompt: {
          middle: 'Tap the large front thigh muscle used for kicking and standing.',
          high: 'Locate the four-headed knee extensor group inserting on the patellar tendon.',
        },
        hint: 'Check the front of the thigh.',
      },
      {
        id: 'mu-q3',
        targetHotspotId: 'mu-abs',
        prompt: {
          middle: 'Tap the core muscles that help you do sit-ups and protect your abdomen.',
          high: 'Select the segmented anterior abdominal wall muscle that flexes the lumbar spine.',
        },
        hint: 'Look at the center of the torso.',
      },
      {
        id: 'mu-q4',
        targetHotspotId: 'mu-deltoid',
        prompt: {
          middle: 'Tap the rounded muscle on top of the shoulder.',
          high: 'Identify the primary abductor of the glenohumeral joint.',
        },
        hint: 'Check the outer shoulder.',
      },
    ],
  },
  {
    id: 'circulatory',
    name: 'Circulatory System',
    shortName: 'Circulatory',
    color: '#dc2626',
    accentColor: '#3b82f6',
    animationType: 'heartbeat',
    summary: {
      middle:
        'Your heart is a fist-sized muscular pump that sends blood through miles of arteries and veins, delivering oxygen and food to every cell in your body.',
      high:
        'A closed double-loop vascular network (pulmonary and systemic circuits) driven by the four-chambered heart, maintaining arterial pressure, gas transport, and thermoregulation.',
    },
    keyFacts: {
      middle: [
        'Your heart beats about 100,000 times every day, pumping ~7,500 liters of blood.',
        'Red arteries carry oxygen-rich blood away from the heart; blue-mapped veins return blood to the heart.',
        'Tiny capillaries are only one cell thick so oxygen and nutrients can pass into tissues.',
      ],
      high: [
        'The sinoatrial (SA) node initiates electrical depolarization, delayed at the AV node before Purkinje fiber conduction.',
        'Systolic/diastolic pressure reflects left ventricular ejection and aortic elastic recoil (~120/80 mmHg).',
        'Hemoglobin binds up to four O₂ molecules cooperatively across the alveolar-capillary membrane.',
      ],
    },
    hotspots: [
      {
        id: 'ci-left-ventricle',
        name: 'Left Ventricle',
        position: [0.14, -0.1, 0.24],
        fullBodyPosition: [0.05, 0.44, 0.14],
        function: {
          middle: 'The strongest chamber of the heart—it squeezes oxygen-rich blood out to your entire body.',
          high: 'Thick-walled myocardium generating ~120 mmHg systolic pressure to eject oxygenated blood through the aortic valve into systemic circulation.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Increases stroke volume during exercise to supply working skeletal muscle fibers.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Receives freshly oxygenated blood from the pulmonary veins via the left atrium.' },
        ],
      },
      {
        id: 'ci-right-atrium',
        name: 'Right Atrium & Ventricle',
        position: [-0.16, 0.05, 0.22],
        fullBodyPosition: [-0.04, 0.47, 0.13],
        function: {
          middle: 'Receives used blood returning from the body and pumps it to the lungs to pick up fresh oxygen.',
          high: 'Collects deoxygenated systemic venous return via the venae cavae and pumps it through the pulmonary trunk to the lungs.',
        },
        interactsWith: [
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Drives low-pressure pulmonary circulation for CO₂ unloading and O₂ uptake.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Autonomic sympathetic/vagal fibers modulate SA node firing rate inside the right atrium.' },
        ],
      },
      {
        id: 'ci-aorta',
        name: 'Aortic Arch',
        position: [0.02, 0.36, 0.14],
        fullBodyPosition: [0, 0.54, 0.1],
        function: {
          middle: 'The largest artery in the body—a curved highway carrying oxygen-rich blood from the heart.',
          high: 'Elastic artery whose tunica media stretches during systole and recoils during diastole, branching to carotid, subclavian, and descending arteries.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Aortic arch baroreceptors detect blood pressure changes and signal the brainstem.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Distributes circulating hormones rapidly to distant target organs.' },
        ],
      },
      {
        id: 'ci-vena-cava',
        name: 'Superior Vena Cava',
        position: [-0.18, 0.32, 0.08],
        fullBodyPosition: [-0.07, 0.53, 0.08],
        function: {
          middle: 'A large vein that brings blood back to the heart from your head, neck, and arms.',
          high: 'Large-diameter low-pressure venous trunk draining deoxygenated blood from the upper body directly into the right atrium.',
        },
        interactsWith: [
          { systemId: 'lymphatic', systemName: 'Lymphatic System', note: 'Subclavian veins near the vena cava receive filtered lymph from the thoracic duct.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Drains cerebral venous blood from the internal jugular veins.' },
        ],
      },
      {
        id: 'ci-coronary',
        name: 'Coronary Arteries',
        position: [0.04, 0.02, 0.28],
        fullBodyPosition: [0.01, 0.45, 0.16],
        function: {
          middle: 'Tiny blood vessels wrapped around the heart itself to feed the hardworking heart muscle.',
          high: 'Branch directly off the ascending aorta to perfuse the myocardium during ventricular diastole.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Cardiac muscle relies continuously on aerobic respiration supplied by coronary flow.' },
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Delivers absorbed glucose and fatty acids to fuel myocardial ATP production.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'ci-q1',
        targetHotspotId: 'ci-aorta',
        prompt: {
          middle: 'Tap the largest artery curving out of the top of the heart.',
          high: 'Identify the elastic arterial arch that distributes oxygenated blood to the systemic circuit.',
        },
        hint: 'Look at the large red arch at the top of the heart.',
      },
      {
        id: 'ci-q2',
        targetHotspotId: 'ci-left-ventricle',
        prompt: {
          middle: 'Tap the heart chamber that pumps oxygen-rich blood to the whole body.',
          high: 'Select the thick-walled myocardial chamber generating systemic systolic pressure.',
        },
        hint: 'It is on the lower-right side of the screen (the body’s left).',
      },
      {
        id: 'ci-q3',
        targetHotspotId: 'ci-vena-cava',
        prompt: {
          middle: 'Tap the large blue vein returning blood from the upper body.',
          high: 'Locate the major venous trunk emptying into the right atrium.',
        },
        hint: 'Look for the blue vessel entering the upper right side of the heart.',
      },
      {
        id: 'ci-q4',
        targetHotspotId: 'ci-coronary',
        prompt: {
          middle: 'Tap the small vessels on the heart surface that feed the heart muscle.',
          high: 'Identify the vessels supplying oxygen and nutrients to the myocardium.',
        },
        hint: 'Look right on the front surface of the heart.',
      },
    ],
  },
  {
    id: 'respiratory',
    name: 'Respiratory System',
    shortName: 'Respiratory',
    color: '#f472b6',
    accentColor: '#38bdf8',
    animationType: 'breathing',
    summary: {
      middle:
        'Every breath pulls oxygen into your lungs and pushes carbon dioxide waste out. Your diaphragm muscle moves down to fill your lungs like bellows.',
      high:
        'Facilitates external and internal respiration via pressure gradients (Boyle’s law) across the conducting zone and ~300 million pulmonary alveoli.',
    },
    keyFacts: {
      middle: [
        'Your right lung has 3 lobes, while your left lung has 2 lobes to leave room for your heart.',
        'Tiny air sacs called alveoli look like bunches of grapes and pass oxygen into your blood.',
        'You breathe around 20,000 times every single day without even thinking about it.',
      ],
      high: [
        'Type II pneumocytes secrete pulmonary surfactant to reduce alveolar surface tension and prevent atelectasis.',
        'Gas exchange occurs by simple diffusion down partial pressure gradients (PO₂ and PCO₂).',
        'Medullary chemoreceptors primarily monitor cerebrospinal fluid pH driven by arterial CO₂.',
      ],
    },
    hotspots: [
      {
        id: 're-trachea',
        name: 'Trachea (Windpipe)',
        position: [0, 0.56, 0.08],
        fullBodyPosition: [0, 0.68, 0.09],
        function: {
          middle: 'A ringed tube that carries air from your throat down toward your lungs.',
          high: 'Fibromuscular tube reinforced by C-shaped hyaline cartilage rings and lined with pseudostratified ciliated epithelium.',
        },
        interactsWith: [
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Lies immediately anterior to the esophagus; epiglottis prevents food aspiration.' },
          { systemId: 'lymphatic', systemName: 'Lymphatic System', note: 'Mucociliary escalator traps inhaled pathogens for immune clearance.' },
        ],
      },
      {
        id: 're-bronchi',
        name: 'Primary Bronchi',
        position: [0, 0.28, 0.1],
        fullBodyPosition: [0, 0.53, 0.1],
        function: {
          middle: 'The two main branches splitting from the windpipe into your left and right lungs.',
          high: 'Bifurcate at the carina into right and left mainstem bronchi, progressively branching into bronchioles.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Sympathetic β₂ stimulation bronchodilates smooth muscle; parasympathetic activity constricts it.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Bronchial smooth muscle regulates airway resistance.' },
        ],
      },
      {
        id: 're-right-lung',
        name: 'Right Lung (3 Lobes)',
        position: [-0.28, 0.1, 0.16],
        fullBodyPosition: [-0.14, 0.46, 0.12],
        function: {
          middle: 'The larger lung with three sections that fills with air when your chest expands.',
          high: 'Superior, middle, and inferior lobes separated by horizontal and oblique fissures, housing dense alveolar capillary beds.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Pulmonary capillaries oxygenate hemoglobin and release CO₂.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Protected by the right costal arches and sternum.' },
        ],
      },
      {
        id: 're-left-lung',
        name: 'Left Lung (2 Lobes)',
        position: [0.28, 0.1, 0.16],
        fullBodyPosition: [0.14, 0.46, 0.12],
        function: {
          middle: 'Slightly smaller lung with a special notch so your heart fits snugly beside it.',
          high: 'Superior and inferior lobes featuring the cardiac notch to accommodate the left ventricular apex.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Shares the mediastinum with the heart; pulmonary veins return oxygenated blood.' },
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Eliminates volatile acid (CO₂) to help kidneys maintain systemic acid-base balance.' },
        ],
      },
      {
        id: 're-diaphragm',
        name: 'Diaphragm',
        position: [0, -0.26, 0.16],
        fullBodyPosition: [0, 0.3, 0.12],
        function: {
          middle: 'A dome-shaped muscle under your lungs that flattens down when you inhale to pull air in.',
          high: 'Primary inspiratory skeletal muscle; contraction flattens its dome, increasing vertical thoracic volume and creating negative pleural pressure.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Skeletal muscle innervated by the phrenic nerve (C3–C5).' },
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Separates thoracic and abdominal cavities; esophageal hiatus allows food passage.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 're-q1',
        targetHotspotId: 're-diaphragm',
        prompt: {
          middle: 'Tap the dome-shaped muscle beneath the lungs that pulls air in.',
          high: 'Identify the primary inspiratory skeletal muscle innervated by the phrenic nerve.',
        },
        hint: 'Look at the curved sheet below both lungs.',
      },
      {
        id: 're-q2',
        targetHotspotId: 're-trachea',
        prompt: {
          middle: 'Tap the windpipe that carries air down from your throat.',
          high: 'Select the cartilage-ringed conducting airway superior to the carina.',
        },
        hint: 'Check the central tube at the top.',
      },
      {
        id: 're-q3',
        targetHotspotId: 're-left-lung',
        prompt: {
          middle: 'Tap the 2-lobed lung that leaves space for the heart.',
          high: 'Locate the lung containing the cardiac notch.',
        },
        hint: 'Remember anatomical left is on the right side of the viewer.',
      },
      {
        id: 're-q4',
        targetHotspotId: 're-bronchi',
        prompt: {
          middle: 'Tap where the windpipe splits into two branches.',
          high: 'Identify the primary bronchi bifurcating at the carina.',
        },
        hint: 'Look right below the windpipe where it forks.',
      },
    ],
  },
  {
    id: 'digestive',
    name: 'Digestive System',
    shortName: 'Digestive',
    color: '#f59e0b',
    accentColor: '#fbbf24',
    animationType: 'peristalsis',
    summary: {
      middle:
        'Breaks down the food you eat into tiny nutrients your body can absorb for energy, growth, and repair, then removes solid waste.',
      high:
        'A continuous ~9-meter gastrointestinal tract and accessory glands executing mechanical breakdown, enzymatic hydrolysis, nutrient absorption, and fecal elimination.',
    },
    keyFacts: {
      middle: [
        'Wave-like muscle squeezes called peristalsis push food down your esophagus even if you are upside down.',
        'Most nutrient absorption happens in the small intestine, which is lined with tiny finger-like villi.',
        'Your stomach uses strong hydrochloric acid to kill germs and start breaking down proteins.',
      ],
      high: [
        'Gastric parietal cells secrete HCl (pH ~1.5–2.0) and intrinsic factor; chief cells release pepsinogen.',
        'Pancreatic amylase, trypsin, and lipase digest carbohydrates, proteins, and lipids in the duodenum.',
        'Microvilli (brush border) increase small intestinal absorptive surface area to ~250 m².',
      ],
    },
    hotspots: [
      {
        id: 'di-esophagus',
        name: 'Esophagus',
        position: [0, 0.56, 0.04],
        fullBodyPosition: [0, 0.56, 0.06],
        function: {
          middle: 'A muscular food tube connecting your mouth to your stomach using wave-like squeezes.',
          high: '25 cm fibromuscular conduit propelling boluses via coordinated peristalsis through the lower esophageal sphincter.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Transitions from voluntary skeletal muscle (upper third) to involuntary smooth muscle.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Runs posterior to the trachea and passes through the diaphragm.' },
        ],
      },
      {
        id: 'di-liver',
        name: 'Liver',
        position: [-0.24, 0.22, 0.16],
        fullBodyPosition: [-0.11, 0.23, 0.12],
        function: {
          middle: 'Your largest internal organ—it makes bile to break down fats, stores energy, and cleans toxins from blood.',
          high: 'Performs over 500 metabolic roles: bile synthesis, glycogenolysis, gluconeogenesis, urea synthesis, and xenobiotic detoxification.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Receives nutrient-rich venous blood from the gut via the hepatic portal vein.' },
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Converts toxic ammonia into urea for renal excretion.' },
        ],
      },
      {
        id: 'di-stomach',
        name: 'Stomach',
        position: [0.22, 0.16, 0.16],
        fullBodyPosition: [0.1, 0.2, 0.12],
        function: {
          middle: 'A J-shaped muscular bag that churns food with acid and enzymes into a soupy mix.',
          high: 'Three-layered muscularis externa churns chyme while gastric glands secrete HCl, pepsinogen, and mucus.',
        },
        interactsWith: [
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'G-cells release gastrin and ghrelin to regulate acid secretion and hunger signaling.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Vagus nerve and enteric nervous system coordinate gastric motility.' },
        ],
      },
      {
        id: 'di-small-intestine',
        name: 'Small Intestine',
        position: [0, -0.14, 0.18],
        fullBodyPosition: [0, 0.04, 0.13],
        function: {
          middle: 'A long coiled tube (~6 meters) where digested vitamins, sugars, and proteins enter your bloodstream.',
          high: 'Duodenum, jejunum, and ileum complete enzymatic digestion and absorb monosaccharides, amino acids, and chylomicrons via villi and lacteals.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Capillary beds in villi absorb amino acids and glucose into portal blood.' },
          { systemId: 'lymphatic', systemName: 'Lymphatic System', note: 'Central lacteals absorb dietary lipids and house Peyer’s patches for gut immunity.' },
        ],
      },
      {
        id: 'di-large-intestine',
        name: 'Large Intestine (Colon)',
        position: [-0.26, -0.18, 0.14],
        fullBodyPosition: [-0.14, 0.02, 0.11],
        function: {
          middle: 'Absorbs remaining water and minerals from leftover food and houses helpful gut bacteria.',
          high: 'Reabsorbs water and electrolytes, hosts commensal microbiota synthesizing vitamin K and B12, and compacts feces.',
        },
        interactsWith: [
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Balances body hydration by reclaiming water before waste elimination.' },
          { systemId: 'lymphatic', systemName: 'Lymphatic System', note: 'Gut-associated lymphoid tissue (GALT) monitors commensal bacteria.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'di-q1',
        targetHotspotId: 'di-stomach',
        prompt: {
          middle: 'Tap the J-shaped organ that churns food with stomach acid.',
          high: 'Identify the acidic muscular sac where pepsinogen is activated to pepsin.',
        },
        hint: 'Look on the right side of the viewer (upper-left abdomen).',
      },
      {
        id: 'di-q2',
        targetHotspotId: 'di-liver',
        prompt: {
          middle: 'Tap the large reddish-brown organ that makes bile and cleans blood.',
          high: 'Locate the gland receiving nutrient-rich blood via the hepatic portal vein.',
        },
        hint: 'It sits in the upper-right abdomen (left side of screen).',
      },
      {
        id: 'di-q3',
        targetHotspotId: 'di-small-intestine',
        prompt: {
          middle: 'Tap the coiled center tube where most nutrients are absorbed.',
          high: 'Select the organ lined with villi and microvilli for nutrient absorption.',
        },
        hint: 'Look in the middle of the lower abdomen.',
      },
      {
        id: 'di-q4',
        targetHotspotId: 'di-large-intestine',
        prompt: {
          middle: 'Tap the wider outer frame tube that absorbs water from waste.',
          high: 'Identify the colon responsible for water reabsorption and vitamin K synthesis.',
        },
        hint: 'It frames the outside of the small intestine.',
      },
    ],
  },
  {
    id: 'nervous',
    name: 'Nervous System',
    shortName: 'Nervous',
    color: '#eab308',
    accentColor: '#fde047',
    animationType: 'neural',
    summary: {
      middle:
        'Your body’s high-speed control network! Your brain, spinal cord, nerves, eyes, and ears work together to sense the world, think, remember, and move.',
      high:
        'Divided into the Central Nervous System (brain, spinal cord) and Peripheral Nervous System (cranial/spinal nerves), transmitting electrochemical action potentials and integrating special senses (vision & hearing).',
    },
    keyFacts: {
      middle: [
        'Billions of neurons send electrical signals at speeds over 100 meters per second.',
        'Your eyes turn light into electrical signals, and your ears turn sound waves into signals for the brain.',
        'Reflexes (like pulling your hand from something hot) happen in the spinal cord before your brain even feels it!',
      ],
      high: [
        'Action potentials propagate via saltatory conduction across myelinated nodes of Ranvier.',
        'Photoreceptors (rods and cones) in the retina transduce photons via the optic nerve (CN II) to the occipital cortex.',
        'Mechanoreceptive hair cells in the cochlear organ of Corti transduce sound vibrations via CN VIII.',
      ],
    },
    hotspots: [
      {
        id: 'ne-cerebrum',
        name: 'Cerebrum (Brain)',
        position: [0, 0.42, 0.14],
        fullBodyPosition: [0, 0.96, 0.08],
        function: {
          middle: 'The folded thinking center of your brain—controls memory, speech, problem-solving, and voluntary movement.',
          high: 'Largest brain region divided into frontal, parietal, temporal, and occipital lobes; grey matter cortex processes cognition and motor commands.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Primary motor cortex initiates voluntary skeletal muscle contractions.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Protected by the cranium and cerebrospinal fluid.' },
        ],
      },
      {
        id: 'ne-cerebellum',
        name: 'Cerebellum',
        position: [0, 0.12, -0.22],
        fullBodyPosition: [0, 0.87, -0.09],
        function: {
          middle: 'The "little brain" at the back of your head that keeps your balance and makes movements smooth.',
          high: 'Coordinates fine motor control, posture, proprioception, and motor learning by comparing motor intent with sensory feedback.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Refines timing and force of agonist/antagonist muscle groups.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Maintains upright balance over the vertebral column and pelvis.' },
        ],
      },
      {
        id: 'ne-eye',
        name: 'Human Eye (Vision Organ)',
        position: [0.24, 0.34, 0.34],
        fullBodyPosition: [0.05, 0.94, 0.13],
        function: {
          middle: 'Focuses light through a lens onto the retina at the back, sending pictures to your brain via the optic nerve.',
          high: 'Cornea and crystalline lens refract light onto retinal rods and cones, converting photons into graded potentials transmitted via CN II.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Six extraocular muscles rotate the globe; ciliary muscles adjust lens focus.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Choroid and central retinal vessels nourish metabolically active photoreceptors.' },
        ],
      },
      {
        id: 'ne-ear',
        name: 'Human Ear (Hearing & Balance)',
        position: [-0.36, 0.28, 0.04],
        fullBodyPosition: [-0.12, 0.93, 0.02],
        function: {
          middle: 'Catches sound waves with the eardrum and tiny bones, plus fluid tubes inside that help you balance.',
          high: 'Ossicles amplify tympanic vibrations to the cochlea for auditory transduction, while semicircular canals detect angular acceleration.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Contains the body’s three smallest bones (malleus, incus, stapes) inside the temporal bone.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Vestibular balance signals trigger rapid postural muscle adjustments.' },
        ],
      },
      {
        id: 'ne-spinal-cord',
        name: 'Spinal Cord',
        position: [0, -0.32, -0.06],
        fullBodyPosition: [0, 0.45, -0.08],
        function: {
          middle: 'A thick bundle of nerves running down your back that carries messages between your brain and body.',
          high: 'Cylindrical CNS tract conveying ascending sensory pathways and descending motor tracts, plus mediating rapid monosynaptic reflex arcs.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Housed safely inside the vertebral canal.' },
          { systemId: 'integumentary', systemName: 'Integumentary System', note: 'Receives touch, temperature, and pain signals from cutaneous receptors.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'ne-q1',
        targetHotspotId: 'ne-eye',
        prompt: {
          middle: 'Tap the sensory organ that turns light into signals for your brain.',
          high: 'Identify the organ containing retinal rods and cones connected to CN II.',
        },
        hint: 'Look on the front of the head.',
      },
      {
        id: 'ne-q2',
        targetHotspotId: 'ne-ear',
        prompt: {
          middle: 'Tap the organ responsible for both hearing and balance.',
          high: 'Locate the sensory organ housing the cochlea and semicircular canals.',
        },
        hint: 'Check the side of the head.',
      },
      {
        id: 'ne-q3',
        targetHotspotId: 'ne-cerebellum',
        prompt: {
          middle: 'Tap the "little brain" at the back that controls balance and coordination.',
          high: 'Identify the posterior brain structure coordinating fine motor timing.',
        },
        hint: 'Rotate to look at the back lower part of the brain.',
      },
      {
        id: 'ne-q4',
        targetHotspotId: 'ne-spinal-cord',
        prompt: {
          middle: 'Tap the nerve highway running down from the brain.',
          high: 'Select the CNS tract that mediates fast reflex arcs.',
        },
        hint: 'Look at the vertical golden cord extending downward.',
      },
    ],
  },
  {
    id: 'excretory',
    name: 'Excretory System',
    shortName: 'Excretory',
    color: '#06b6d4',
    accentColor: '#22d3ee',
    animationType: 'filtration',
    summary: {
      middle:
        'Your body’s water filter! Two bean-shaped kidneys clean waste out of your blood to make urine, keeping your water and salt levels just right.',
      high:
        'Maintains fluid, electrolyte, and acid-base homeostasis via ~1 million nephrons per kidney performing glomerular filtration, tubular reabsorption, and secretion.',
    },
    keyFacts: {
      middle: [
        'Your kidneys filter all the blood in your body about 40 times every day.',
        'Each kidney is about the size of a computer mouse or your fist.',
        'Urine travels from the kidneys down thin tubes (ureters) to the stretchy bladder.',
      ],
      high: [
        'Juxtaglomerular apparatus releases renin to regulate systemic blood pressure (RAAS).',
        'Loop of Henle creates a medullary osmotic gradient enabling water conservation via ADH.',
        'Normal glomerular filtration rate (GFR) is ~125 mL/min, producing ~1.5 L of urine daily.',
      ],
    },
    hotspots: [
      {
        id: 'ex-right-kidney',
        name: 'Right Kidney',
        position: [-0.26, 0.26, 0.04],
        fullBodyPosition: [-0.11, 0.17, -0.05],
        function: {
          middle: 'Bean-shaped organ that filters waste and extra water out of your blood.',
          high: 'Retroperitoneal organ (positioned slightly lower than the left due to the liver) containing cortical and juxtamedullary nephrons.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Receives ~20% of cardiac output via the renal arteries.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Secretes erythropoietin (EPO) and responds to aldosterone and ADH.' },
        ],
      },
      {
        id: 'ex-left-kidney',
        name: 'Left Kidney',
        position: [0.26, 0.32, 0.04],
        fullBodyPosition: [0.11, 0.2, -0.05],
        function: {
          middle: 'Works alongside the right kidney to balance salts, minerals, and body water.',
          high: 'Filters plasma through Bowman’s capsule and regulates extracellular fluid osmolarity and pH.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Activates vitamin D (calcitriol) to promote intestinal Ca²⁺ absorption for bones.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Partners with lungs to buffer blood pH via HCO₃⁻ reabsorption.' },
        ],
      },
      {
        id: 'ex-ureters',
        name: 'Ureters',
        position: [-0.16, -0.06, 0.06],
        fullBodyPosition: [-0.07, 0.05, 0.0],
        function: {
          middle: 'Two narrow muscular tubes that squeeze urine down from the kidneys to the bladder.',
          high: 'Smooth-muscle-lined retroperitoneal ducts propelling urine via peristaltic waves into the bladder.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Smooth muscle contractions prevent urine backflow regardless of gravity.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Descend anteriorly along the psoas and pelvic brim.' },
        ],
      },
      {
        id: 'ex-bladder',
        name: 'Urinary Bladder',
        position: [0, -0.34, 0.14],
        fullBodyPosition: [0, -0.08, 0.09],
        function: {
          middle: 'A stretchy muscular balloon that holds urine until you are ready to go to the bathroom.',
          high: 'Hollow organ lined with transitional epithelium (urothelium) and detrusor smooth muscle, storing 400–600 mL.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Stretch receptors trigger the micturition reflex coordinated by the pons.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Rests behind the pubic symphysis of the pelvic girdle.' },
        ],
      },
      {
        id: 'ex-renal-vessels',
        name: 'Renal Artery & Vein',
        position: [0, 0.28, 0.08],
        fullBodyPosition: [0, 0.18, -0.02],
        function: {
          middle: 'The main blood pipes bringing dirty blood into the kidneys and clean blood back out.',
          high: 'High-flow renal arteries branch from the abdominal aorta; renal veins return filtered blood to the inferior vena cava.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Maintains systemic blood volume and arterial pressure.' },
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Carries urea produced by the liver to the kidneys for excretion.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'ex-q1',
        targetHotspotId: 'ex-bladder',
        prompt: {
          middle: 'Tap the stretchy muscular sac that stores urine.',
          high: 'Identify the detrusor-lined reservoir lined with transitional epithelium.',
        },
        hint: 'Look at the bottom center of the system.',
      },
      {
        id: 'ex-q2',
        targetHotspotId: 'ex-left-kidney',
        prompt: {
          middle: 'Tap the bean-shaped filter located slightly higher on the body’s left.',
          high: 'Locate the left retroperitoneal organ housing ~1 million nephrons.',
        },
        hint: 'Check the upper right side of the viewer.',
      },
      {
        id: 'ex-q3',
        targetHotspotId: 'ex-ureters',
        prompt: {
          middle: 'Tap the thin tubes carrying urine downward from the kidneys.',
          high: 'Select the peristaltic smooth-muscle ducts connecting renal pelvis to bladder.',
        },
        hint: 'Look between the kidneys and the bladder.',
      },
      {
        id: 'ex-q4',
        targetHotspotId: 'ex-renal-vessels',
        prompt: {
          middle: 'Tap the central blood vessels feeding the kidneys.',
          high: 'Identify the vascular trunks linking the kidneys to the aorta and vena cava.',
        },
        hint: 'Look right between the two kidneys.',
      },
    ],
  },
  {
    id: 'endocrine',
    name: 'Endocrine System',
    shortName: 'Endocrine',
    color: '#a855f7',
    accentColor: '#c084fc',
    animationType: 'static',
    summary: {
      middle:
        'Your body’s chemical messenger system! Glands release hormones into your blood to control growth, energy, sleep, mood, and blood sugar.',
      high:
        'A network of ductless glands secreting peptide, steroid, and amine hormones into the bloodstream, regulated primarily via negative feedback loops and the hypothalamic-pituitary axis.',
    },
    keyFacts: {
      middle: [
        'The pea-sized pituitary gland is called the "master gland" because it tells other glands what to do.',
        'Your pancreas makes insulin to keep blood sugar at healthy levels.',
        'Adrenaline from your adrenal glands gives you a quick burst of energy when you are scared or excited.',
      ],
      high: [
        'Lipid-soluble steroid hormones bind intracellular receptors to alter gene transcription; water-soluble hormones use second messengers (cAMP).',
        'Pancreatic Islets of Langerhans secrete insulin (β-cells) and glucagon (α-cells) to maintain euglycemia.',
        'Thyroid hormones (T3/T4) require dietary iodine and regulate basal metabolic rate.',
      ],
    },
    hotspots: [
      {
        id: 'en-pituitary',
        name: 'Pituitary Gland',
        position: [0, 0.62, 0.08],
        fullBodyPosition: [0, 0.91, 0.07],
        function: {
          middle: 'The pea-sized "master gland" in your brain that controls growth and directs other glands.',
          high: 'Anterior (adenohypophysis) and posterior (neurohypophysis) lobes secreting GH, TSH, ACTH, FSH/LH, ADH, and oxytocin.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Directly controlled by the hypothalamus via the infundibulum.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Growth hormone stimulates epiphyseal plate elongation during childhood.' },
        ],
      },
      {
        id: 'en-thyroid',
        name: 'Thyroid Gland',
        position: [0, 0.34, 0.12],
        fullBodyPosition: [0, 0.72, 0.1],
        function: {
          middle: 'A butterfly-shaped gland in your neck that sets how fast your body burns energy (metabolism).',
          high: 'Bilobed cervical gland secreting thyroxine (T4), triiodothyronine (T3), and calcitonin.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Calcitonin lowers blood Ca²⁺ by inhibiting osteoclast activity.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Thyroid hormones upregulate β-adrenergic receptors, increasing heart rate.' },
        ],
      },
      {
        id: 'en-adrenals',
        name: 'Adrenal Glands',
        position: [-0.22, 0.02, 0.08],
        fullBodyPosition: [-0.11, 0.24, -0.02],
        function: {
          middle: 'Triangle-shaped caps on top of your kidneys that release adrenaline for "fight-or-flight" energy.',
          high: 'Adrenal cortex produces cortisol, aldosterone, and androgens; adrenal medulla secretes epinephrine and norepinephrine.',
        },
        interactsWith: [
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Aldosterone promotes Na⁺ and water retention in renal collecting ducts.' },
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Medulla acts as a modified sympathetic ganglion during acute stress.' },
        ],
      },
      {
        id: 'en-pancreas',
        name: 'Pancreas (Islets)',
        position: [0.12, -0.06, 0.14],
        fullBodyPosition: [0.06, 0.16, 0.09],
        function: {
          middle: 'Makes insulin and glucagon to keep the sugar level in your blood steady.',
          high: 'Dual exocrine/endocrine gland whose Islets of Langerhans regulate glucose homeostasis via insulin and glucagon.',
        },
        interactsWith: [
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Secretes digestive enzymes into the duodenum while regulating postprandial glucose.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Insulin triggers GLUT4 translocation in skeletal muscle to take up glucose.' },
        ],
      },
      {
        id: 'en-pineal',
        name: 'Pineal Gland',
        position: [0, 0.72, -0.06],
        fullBodyPosition: [0, 0.94, -0.02],
        function: {
          middle: 'A tiny gland deep in the brain that makes melatonin to help you fall asleep when it gets dark.',
          high: 'Secretes melatonin in response to suprachiasmatic nucleus light/dark cues, entraining circadian rhythms.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Receives retinal light signals via the retinohypothalamic tract.' },
          { systemId: 'reproductive', systemName: 'Reproductive System', note: 'Modulates pubertal timing and seasonal/circadian endocrine cycles.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'en-q1',
        targetHotspotId: 'en-thyroid',
        prompt: {
          middle: 'Tap the butterfly-shaped gland in the neck that controls metabolism.',
          high: 'Identify the bilobed gland synthesizing T3, T4, and calcitonin.',
        },
        hint: 'Look at the neck region.',
      },
      {
        id: 'en-q2',
        targetHotspotId: 'en-pituitary',
        prompt: {
          middle: 'Tap the "master gland" at the base of the brain.',
          high: 'Locate the hypophysis regulated by hypothalamic releasing hormones.',
        },
        hint: 'Check the head/brain area.',
      },
      {
        id: 'en-q3',
        targetHotspotId: 'en-pancreas',
        prompt: {
          middle: 'Tap the gland that makes insulin to control blood sugar.',
          high: 'Select the organ housing the Islets of Langerhans.',
        },
        hint: 'Look across the upper-middle abdomen.',
      },
      {
        id: 'en-q4',
        targetHotspotId: 'en-adrenals',
        prompt: {
          middle: 'Tap the glands that release adrenaline during stress.',
          high: 'Identify the glands sitting atop the kidneys that secrete cortisol and epinephrine.',
        },
        hint: 'Look just above the kidney level.',
      },
    ],
  },
  {
    id: 'lymphatic',
    name: 'Lymphatic & Immune System',
    shortName: 'Lymphatic',
    color: '#10b981',
    accentColor: '#34d399',
    animationType: 'static',
    summary: {
      middle:
        'Your body’s defense army and drainage network! Lymph nodes, your spleen, and white blood cells catch and destroy germs to keep you healthy.',
      high:
        'Returns interstitial fluid to venous circulation while orchestrating innate and adaptive immunity through B-lymphocytes, T-lymphocytes, macrophages, and secondary lymphoid organs.',
    },
    keyFacts: {
      middle: [
        'Lymph nodes in your neck and armpits swell up when your immune cells are fighting an infection.',
        'The spleen filters old red blood cells and stores extra white blood cells.',
        'Memory cells remember past germs so vaccines and recovery protect you faster next time.',
      ],
      high: [
        'T-cells mature in the thymus (positive/negative selection); B-cells mature in bone marrow and produce antibodies.',
        'Thoracic duct drains ~75% of body lymph into the left subclavian vein.',
        'Antigen-presenting dendritic cells activate naive T-cells inside lymph node paracortices.',
      ],
    },
    hotspots: [
      {
        id: 'ly-thymus',
        name: 'Thymus Gland',
        position: [0, 0.34, 0.14],
        fullBodyPosition: [0, 0.56, 0.11],
        function: {
          middle: 'A chest organ where special white blood cells (T-cells) train to recognize germs.',
          high: 'Primary lymphoid organ in the superior mediastinum where thymocytes undergo MHC restriction and self-tolerance selection.',
        },
        interactsWith: [
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Receives immature T-cell precursors from red bone marrow.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Secretes thymosin to promote T-lymphocyte maturation.' },
        ],
      },
      {
        id: 'ly-spleen',
        name: 'Spleen',
        position: [0.3, 0.14, 0.08],
        fullBodyPosition: [0.16, 0.22, 0.06],
        function: {
          middle: 'Filters blood, recycles worn-out red blood cells, and launches immune attacks against blood-borne germs.',
          high: 'Largest secondary lymphoid organ; white pulp mounts adaptive immune responses while red pulp phagocytoses senescent erythrocytes.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Directly filters systemic arterial blood and stores platelets.' },
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Recycled heme iron is sent to the liver and bone marrow.' },
        ],
      },
      {
        id: 'ly-cervical-nodes',
        name: 'Cervical Lymph Nodes',
        position: [-0.14, 0.52, 0.08],
        fullBodyPosition: [-0.08, 0.74, 0.07],
        function: {
          middle: 'Bean-sized filters in your neck that trap bacteria and viruses entering through your nose or mouth.',
          high: 'Filter lymph from the head and neck; germinal centers proliferate B-cells during upper respiratory infections.',
        },
        interactsWith: [
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Intercepts pathogens draining from nasal and pharyngeal mucosa.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Returns filtered lymph toward the jugular and subclavian veins.' },
        ],
      },
      {
        id: 'ly-tonsils',
        name: 'Tonsils & Adenoids',
        position: [0, 0.64, 0.1],
        fullBodyPosition: [0, 0.82, 0.1],
        function: {
          middle: 'First-line immune guards at the back of your throat that sample germs you breathe or swallow.',
          high: 'Mucosal-associated lymphoid tissue (Waldeyer’s ring) sampling inhaled and ingested antigens.',
        },
        interactsWith: [
          { systemId: 'digestive', systemName: 'Digestive System', note: 'Monitors pathogens entering the oropharynx with food and water.' },
          { systemId: 'respiratory', systemName: 'Respiratory System', note: 'Guards the entrance to the trachea and nasal airway.' },
        ],
      },
      {
        id: 'ly-inguinal-nodes',
        name: 'Inguinal Lymph Nodes',
        position: [0.2, -0.26, 0.12],
        fullBodyPosition: [0.11, -0.14, 0.1],
        function: {
          middle: 'Immune checkpoints in your groin that clean fluid returning from your legs.',
          high: 'Filter lymphatic drainage from the lower extremities, perineum, and lower abdominal wall.',
        },
        interactsWith: [
          { systemId: 'integumentary', systemName: 'Integumentary System', note: 'Responds rapidly to skin cuts or infections on the legs and feet.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Prevents tissue edema by returning excess interstitial fluid.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'ly-q1',
        targetHotspotId: 'ly-spleen',
        prompt: {
          middle: 'Tap the fist-sized organ that filters blood and recycles old red blood cells.',
          high: 'Identify the largest secondary lymphoid organ containing red and white pulp.',
        },
        hint: 'Look on the upper-left side of the abdomen (right side of viewer).',
      },
      {
        id: 'ly-q2',
        targetHotspotId: 'ly-thymus',
        prompt: {
          middle: 'Tap the chest organ where T-cells mature.',
          high: 'Locate the primary lymphoid organ in the superior mediastinum.',
        },
        hint: 'Check the upper center chest.',
      },
      {
        id: 'ly-q3',
        targetHotspotId: 'ly-cervical-nodes',
        prompt: {
          middle: 'Tap the neck lymph nodes that often swell when you have a sore throat.',
          high: 'Select the cervical lymphoid filters draining the head and neck.',
        },
        hint: 'Look along the side of the neck.',
      },
      {
        id: 'ly-q4',
        targetHotspotId: 'ly-tonsils',
        prompt: {
          middle: 'Tap the immune guards located at the back of the throat.',
          high: 'Identify the lymphoid ring guarding the pharynx.',
        },
        hint: 'Check the top center near the throat.',
      },
    ],
  },
  {
    id: 'integumentary',
    name: 'Integumentary System',
    shortName: 'Integumentary',
    color: '#fb923c',
    accentColor: '#fdba74',
    animationType: 'static',
    summary: {
      middle:
        'Your skin, hair, and nails form a waterproof shield around your whole body. Skin blocks germs, senses touch, and cools you down with sweat.',
      high:
        'Consists of the epidermis (stratified squamous keratinized epithelium), dermis (dense irregular connective tissue), hypodermis, and cutaneous appendages providing barrier immunity, thermoregulation, and vitamin D synthesis.',
    },
    keyFacts: {
      middle: [
        'Skin is your body’s largest organ—if stretched flat, it covers about 2 square meters.',
        'Melanin pigment protects deeper skin cells from the sun’s UV rays.',
        'You shed millions of dead outer skin cells every day as new ones grow underneath.',
      ],
      high: [
        'Epidermal strata progress from mitotic stratum basale up to anucleated, keratin-filled stratum corneum.',
        'Eccrine sweat glands cool the body via evaporative heat loss; sebaceous glands secrete lipid-rich sebum.',
        'UVB radiation converts 7-dehydrocholesterol in keratinocytes into previtamin D₃.',
      ],
    },
    hotspots: [
      {
        id: 'in-epidermis',
        name: 'Epidermis (Outer Barrier)',
        position: [0, 0.36, 0.24],
        fullBodyPosition: [0, 0.38, 0.16],
        function: {
          middle: 'The tough, waterproof outer layer of skin that keeps germs out and water in.',
          high: 'Avascular stratified squamous epithelium containing keratinocytes, melanocytes, and Langerhans immune cells.',
        },
        interactsWith: [
          { systemId: 'lymphatic', systemName: 'Lymphatic System', note: 'Langerhans dendritic cells capture microbes breaching the outer barrier.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Synthesizes vitamin D₃ precursor essential for bone mineralization.' },
        ],
      },
      {
        id: 'in-dermis',
        name: 'Dermis (Collagen Layer)',
        position: [0.24, 0.12, 0.24],
        fullBodyPosition: [0.12, 0.25, 0.16],
        function: {
          middle: 'The thick middle skin layer packed with blood vessels, sweat glands, and touch sensors.',
          high: 'Vascularized connective tissue rich in collagen and elastin fibers, housing Meissner and Pacinian corpuscles.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Mechanoreceptors and thermoreceptors transmit touch, pressure, and temperature.' },
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Dermal arterioles vasodilate or vasoconstrict to regulate core temperature.' },
        ],
      },
      {
        id: 'in-sweat-gland',
        name: 'Eccrine Sweat Glands',
        position: [-0.24, 0.08, 0.24],
        fullBodyPosition: [-0.12, 0.2, 0.16],
        function: {
          middle: 'Coiled glands that release watery sweat onto your skin to cool you down as it evaporates.',
          high: 'Merocrine glands controlled by sympathetic cholinergic fibers, secreting hypotonic fluid for thermoregulation.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Hypothalamic thermoregulatory center triggers sweating when core temp rises.' },
          { systemId: 'excretory', systemName: 'Excretory System', note: 'Eliminates small amounts of water, NaCl, and urea.' },
        ],
      },
      {
        id: 'in-hair-follicle',
        name: 'Hair Follicles & Sebaceous Glands',
        position: [0, 0.56, 0.2],
        fullBodyPosition: [0, 1.03, 0.06],
        function: {
          middle: 'Grow hair that traps warmth and shields your scalp, while oil glands keep skin soft.',
          high: 'Follicular units paired with arrector pili smooth muscle and holocrine sebaceous glands secreting antimicrobial sebum.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Arrector pili smooth muscles contract in cold temperatures, causing goosebumps.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Androgens stimulate sebaceous gland activity and terminal hair growth.' },
        ],
      },
      {
        id: 'in-hypodermis',
        name: 'Hypodermis (Subcutaneous Fat)',
        position: [0, -0.22, 0.24],
        fullBodyPosition: [0, -0.02, 0.16],
        function: {
          middle: 'A cushiony layer of fat under the skin that insulates your body and absorbs bumps.',
          high: 'Subcutaneous adipose and areolar tissue anchoring skin to underlying fascia, storing energy and providing thermal insulation.',
        },
        interactsWith: [
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Adipocytes secrete leptin to signal long-term energy reserves.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Permits skin to glide smoothly over contracting skeletal muscles.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'in-q1',
        targetHotspotId: 'in-epidermis',
        prompt: {
          middle: 'Tap the outermost waterproof layer of skin.',
          high: 'Identify the avascular stratified squamous layer containing melanocytes.',
        },
        hint: 'Look at the top surface layer of the skin block.',
      },
      {
        id: 'in-q2',
        targetHotspotId: 'in-sweat-gland',
        prompt: {
          middle: 'Tap the coiled gland that cools your body by releasing sweat.',
          high: 'Locate the eccrine gland responsible for evaporative thermoregulation.',
        },
        hint: 'Look inside the middle skin layer on the left.',
      },
      {
        id: 'in-q3',
        targetHotspotId: 'in-hypodermis',
        prompt: {
          middle: 'Tap the fatty bottom layer that insulates and cushions your body.',
          high: 'Select the subcutaneous adipose layer anchoring skin to fascia.',
        },
        hint: 'Look at the lowest yellow-orange layer.',
      },
      {
        id: 'in-q4',
        targetHotspotId: 'in-hair-follicle',
        prompt: {
          middle: 'Tap the structure where hair grows out of the skin.',
          high: 'Identify the follicular unit associated with sebaceous glands.',
        },
        hint: 'Check the upper hair shaft region.',
      },
    ],
  },
  {
    id: 'reproductive',
    name: 'Reproductive System',
    shortName: 'Reproductive',
    color: '#ec4899',
    accentColor: '#f472b6',
    animationType: 'static',
    summary: {
      middle:
        'Produces specialized cells (eggs and sperm) and hormones that guide growth during puberty and allow humans to create new life.',
      high:
        'Gametogenic and endocrine system governed by the hypothalamic-pituitary-gonadal (HPG) axis (GnRH, FSH, LH), producing haploid gametes via meiosis and regulating secondary sex characteristics.',
    },
    keyFacts: {
      middle: [
        'Gonads (ovaries and testes) produce both reproductive cells and key hormones like estrogen and testosterone.',
        'During puberty, hormones trigger growth spurts and adult body development.',
        'Reproductive cells carry half the normal DNA (23 chromosomes) so a new cell gets a full set of 46.',
      ],
      high: [
        'Meiosis I & II reduce diploid (2n=46) germ cells to haploid (n=23) spermatozoa or secondary oocytes.',
        'Estrogen and progesterone coordinate the ovarian and endometrial (menstrual) cycles.',
        'Testosterone from Leydig cells supports spermatogenesis in seminiferous tubules alongside Sertoli cells.',
      ],
    },
    hotspots: [
      {
        id: 'rp-ovaries',
        name: 'Ovaries',
        position: [-0.28, 0.14, 0.08],
        fullBodyPosition: [-0.09, -0.06, 0.06],
        function: {
          middle: 'Almond-shaped organs that store egg cells and release estrogen and progesterone.',
          high: 'Paired female gonads housing ovarian follicles; execute oogenesis and secrete estradiol and progesterone.',
        },
        interactsWith: [
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Responds to pituitary FSH and LH; estrogen also maintains bone density.' },
          { systemId: 'skeletal', systemName: 'Skeletal System', note: 'Estrogen inhibits bone resorption, protecting against osteoporosis.' },
        ],
      },
      {
        id: 'rp-uterus',
        name: 'Uterus',
        position: [0, 0.12, 0.12],
        fullBodyPosition: [0, -0.06, 0.08],
        function: {
          middle: 'A strong, pear-shaped muscular organ that protects and nourishes a developing baby.',
          high: 'Thick-walled muscular organ (myometrium) lined by vascular endometrium that supports implantation and gestation.',
        },
        interactsWith: [
          { systemId: 'circulatory', systemName: 'Circulatory System', note: 'Spiral arteries supply rich blood flow to the endometrium and placenta.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Smooth muscle myometrium contracts powerfully during labor under oxytocin.' },
        ],
      },
      {
        id: 'rp-fallopian',
        name: 'Fallopian Tubes (Oviducts)',
        position: [0.22, 0.24, 0.08],
        fullBodyPosition: [0.08, -0.02, 0.06],
        function: {
          middle: 'Tiny ciliated tubes that gently sweep an egg cell from the ovary toward the uterus.',
          high: 'Ciliated muscular ducts where fertilization typically occurs in the ampulla before transport to the uterine cavity.',
        },
        interactsWith: [
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Smooth muscle peristalsis and cilia move the oocyte.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Estrogen increases ciliary beat frequency around ovulation.' },
        ],
      },
      {
        id: 'rp-testes',
        name: 'Testes',
        position: [0, -0.34, 0.12],
        fullBodyPosition: [0, -0.18, 0.09],
        function: {
          middle: 'Paired glands that produce sperm cells and the hormone testosterone.',
          high: 'Paired male gonads containing coiled seminiferous tubules for spermatogenesis and Leydig cells for testosterone synthesis.',
        },
        interactsWith: [
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Regulated by pituitary LH and FSH; testosterone drives muscle and bone growth.' },
          { systemId: 'muscular', systemName: 'Muscular System', note: 'Testosterone promotes protein synthesis and skeletal muscle hypertrophy.' },
        ],
      },
      {
        id: 'rp-pituitary-hpg',
        name: 'HPG Axis Control (GnRH/FSH/LH)',
        position: [0, 0.52, 0.04],
        fullBodyPosition: [0, 0.9, 0.06],
        function: {
          middle: 'Signals from the brain’s pituitary gland that start puberty and keep reproductive cycles on schedule.',
          high: 'Hypothalamic GnRH stimulates anterior pituitary FSH and LH release, governing gonadal hormone feedback.',
        },
        interactsWith: [
          { systemId: 'nervous', systemName: 'Nervous System', note: 'Hypothalamus integrates stress, nutrition, and circadian cues.' },
          { systemId: 'endocrine', systemName: 'Endocrine System', note: 'Coordinates feedback loops with gonadal steroid hormones.' },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'rp-q1',
        targetHotspotId: 'rp-uterus',
        prompt: {
          middle: 'Tap the pear-shaped muscular organ that supports a developing baby.',
          high: 'Identify the myometrial organ lined by the cyclic endometrium.',
        },
        hint: 'Look in the center of the pelvic model.',
      },
      {
        id: 'rp-q2',
        targetHotspotId: 'rp-ovaries',
        prompt: {
          middle: 'Tap the almond-shaped organs that store eggs and make estrogen.',
          high: 'Locate the female gonads housing developing follicles.',
        },
        hint: 'Look to the side of the uterus.',
      },
      {
        id: 'rp-q3',
        targetHotspotId: 'rp-testes',
        prompt: {
          middle: 'Tap the glands that produce sperm and testosterone.',
          high: 'Select the male gonads containing seminiferous tubules.',
        },
        hint: 'Check the lower portion of the model.',
      },
      {
        id: 'rp-q4',
        targetHotspotId: 'rp-fallopian',
        prompt: {
          middle: 'Tap the tubes that carry an egg from the ovary to the uterus.',
          high: 'Identify the ciliated oviducts where fertilization typically occurs.',
        },
        hint: 'Look at the curved tube extending from the top of the uterus.',
      },
    ],
  },
];

export const SYSTEM_BY_ID = Object.fromEntries(
  ANATOMY_SYSTEMS.map((sys) => [sys.id, sys])
) as Record<AnatomySystem['id'], AnatomySystem>;
