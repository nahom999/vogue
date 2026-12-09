import {
  AchievementBadge,
  AppNotification,
  Assignment,
  Certificate,
  Course,
  CourseCategory,
  CourseLevel,
  Instructor,
  PortfolioProject,
  Quiz,
} from '../types';

export const IMAGES = {
  welcomeHero: require('../../assets/images/welcome-hero.jpg'),
  patternMaking: require('../../assets/images/assignment-bodice.jpg'),
  draping: require('../../assets/images/course-draping.jpg'),
  textiles: require('../../assets/images/course-textiles.jpg'),
  illustration: require('../../assets/images/course-illustration.jpg'),
  couture: require('../../assets/images/course-couture.jpg'),
  assignmentBodice: require('../../assets/images/assignment-bodice.jpg'),
  instructorAmara: require('../../assets/images/instructor-amara.jpg'),
  studentAvatar: require('../../assets/images/student-avatar.jpg'),
  portfolioDraped: require('../../assets/images/portfolio-draped.jpg'),
  portfolioTextile: require('../../assets/images/portfolio-textile.jpg'),
  portfolioFinal: require('../../assets/images/portfolio-final.jpg'),
};

export const DEMO_CREDENTIALS = {
  username: 'nahom.m',
  password: 'vogue2026',
};

export const STUDENT_PROFILE = {
  name: 'Nahom M.',
  firstName: 'Nahom',
  handle: '@nahomm.vogue',
  program: 'B.A. Womenswear & Couture',
  cohort: 'VOGUE School of Fashion · Year 2',
  avatar: IMAGES.studentAvatar,
  hoursStudied: 38.5,
};

export const INSTRUCTORS: Record<string, Instructor> = {
  amara: {
    id: 'inst-amara',
    name: 'Amara K.',
    title: 'Master Pattern Cutter & Creative Director',
    avatar: IMAGES.instructorAmara,
  },
  claire: {
    id: 'inst-claire',
    name: 'Claire Moreau',
    title: 'Senior Draping & Silk Atelier Lead',
    avatar: IMAGES.instructorAmara,
  },
  julian: {
    id: 'inst-julian',
    name: 'Julian Vance',
    title: 'Textile Manipulation & Research Chair',
    avatar: IMAGES.instructorAmara,
  },
};

export const CATEGORIES: CourseCategory[] = [
  'All',
  'Pattern Making',
  'Draping',
  'Textiles',
  'Illustration',
  'Couture',
];

