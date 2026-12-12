export type ProjectCategory = 'all' | 'machine-learning' | 'fullstack-algorithms';

export interface ProjectPipelineStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface PortfolioProject {
  id: 'healthcare' | 'agriculture' | 'sonar';
  indexLabel: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  summary: string;
  overview: string;
  githubUrl: string;
  liveDemoUrl?: string;
  technologies: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  pipelineStages: ProjectPipelineStage[];
  repoStructure: string[];
  disclaimer?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  skills: string[];
  relatedProjectIds: PortfolioProject['id'][];
}

export interface EducationEntry {
  period: string;
  year: string;
  institution: string;
  location: string;
  credential: string;
  score?: string;
  detail: string;
}

export interface CropOption {
  id: string;
  name: string;
  resourceCost: number;
  expectedYield: number;
  waterProfile: string;
}

export const PROFILE = {
  fullName: 'Phanith Chandu Mittapalli',
  shortName: 'Phanith Chandu',
  role: 'AI & Machine Learning Engineer',
  headline: 'Building interpretable machine learning pipelines and practical AI systems.',
  subheadline:
    'B.Tech Artificial Intelligence & Machine Learning student at Saveetha School of Engineering with a strong foundation in Python, TensorFlow, PyTorch, and full-stack software engineering. Seeking an AI/ML internship to ship measurable, explainable models.',
  summary:
    'Aspiring AI & ML Engineer currently pursuing a B.Tech in Artificial Intelligence and Machine Learning with a strong foundation in Python, TensorFlow, and PyTorch. Demonstrates technical proficiency in building end-to-end machine learning pipelines, data analysis, and full-stack development through hands-on project work. Committed to leveraging advanced model training and data visualization techniques to deliver impactful solutions in a professional AI/ML internship environment.',
  location: 'Vizianagaram, Andhra Pradesh, 535006',
  studyLocation: 'Chennai & Vizianagaram, India',
  email: 'mittapalli.phanithchandu86@gmail.com',
  phone: '+91 9391283067',
  website: 'https://phanithchandu.me',
  websiteLabel: 'phanithchandu.me',
  linkedin: 'https://www.linkedin.com/in/mittapalli-phanith-chandu-ab195a398/',
  linkedinLabel: 'linkedin.com/in/mittapalli-phanith-chandu-ab195a398',
  github: 'https://github.com/PhanithChandu',
  githubLabel: 'github.com/PhanithChandu',
  portraitPath: '/assets/aistudio/Phanith_ad97aeaf.png',
  resumePdfPath: '/assets/aistudio/PHANITH_CHANDU_MITTAPALLI_RESUME_dc6ce273.pdf',
};

export const HERO_HIGHLIGHTS = [
  {
    value: '3',
    label: 'End-to-End Repositories',
    detail: 'ML pipelines, explainability & full-stack optimization',
  },
  {
    value: '18+',
    label: 'Core Technologies',
    detail: 'Python, PyTorch, TensorFlow, Scikit-learn, React',
  },
  {
    value: '93.3%',
    label: '10th SSC · 86.4% 12th CBSE',
    detail: 'Consistent analytical and academic track record',
  },
  {
    value: '2028',
    label: 'B.Tech AI & ML',
    detail: 'Saveetha School of Engineering, Chennai',
  },
];