export const LEVELS: CourseLevel[] = [
  'All Levels',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export const COURSES: Course[] = [
  {
    id: 'course-pattern-101',
    title: 'Pattern Making 101',
    subtitle: 'Architectural block construction, dart manipulation, and precision muslin fitting.',
    category: 'Pattern Making',
    level: 'Beginner',
    instructor: INSTRUCTORS.amara,
    rating: 4.9,
    reviewCount: 142,
    lessonCount: 6,
    duration: '4h 30m',
    image: IMAGES.patternMaking,
    featured: true,
    overview:
      'Build the foundational grammar of tailored fashion. Starting from anatomical body measurements, you will draft a balanced bodice sloper, transfer darts cleanly, and true seams on unbleached muslin.',
    outcomes: [
      'Take accurate atelier bust, waist, shoulder, and nape measurements',
      'Draft front and back bodice blocks with balanced ease allowances',
      'Transfer shoulder and waist darts without distorting grainlines',
      'Pin, mark, and critique a first muslin toile on the dress form',
    ],
    lessons: [
      {
        id: 'pm-l1',
        courseId: 'course-pattern-101',
        number: 1,
        title: 'Atelier Tools & Anatomical Measuring',
        duration: '14 min',
        overview:
          'Calibrating your French curve, L-square, and twill tape landmarks before touching pattern paper.',
        keyTakeaways: [
          'Always establish bust, waist, and center-front twill tape lines first.',
          'Record ease separately from raw body circumference.',
        ],
        notes: [
          {
            id: 'n-1',
            timestamp: '03:42',
            text: 'Leave 4 cm total ease across the bust line for a structured day bodice.',
          },
          {
            id: 'n-2',
            timestamp: '09:15',
            text: 'Check shoulder slope balance before marking the armscye depth.',
          },
        ],
        resources: [
          {
            id: 'r-1',
            title: 'Atelier Body Measurement Chart.pdf',
            type: 'PDF',
            size: '1.4 MB',
          },
        ],
        qa: [
          {
            id: 'q-1',
            studentName: 'Camille R.',
            question: 'Should we measure over a fitted camisole or directly on the form?',
            instructorReply:
              'Measure over a lightweight, unpadded foundation garment for accurate bust apex placement.',
            timeAgo: '2d ago',
          },
        ],
      },
      {
        id: 'pm-l2',
        courseId: 'course-pattern-101',
        number: 2,
        title: 'Drafting a Bodice Block',
        duration: '22 min',
        overview:
          'Step-by-step construction of the front and back basic bodice block using 1:1 studio proportions, bust dart calculation, and clean armscye curves.',
        keyTakeaways: [
          'Align the center-front and center-back lines strictly along the straight grain.',
          'Back off bust dart points by 2.5 cm from the apex for a smooth silhouette.',
          'Walk the shoulder and side seams together to verify identical seam lengths.',
        ],
        notes: [
          {
            id: 'n-3',
            timestamp: '06:18',
            text: 'Back dart intake should stay around 3 cm to avoid pulling across the shoulder blade.',
          },
          {
            id: 'n-4',
            timestamp: '14:50',
            text: 'True the armhole curve with the French curve seated flat against the side seam.',
          },
        ],
        resources: [
          {
            id: 'r-2',
            title: 'Bodice Block Drafting Guide.pdf',
            type: 'Guide',
            size: '2.8 MB',
          },
          {
            id: 'r-3',
            title: 'Quarter-Scale Sloper Grid.pdf',
            type: 'Template',
            size: '920 KB',
          },
        ],
        qa: [
          {
            id: 'q-2',
            studentName: 'Nahom M.',
            question: 'My side seam shows a slight peak after folding the waist dart — how should I true it?',
            instructorReply:
              'Fold the dart toward center front before drawing a smooth, continuous waistline curve across the folded edge.',
            timeAgo: '5h ago',
          },
          {
            id: 'q-3',
            studentName: 'Mateo L.',
            question: 'What seam allowance works best for our first muslin toile?',
            instructorReply:
              'Use 1.5 cm on side and shoulder seams, and 1 cm along necklines and armholes.',
            timeAgo: '1d ago',
          },
        ],
        hasAssignment: true,
        assignmentId: 'assign-bodice-block',
        hasQuiz: true,
        quizId: 'quiz-pattern-foundations',
      },
      {
        id: 'pm-l3',
        courseId: 'course-pattern-101',
        number: 3,
        title: 'Dart Manipulation & Pivot Method',
        duration: '18 min',
        overview:
          'Rotate bust fullness into French, armhole, and neckline darts while preserving exact garment fit.',
        keyTakeaways: [
          'Every pivot originates directly at the true bust apex.',
          'Slash-and-spread and pivot methods produce identical volume.',
        ],
        notes: [
          {
            id: 'n-5',
            timestamp: '08:10',
            text: 'Mark grainline arrows on every newly rotated panel before cutting.',
          },
        ],
        resources: [
          {
            id: 'r-4',
            title: 'Dart Rotation Reference Sheet.pdf',
            type: 'PDF',
            size: '1.9 MB',
          },
        ],
        qa: [
          {
            id: 'q-4',
            studentName: 'Sora T.',
            question: 'Can we split one large bust dart into two smaller waist darts?',
            instructorReply:
              'Yes — divide the total intake evenly and angle both darts slightly away from the apex.',
            timeAgo: '3d ago',
          },
        ],
        hasQuiz: true,
        quizId: 'quiz-pattern-foundations',
      },
      {
        id: 'pm-l4',
        courseId: 'course-pattern-101',
        number: 4,
        title: 'Cutting & Basting the Muslin Toile',
        duration: '20 min',
        overview:
          'Prepare medium-weight unbleached calico, mark balance lines with basting thread, and assemble for first fitting.',
        keyTakeaways: [
          'Press grainlines flat with dry steam before laying out pattern pieces.',
          'Hand-baste horizontal bust and waist balance lines in contrast thread.',
        ],
        notes: [
          {
            id: 'n-6',
            timestamp: '11:04',
            text: 'Leave the right side seam pinned on the outside for easy fitting adjustments.',
          },
        ],
        resources: [
          {
            id: 'r-5',
            title: 'Toile Fitting Checklist.pdf',
            type: 'Guide',
            size: '1.1 MB',
          },
        ],
        qa: [],
        hasAssignment: true,
        assignmentId: 'assign-bodice-block',
      },
      {
        id: 'pm-l5',
        courseId: 'course-pattern-101',
        number: 5,
        title: 'Sleeve Cap & Armscye Harmony',
        duration: '24 min',
        overview:
          'Draft a one-piece set-in sleeve matched precisely to your adjusted bodice armhole circumference.',
        keyTakeaways: [
          'Maintain 2.5 cm to 3 cm ease over the sleeve crown for natural hang.',
          'Align front and back balance notches before easing.',
        ],
        notes: [],
        resources: [
          {
            id: 'r-6',
            title: 'One-Piece Sleeve Formula.pdf',
            type: 'PDF',
            size: '1.6 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'pm-l6',
        courseId: 'course-pattern-101',
        number: 6,
        title: 'Truing, Notching & Studio Critique',
        duration: '16 min',
        overview:
          'Transfer fitting corrections back onto master oak-tag blocks and prepare final archival patterns.',
        keyTakeaways: [
          'Label every pattern piece with garment name, cut count, grainline, and date.',
        ],
        notes: [],
        resources: [
          {
            id: 'r-7',
            title: 'Master Block Labelling Standard.pdf',
            type: 'Template',
            size: '780 KB',
          },
        ],
        qa: [],
        hasQuiz: true,
        quizId: 'quiz-pattern-foundations',
      },
    ],
  },
  {
    id: 'course-draping-atelier',
    title: 'Sculptural Couture Draping',
    subtitle: 'Direct-on-form silk manipulation, bias balance, and architectural folds.',
    category: 'Draping',
    level: 'Intermediate',
    instructor: INSTRUCTORS.claire,
    rating: 4.8,
    reviewCount: 98,
    lessonCount: 5,
    duration: '3h 45m',
    image: IMAGES.draping,
    overview:
      'Discover how fluid silk crepe behaves in three dimensions. Working directly on a linen dress form, you will sculpt asymmetrical cowl necklines, pleated bodices, and bias-cut skirts.',
    outcomes: [
      'Prepare and block silk and muslin yardage on the true 45° bias',
      'Anchor asymmetric pleats without visible tension lines',
      'Transfer draped pin markings cleanly onto flat pattern paper',
    ],
    lessons: [
      {
        id: 'dr-l1',
        courseId: 'course-draping-atelier',
        number: 1,
        title: 'True Bias Preparation & Form Taping',
        duration: '19 min',
        overview: 'Establish structural anchor lines on the mannequin and relax bias-cut silk.',
        keyTakeaways: ['Let bias panels hang overnight before pinning final hems.'],
        notes: [
          {
            id: 'n-dr1',
            timestamp: '05:22',
            text: 'Pin perpendicular to the fold line to avoid dimpling the silk grain.',
          },
        ],
        resources: [
          {
            id: 'r-dr1',
            title: 'Bias Draping Tension Map.pdf',
            type: 'Guide',
            size: '2.1 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'dr-l2',
        courseId: 'course-draping-atelier',
        number: 2,
        title: 'Asymmetric Bodice Pleating',
        duration: '25 min',
        overview: 'Sculpt directional pleats radiating from the shoulder seam toward the waist.',
        keyTakeaways: ['Control fold depth incrementally so the bust remains framed cleanly.'],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
  {
    id: 'course-textile-science',
    title: 'Textile Manipulation & Craft',
    subtitle: 'Smocking, knife pleating, and tactile surface architecture for luxury garments.',
    category: 'Textiles',
    level: 'Intermediate',
    instructor: INSTRUCTORS.julian,
    rating: 4.9,
    reviewCount: 84,
    lessonCount: 4,
    duration: '3h 10m',
    image: IMAGES.textiles,
    overview:
      'Explore surface transformation through hand-stitched Canadian smocking, organic linen layering, and steam-set pleating techniques ready for runway sampling.',
    outcomes: [
      'Grid and hand-smock silk satin with uniform tension',
      'Combine raw-edge linen with structured wool and silk layers',
      'Document textile swatches for collection spec sheets',
    ],
    lessons: [
      {
        id: 'tx-l1',
        courseId: 'course-textile-science',
        number: 1,
        title: 'Lattice Smocking on Silk Satin',
        duration: '21 min',
        overview: 'Plot geometric stitch grids and execute hand-tacked sculptural volume.',
        keyTakeaways: ['Account for 2.5x fabric shrinkage when planning smocked bodice panels.'],
        notes: [],
        resources: [
          {
            id: 'r-tx1',
            title: 'Smocking Grid Ratios.pdf',
            type: 'Template',
            size: '1.2 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'tx-l2',
        courseId: 'course-textile-science',
        number: 2,
        title: 'Steam-Set Knife & Sunburst Pleats',
        duration: '24 min',
        overview: 'Create crisp permanent pleats using kraft-paper forms and controlled steam.',
        keyTakeaways: ['Allow paper molds to cool completely before unpinning silk.'],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
  {
    id: 'course-fashion-illustration',
    title: 'Editorial Fashion Illustration',
    subtitle: 'Expressive 9-head croquis, gouache washes, and textile rendering.',
    category: 'Illustration',
    level: 'Beginner',
    instructor: INSTRUCTORS.amara,
    rating: 4.7,
    reviewCount: 116,
    lessonCount: 4,
    duration: '2h 55m',
    image: IMAGES.illustration,
    overview:
      'Translate garment weight, drape, and silhouette onto textured cotton paper using charcoal ink, sable brushes, and layered burgundy watercolor.',
    outcomes: [
      'Draw balanced 9-head editorial croquis in motion',
      'Render wool weight versus translucent silk organza',
      'Compose cohesive 3-look collection presentation boards',
    ],
    lessons: [
      {
        id: 'il-l1',
        courseId: 'course-fashion-illustration',
        number: 1,
        title: 'Gesture Line & 9-Head Proportions',
        duration: '17 min',
        overview: 'Capture runway poise and weight distribution in under three minutes.',
        keyTakeaways: ['Start with the plumb line from pit of neck to supporting ankle.'],
        notes: [],
        resources: [
          {
            id: 'r-il1',
            title: '9-Head Croquis Guide.pdf',
            type: 'Template',
            size: '1.5 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'il-l2',
        courseId: 'course-fashion-illustration',
        number: 2,
        title: 'Ink & Burgundy Wash Rendering',
        duration: '23 min',
        overview: 'Build shadow depth and fabric sheen with wet-on-dry watercolor washes.',
        keyTakeaways: ['Preserve unpainted ivory paper highlights for silk luster.'],
        notes: [],
        resources: [],
        qa: [],
      },
      {
        id: 'il-l3',
        courseId: 'course-fashion-illustration',
        number: 3,
        title: 'Fabric Texture & Wool Stippling',
        duration: '19 min',
        overview: 'Convey heavy Melton wool and delicate lace details cleanly.',
        keyTakeaways: ['Vary brush moisture to contrast matte wool with satin lapels.'],
        notes: [],
        resources: [],
        qa: [],
      },
      {
        id: 'il-l4',
        courseId: 'course-fashion-illustration',
        number: 4,
        title: 'Editorial Collection Lineup',
        duration: '22 min',
        overview: 'Sequence five illustrated silhouettes into a cohesive visual story.',
        keyTakeaways: ['Anchor color repetition across look 1, 3, and 5 for visual rhythm.'],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
  {
    id: 'course-couture-tailoring',
    title: 'Tailored Outerwear Construction',
    subtitle: 'Canvas interfacing, pad-stitched lapels, and double-breasted coat finishing.',
    category: 'Couture',
    level: 'Advanced',
    instructor: INSTRUCTORS.amara,
    rating: 5.0,
    reviewCount: 67,
    lessonCount: 5,
    duration: '5h 15m',
    image: IMAGES.couture,
    overview:
      'Master bespoke coatmaking techniques: shaping hair-canvas chest pieces, rolling peak lapels by hand, and setting tailored two-piece sleeves.',
    outcomes: [
      'Pad-stitch horsehair canvas for natural lapel roll',
      'Construct crisp welt pockets and clean mitered vents',
      'Press and bag-line a structured wool-silk coat',
    ],
    lessons: [
      {
        id: 'ct-l1',
        courseId: 'course-couture-tailoring',
        number: 1,
        title: 'Hair-Canvas & Chest Piece Architecture',
        duration: '28 min',
        overview: 'Cut and layer hymo canvas to support the front coat silhouette.',
        keyTakeaways: ['Hold canvas over the knee while pad-stitching to build natural curve.'],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
  {
    id: 'course-knitwear-design',
    title: 'Sustainable Knitwear & Zero-Waste Design',
    subtitle: 'Full-fashioning rib structures, organic yarns, and zero-waste pattern layouts.',
    category: 'Textiles',
    level: 'Intermediate',
    instructor: INSTRUCTORS.julian,
    rating: 4.8,
    reviewCount: 73,
    lessonCount: 4,
    duration: '3h 20m',
    image: IMAGES.textiles,
    overview:
      'Design sculpted knitwear silhouettes with zero cutting-room waste. Explore merino gauge tension, fashioned shaping increases, and regenerative fiber sourcing.',
    outcomes: [
      'Calculate stitch-to-row gauge ratios for tailored knit silhouettes',
      'Shape raglan armholes and necklines through fully fashioned knitting',
      'Draft zero-waste interlocking garment layouts for woven and knit fabric',
    ],
    lessons: [
      {
        id: 'kw-l1',
        courseId: 'course-knitwear-design',
        number: 1,
        title: 'Regenerative Fibers & Gauge Swatching',
        duration: '18 min',
        overview:
          'Test unbleached organic merino and silk-linen blends to establish reliable drape and recovery.',
        keyTakeaways: [
          'Always steam-block tension swatches and rest 24 hours before measuring.',
        ],
        notes: [
          {
            id: 'n-kw1',
            timestamp: '04:40',
            text: 'Use a 12-gauge rib tension for structured waistbands that hold recovery.',
          },
        ],
        resources: [
          {
            id: 'r-kw1',
            title: 'Knitwear Gauge Conversion Sheet.pdf',
            type: 'Template',
            size: '1.1 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'kw-l2',
        courseId: 'course-knitwear-design',
        number: 2,
        title: 'Zero-Waste Pattern Interlocking',
        duration: '26 min',
        overview:
          'Arrange sleeves, collars, and gussets into a single continuous 150 cm fabric width with zero offcuts.',
        keyTakeaways: [
          'Mirror curved neck openings directly into pocket facings and collar stands.',
        ],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
  {
    id: 'course-runway-styling',
    title: 'Runway Styling & Collection Curation',
    subtitle: 'Silhouette pacing, editorial lookbooks, and show-day styling direction.',
    category: 'Couture',
    level: 'Advanced',
    instructor: INSTRUCTORS.claire,
    rating: 4.9,
    reviewCount: 91,
    lessonCount: 4,
    duration: '3h 40m',
    image: IMAGES.portfolioDraped,
    overview:
      'Step inside the editorial direction room of VOGUE School of Fashion. Learn how to sequence a 12-look collection, balance proportion and color cadence, and direct final model fittings.',
    outcomes: [
      'Sequence opening, climax, and finale silhouettes for runway pacing',
      'Balance fabric weight, proportion, and color story across a capsule',
      'Art-direct model fittings and editorial lookbook photography',
    ],
    lessons: [
      {
        id: 'rs-l1',
        courseId: 'course-runway-styling',
        number: 1,
        title: 'Color Cadence & Silhouette Pacing',
        duration: '20 min',
        overview:
          'Build tension and cohesion across ivory, charcoal, and burgundy anchor looks.',
        keyTakeaways: [
          'Open with a clean architectural statement that sets the collection proportion.',
        ],
        notes: [
          {
            id: 'n-rs1',
            timestamp: '07:12',
            text: 'Pair heavy tailored outerwear with fluid silk separates for visual contrast.',
          },
        ],
        resources: [
          {
            id: 'r-rs1',
            title: 'Runway Lineup Board Template.pdf',
            type: 'Guide',
            size: '1.8 MB',
          },
        ],
        qa: [],
      },
      {
        id: 'rs-l2',
        courseId: 'course-runway-styling',
        number: 2,
        title: 'Editorial Lookbook Direction',
        duration: '24 min',
        overview:
          'Frame garment movement, lighting, and posture for portfolio and press lookbooks.',
        keyTakeaways: [
          'Shoot 3:4 portrait frames in directional natural light to highlight seam craft.',
        ],
        notes: [],
        resources: [],
        qa: [],
      },
    ],
  },
];

export const INITIAL_ENROLLED_IDS = [
  'course-pattern-101',
  'course-draping-atelier',
  'course-fashion-illustration',
];

export const INITIAL_COMPLETED_LESSONS = [
  'pm-l1',
  'dr-l1',
  'il-l1',
  'il-l2',
  'il-l3',
  'il-l4',
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-bodice-block',
    courseId: 'course-pattern-101',
    courseTitle: 'Pattern Making 101',
    title: 'Create and photograph a basic bodice block',
    description:
      'Draft your 1:1 front and back bodice slopers, cut the toile in unbleached muslin with 1.5 cm seam allowances, and photograph front, side, and back views on your dress form with twill tape balance lines visible.',
    dueDate: 'Friday, Dec 12 · 18:00',
    deliverables: [
      'Front & back bodice paper block scan or flatlay photo',
      'Pinned muslin toile photographed on dress form (front & profile)',
      'Annotated seam-truing note on bust & waist dart intake',
    ],
    image: IMAGES.assignmentBodice,
    status: 'Not Started',
    uploadedImageUri: null,
    uploadedFileName: null,
    instructorFeedback:
      'Good proportion and clean seam lines. Refine the waist shaping before the next submission.',
    instructorName: 'Amara K.',
  },
];

export const SAMPLE_UPLOAD_OPTIONS = [
  {
    id: 'upload-muslin',
    label: 'Bodice Muslin Fitting.jpg',
    subtitle: 'Pinned cotton toile on dress form',
    image: IMAGES.assignmentBodice,
  },
  {
    id: 'upload-sketch',
    label: 'Pattern Sketch & Notes.jpg',
    subtitle: 'Croquis & dart manipulation study',
    image: IMAGES.illustration,
  },
  {
    id: 'upload-drape',
    label: 'Atelier Silhouette Study.jpg',
    subtitle: 'Side-profile studio photograph',
    image: IMAGES.draping,
  },
];

export const QUIZZES: Quiz[] = [
  {
    id: 'quiz-pattern-foundations',
    courseId: 'course-pattern-101',
    courseTitle: 'Pattern Making 101',
    title: 'Pattern-making foundations',
    duration: '4 min · 3 Questions',
    questions: [
      {
        id: 'q1',
        prompt:
          'When drafting a basic bodice block, why should the bust dart point stop 2.5 cm short of the true bust apex?',
        options: [
          'To create a softer, rounded fit without a sharp point at the apex',
          'To eliminate the need for seam allowances at the side seam',
          'To align the shoulder seam with the center-back grainline',
          'To reduce total fabric consumption by 15%',
        ],
        correctIndex: 0,
        explanation:
          'Backing the dart tip off by 2 to 2.5 cm allows the fabric to contour smoothly over the bust curve without puckering.',
      },
      {
        id: 'q2',
        prompt:
          'Which action ensures the front and back bodice pieces meet smoothly at the shoulder and side seams?',
        options: [
          'Cutting both panels strictly on a 45° bias grain',
          'Walking the pattern seams edge-to-edge and truing curved transitions',
          'Adding extra width only to the back armscye curve',
          'Pressing darts open flat before drafting the sleeve',
        ],
        correctIndex: 1,
        explanation:
          'Walking the seams verifies matching seam lengths and guarantees smooth transitions across shoulder and side-seam junctions.',
      },
      {
        id: 'q3',
        prompt:
          'Before folding and truing a waist dart along the bottom edge of a bodice pattern, which direction should the dart excess be folded?',
        options: [
          'Toward the side seam for horizontal balance',
          'Toward the center front or center back line',
          'Upward toward the shoulder seam',
          'Alternating left and right across the waist',
        ],
        correctIndex: 1,
        explanation:
          'Vertical darts are traditionally pressed toward center front or center back so the outer waistline edge can be trued cleanly.',
      },
    ],
  },
];

export const INITIAL_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'port-1',
    title: 'Draped Silhouette',
    category: 'Finished Creative Work',
    courseTag: 'Sculptural Couture Draping',
    date: 'November 2026',
    image: IMAGES.portfolioDraped,
    summary:
      'Bias-cut warm ivory silk crepe evening gown sculpted directly on the linen form with asymmetrical collarbone pleating and cascading hip drape.',
    materials: '100% Double-Faced Silk Crepe · Hand-rolled French seams',
    published: true,
  },
  {
    id: 'port-2',
    title: 'Textile Study',
    category: 'Textile Experiments',
    courseTag: 'Textile Manipulation & Craft',
    date: 'October 2026',
    image: IMAGES.portfolioTextile,
    summary:
      'Experimental surface study pairing deep burgundy lattice-smocked duchesse satin with raw-edged ecru Belgian linen and contrast charcoal basting.',
    materials: 'Silk Duchesse Satin · Unbleached Belgian Linen · Waxed Cotton Thread',
    published: true,
  },
  {
    id: 'port-3',
    title: 'Final Garment',
    category: 'Garment Construction',
    courseTag: 'Tailored Outerwear Construction',
    date: 'September 2026',
    image: IMAGES.portfolioFinal,
    summary:
      'Double-breasted burgundy wool-silk coat featuring hand-pad-stitched peak lapels, horn buttons, and fluid ivory wide-leg wool trousers.',
    materials: 'Italian Virgin Wool-Silk · Hymo Horsehair Canvas · Bemberg Lining',
    published: true,
  },
  {
    id: 'port-4',
    title: 'Atelier Croquis Series',
    category: 'Fashion Sketches',
    courseTag: 'Editorial Fashion Illustration',
    date: 'August 2026',
    image: IMAGES.illustration,
    summary:
      'Collection development studies rendered in charcoal ink and layered burgundy watercolor on 300gsm cold-press cotton paper.',
    materials: 'Sumi Charcoal Ink · Crimson Lake Gouache · Arches Cotton Paper',
    published: false,
  },
];

export const BADGES: AchievementBadge[] = [
  {
    id: 'badge-1',
    title: 'First Toile Cut',
    description: 'Completed your inaugural atelier lesson and muslin prep.',
    unlocked: true,
    earnedDate: 'Nov 18, 2026',
    icon: 'scissors',
  },
  {
    id: 'badge-2',
    title: 'Editorial Eye',
    description: 'Completed Editorial Fashion Illustration with full studio credit.',
    unlocked: true,
    earnedDate: 'Dec 02, 2026',
    icon: 'award',
  },
  {
    id: 'badge-3',
    title: 'Critique Distinction',
    description: 'Recognized for precision seam lines and garment proportion at VOGUE School of Fashion.',
    unlocked: true,
    earnedDate: 'Dec 08, 2026',
    icon: 'sparkles',
  },
  {
    id: 'badge-4',
    title: 'Master Pattern Cutter',
    description: 'Complete Pattern Making 101 and pass the foundations quiz.',
    unlocked: false,
    icon: 'layers',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    courseTitle: 'Editorial Fashion Illustration',
    studentName: 'Nahom M.',
    instructorName: 'Amara K.',
    completedDate: 'December 2, 2026',
    certificateCode: 'VOGUE-AT-2026-8419',
    hours: '2h 55m · Studio Distinction',
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    type: 'assignment',
    title: 'Assignment Due Friday',
    body: 'Pattern Making 101: "Create and photograph a basic bodice block" is due Dec 12 at 18:00.',
    timestamp: '25m ago',
    read: false,
    targetScreen: 'Assignment',
    targetId: 'assign-bodice-block',
  },
  {
    id: 'notif-2',
    type: 'feedback',
    title: 'Instructor Feedback from Amara K.',
    body: '“Good proportion and clean seam lines. Refine the waist shaping before the next submission.”',
    timestamp: '2h ago',
    read: false,
    targetScreen: 'Assignment',
    targetId: 'assign-bodice-block',
  },
  {
    id: 'notif-3',
    type: 'course',
    title: 'New Course Released: Tailored Outerwear',
    body: 'Explore hand-pad-stitched lapels and bespoke coatmaking with Amara K.',
    timestamp: 'Yesterday',
    read: false,
    targetScreen: 'CourseDetails',
    targetId: 'course-couture-tailoring',
  },
  {
    id: 'notif-4',
    type: 'completion',
    title: 'Certificate Issued · Studio Distinction',
    body: 'Your certificate for Editorial Fashion Illustration is ready in Achievements.',
    timestamp: 'Dec 2',
    read: true,
    targetScreen: 'Achievements',
  },
];