export const FOCUS_RIBBON_ITEMS = [
  'End-to-End ML Pipelines',
  'Model Interpretability (SHAP & LIME)',
  'Dynamic Programming & 0/1 Knapsack',
  'Leakage-Safe Preprocessing',
  'Full-Stack AI Applications',
  'Data Visualization & Subgroup Analysis',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'healthcare',
    indexLabel: '01',
    title: 'Healthcare Outcome Prediction',
    shortTitle: 'Healthcare Outcome Prediction',
    category: 'machine-learning',
    categoryLabel: 'Machine Learning · Interpretability',
    tagline: 'Leakage-safe disease progression regression with SHAP, LIME, and subgroup analysis.',
    summary:
      'End-to-end regression pipeline comparing ElasticNet, Gradient Boosting, and XGBoost on baseline patient measurements, paired with global/local explainability and demographic fairness checks.',
    overview:
      'Healthcare datasets routinely contain noisy measurements, heterogeneous feature scales, and missing values that make careless preprocessing prone to train/test leakage. This project benchmarks regularized linear and tree-ensemble regressors inside reproducible scikit-learn pipelines, then exposes global feature attribution (SHAP), single-patient explanations (LIME), and subgroup consistency metrics.',
    githubUrl: 'https://github.com/PhanithChandu/healthcare-outcome-prediction-',
    technologies: [
      'Python',
      'Scikit-learn',
      'XGBoost',
      'SHAP',
      'LIME',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Jupyter',
    ],
    metrics: [
      { label: 'Observations', value: '442', note: 'Baseline patient records' },
      { label: 'Models Benchmarked', value: '3', note: 'ElasticNet, GBM, XGBoost' },
      { label: 'Evaluation Suite', value: 'RMSE · MAE · R²', note: 'CV + hold-out test set' },
    ],
    highlights: [
      'Encapsulates median missing-value imputation and scaling inside scikit-learn Pipelines learned strictly on training folds to prevent data leakage.',
      'Benchmarks ElasticNet (L1 + L2 baseline) against Gradient Boosting and XGBoost Regressors using cross-validation and untouched hold-out test evaluation.',
      'Generates global feature impact summaries via SHAP and individual case-level explanations via LIME HTML reports.',
      'Audits error consistency across age-derived and sex-derived patient subgroups using RMSE, MAE, and R².',
    ],
    pipelineStages: [
      {
        step: '01',
        title: 'Leakage-Safe Preparation',
        detail: 'Loads 442 observations and 10 baseline features, wrapping median imputation inside training-only scikit-learn pipelines.',
      },
      {
        step: '02',
        title: 'Multi-Model Training',
        detail: 'Trains ElasticNet, Gradient Boosting, and XGBoost with fixed random seeds and cross-validated model selection.',
      },
      {
        step: '03',
        title: 'SHAP & LIME Explainability',
        detail: 'Produces global feature attributions (shap_summary.png) and local per-patient explanations (lime_explanation.html).',
      },
      {
        step: '04',
        title: 'Subgroup Consistency Audit',
        detail: 'Exports model_metrics.csv and subgroup_metrics.csv comparing performance across age and sex-derived cohorts.',
      },
    ],
    repoStructure: [
      'data/diabetes_progression.csv & data_dictionary.csv',
      'notebooks/01_healthcare_outcome_prediction.ipynb',
      'src/train.py — cross-validation & hold-out evaluation',
      'src/explain.py — SHAP summary & LIME local artifacts',
      'reports/ — model_metrics.csv, subgroup_metrics.csv & figures/',
    ],
    disclaimer:
      'Built on the benchmark scikit-learn diabetes dataset for educational machine-learning evaluation and interpretability research, not clinical diagnosis.',
  },
  {
    id: 'agriculture',
    indexLabel: '02',
    title: 'Smart Agriculture Optimizer',
    shortTitle: 'Smart Agriculture Optimizer',
    category: 'fullstack-algorithms',
    categoryLabel: 'Algorithms · Full-Stack AI',
    tagline: '0/1 Knapsack Dynamic Programming vs. Greedy crop allocation with Gemini AI insights.',
    summary:
      'Interactive full-stack web platform modeling farm resource allocation across land, water, and budget constraints—comparing Greedy heuristics against globally optimal Dynamic Programming with server-side AI explanations.',
    overview:
      'Smart Agriculture Optimizer translates the classic 0/1 Knapsack optimization problem into an interactive agronomic decision tool. Users compare fast O(n log n) Greedy value-to-weight heuristics side-by-side against guaranteed-optimal O(n × W) Dynamic Programming tables, while an Express.js backend securely invokes the Google Gemini API to explain exactly why the selected crop portfolios diverge.',
    githubUrl: 'https://github.com/PhanithChandu/Smart-Agriculture',
    liveDemoUrl: 'https://smart-agriculture-sigma.vercel.app/',
    technologies: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Motion',
      'Express.js',
      'Google Gemini API',
      'Dynamic Programming',
      'Vercel',
    ],
    metrics: [
      { label: 'Greedy Time', value: 'O(n log n)', note: 'Value-to-weight heuristic' },
      { label: 'DP Time', value: 'O(n × W)', note: 'Globally optimal 0/1 table' },
      { label: 'Deployment', value: 'Vercel', note: 'Live production web app' },
    ],
    highlights: [
      'Side-by-side execution of Greedy and Dynamic Programming solvers on identical crop resource constraints to expose heuristic gaps.',
      'Server-side Express.js API proxy integrating @google/genai so API credentials remain protected off the client.',
      'Interactive visualizations displaying chosen crop combinations, aggregate yield value, and exact resource utilization.',
      'Responsive React 19 + TypeScript + Tailwind CSS v4 frontend deployed cleanly via Vercel.',
    ],
    pipelineStages: [
      {
        step: '01',
        title: 'Constraint Modeling',
        detail: 'Encodes crop candidates with resource cost weights and expected yield values under bounded capacity W.',
      },
      {
        step: '02',
        title: 'Parallel Algorithm Runs',
        detail: 'Executes Greedy ratio sorting alongside a bottom-up 2D Dynamic Programming table to guarantee global optimality.',
      },
      {
        step: '03',
        title: 'Server-Side Gemini Proxy',
        detail: 'Express backend sends structured solver outputs to Google Gemini to explain trade-offs and optimal crop strategy.',
      },
      {
        step: '04',
        title: 'Interactive Web Delivery',
        detail: 'Renders comparative dashboards with Motion transitions and responsive layout hosted on Vercel.',
      },
    ],
    repoStructure: [
      'src/utils/ — Greedy and 0/1 Knapsack DP solver engines',
      'src/components/ — Comparison cards & visualization views',
      'src/pages/ — Optimizer workspace & explanation views',
      'server.ts — Express.js server-side Gemini API proxy',
      'Deployed live at smart-agriculture-sigma.vercel.app',
    ],
  },
  {
    id: 'sonar',
    indexLabel: '03',
    title: 'Rock vs. Mine Sonar Classification',
    shortTitle: 'Rock vs. Mine Prediction',
    category: 'machine-learning',
    categoryLabel: 'Binary Classification · Signal Processing',
    tagline: 'Logistic Regression classifier distinguishing underwater mines from rock formations.',
    summary:
      'Supervised binary classification pipeline analyzing 60-band sonar frequency returns with stratified train-test splitting, reproducible evaluation, and single-signal inference.',
    overview:
      'Underwater acoustic signals returned from metal naval mines exhibit subtle spectral differences compared to natural rock cylinders. This project processes 208 labeled sonar signatures (each spanning 60 frequency energy bands) through a stratified 90/10 Logistic Regression pipeline to deliver accurate, reproducible object classification.',
    githubUrl: 'https://github.com/PhanithChandu/Rock_vs_Mine_Prediction_using_Logistic-Regression',
    technologies: [
      'Python',
      'Scikit-learn',
      'Logistic Regression',
      'Pandas',
      'NumPy',
      'Stratified Splitting',
    ],
    metrics: [
      { label: 'Sonar Samples', value: '208', note: 'Labeled Rock (R) & Mine (M)' },
      { label: 'Signal Features', value: '60', note: 'Frequency energy bands' },
      { label: 'Train / Test Split', value: '90 / 10', note: 'Stratified (random_state=1)' },
    ],
    highlights: [
      'Processes 60 numerical sonar reflection features per observation from sonar_data.csv using Pandas and NumPy.',
      'Applies stratified 90/10 train-test splitting (stratify=Y, random_state=1) to preserve Rock vs. Mine class distribution.',
      'Evaluates both training and unseen test accuracy with scikit-learn accuracy_score to inspect generalization.',
      'Includes a live predictive inference routine accepting new 60-feature sonar vectors for immediate Rock or Mine classification.',
    ],
    pipelineStages: [
      {
        step: '01',
        title: 'Sonar Data Ingestion',
        detail: 'Loads 208 records from sonar_data.csv and separates 60 spectral feature columns (X) from Rock/Mine labels (Y).',
      },
      {
        step: '02',
        title: 'Stratified Splitting',
        detail: 'Partitions 90% training and 10% hold-out test data with stratify=Y to prevent class imbalance distortion.',
      },
      {
        step: '03',
        title: 'Logistic Regression Fit',
        detail: 'Trains a linear decision boundary via scikit-learn LogisticRegression optimized for binary separation.',
      },
      {
        step: '04',
        title: 'Evaluation & Inference',
        detail: 'Verifies train/test accuracy scores and classifies incoming reshaped NumPy sonar signal arrays.',
      },
    ],
    repoStructure: [
      'sonar_data.csv — 208 rows × 60 sonar energy features + label',
      'Notebook / script — preprocessing, stratified split & model fit',
      'Evaluation module — training & test accuracy_score reporting',
      'Prediction routine — real-time Rock (R) vs. Mine (M) classifier',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages for algorithmic problem-solving, systems foundations, and full-stack AI tools.',
    skills: ['Python', 'C/C++', 'Java', 'TypeScript'],
    relatedProjectIds: ['healthcare', 'agriculture', 'sonar'],
  },
  {
    index: '02',
    title: 'Machine Learning & Deep Learning',
    description: 'Model architecture, gradient boosting, regularized baselines, neural frameworks, and explainability.',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'XGBoost', 'Machine Learning', 'Model Training', 'SHAP & LIME'],
    relatedProjectIds: ['healthcare', 'sonar'],
  },
  {
    index: '03',
    title: 'Data Science & Visualization',
    description: 'Exploratory analysis, statistical diagnostics, leakage-safe preprocessing, and clear visual reporting.',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Analysis', 'Data Visualization'],
    relatedProjectIds: ['healthcare', 'sonar'],
  },
  {
    index: '04',
    title: 'Engineering & Deployment',
    description: 'Version control, containerization, server-side API proxies, and production web interfaces.',
    skills: ['Git', 'GitHub', 'Docker', 'React', 'Express.js', 'Vercel'],
    relatedProjectIds: ['agriculture', 'healthcare'],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: '2024 – 2028',
    year: '2028',
    institution: 'Saveetha School of Engineering',
    location: 'Chennai, Tamil Nadu',
    credential: 'B.Tech, Artificial Intelligence & Machine Learning',
    detail:
      'Currently pursuing undergraduate studies focused on machine learning methodologies, statistical modeling, deep learning frameworks, and applied software engineering.',
  },
  {
    period: '2022 – 2024',
    year: '2024',
    institution: 'Sri Chaitanya Vidyaniketan',
    location: 'Visakhapatnam, Andhra Pradesh',
    credential: '12th Grade (CBSE)',
    score: '86.4%',
    detail:
      'Completed senior secondary education with a strong foundation in mathematics, physics, and analytical problem-solving.',
  },
  {
    period: '2022',
    year: '2022',
    institution: 'Sri Chaitanya',
    location: 'Vizianagaram, Andhra Pradesh',
    credential: '10th Grade (SSC)',
    score: '93.3%',
    detail:
      'Graduated secondary school with distinction across core sciences and quantitative coursework.',
  },
];

export const DEMO_CROPS: CropOption[] = [
  { id: 'saffron', name: 'Saffron', resourceCost: 6, expectedYield: 37, waterProfile: 'Low' },
  { id: 'turmeric', name: 'Organic Turmeric', resourceCost: 5, expectedYield: 30, waterProfile: 'Moderate' },
  { id: 'basmati', name: 'Basmati Rice', resourceCost: 5, expectedYield: 29, waterProfile: 'High' },
  { id: 'millet', name: 'Finger Millet', resourceCost: 3, expectedYield: 16, waterProfile: 'Low' },
  { id: 'cotton', name: 'Drip Cotton', resourceCost: 4, expectedYield: 18, waterProfile: 'Moderate' },
  { id: 'corn', name: 'Sweet Corn', resourceCost: 2, expectedYield: 8, waterProfile: 'Moderate' },
];
