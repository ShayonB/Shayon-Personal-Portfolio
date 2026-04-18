// RAG knowledge base — chunks of factual info about Shayon Biswas.
// Each entry is an independent retrievable chunk.

export const knowledgeChunks = [
  {
    id: 'bio',
    text: `Shayon Biswas is a sophomore at the University of Maryland, College Park (UMD) studying Computer Science. He is focused on AI engineering and machine learning, and builds projects at the intersection of full-stack development and intelligent systems. He is expected to graduate in May 2027.`,
  },
  {
    id: 'contact',
    text: `Shayon Biswas can be reached at shayonbiswas05@gmail.com. His GitHub is github.com/ShayonB and his LinkedIn is linkedin.com/in/shayonbiswas.`,
  },
  {
    id: 'skills-languages',
    text: `Shayon knows the following programming languages: Python, Java, JavaScript, HTML/CSS, OCaml, and C.`,
  },
  {
    id: 'skills-frameworks',
    text: `Shayon's frameworks and tools include React, Node.js, Firebase, scikit-learn, pandas, XGBoost, Streamlit, Git, and Zustand.`,
  },
  {
    id: 'skills-concepts',
    text: `Shayon's areas of expertise and interest include Machine Learning, Retrieval-Augmented Generation (RAG), Large Language Models (LLMs), Data Analysis, Full-Stack Development, and High-Performance Computing (HPC).`,
  },
  {
    id: 'project-terrapin',
    text: `TerrapinPlannerAI is Shayon's full-stack academic schedule builder for UMD students. It uses React, Node.js, Firebase, Zustand, and a locally-run Llama model via Ollama. It features a custom backtracking engine for conflict-free schedule generation, a RAG pipeline for intelligent course queries, Firebase Auth enforcing @terpmail.umd.edu domain, Firestore for persistence, and live integration with the UMD Testudo API and PlanetTerp professor ratings API. This project is completed.`,
  },
  {
    id: 'project-youtube',
    text: `YouTube Trend Predictor is a machine learning project Shayon is currently working on. It uses Python, pandas, and scikit-learn on Google Colab. The goal is to train a classifier on a ~6GB multi-year Kaggle dataset to predict whether a YouTube video will trend based on early upload metadata like title, tags, and upload time. The full pipeline includes EDA, feature engineering, model training, and evaluation. This project is currently in progress.`,
  },
  {
    id: 'project-income',
    text: `Income Classification ML Pipeline is a completed project by Shayon. It is an end-to-end machine learning pipeline using Python, scikit-learn, pandas, and matplotlib. He performed EDA on a Kaggle income dataset, engineered features, and trained and compared Logistic Regression, Random Forest, and Gradient Boosting classifiers. The best model was optimized via RandomizedSearchCV. The findings are documented in a 10-page technical report.`,
  },
  {
    id: 'project-political',
    text: `Political Survey EDA is a completed data analysis project by Shayon. It uses Python, pandas, and matplotlib to perform exploratory data analysis on a political survey dataset. The project identified demographic trends and produced annotated visualizations. A report is available as a PDF.`,
  },
  {
    id: 'research-overview',
    text: `Shayon conducted undergraduate research through UMD's FIRE (First-Year Innovation and Research Experience) program from 2024 to 2025. His research investigated how Arctic cyclone frequency affects sea ice melt and concentration. He also served as a Peer Learning Mentor (PLM) in the program, mentoring first-year students in research methods and data analysis.`,
  },
  {
    id: 'research-methods',
    text: `For his Arctic climate research, Shayon used CESM2 (compset G/GIAF) as the climate model, CICE6 as the sea ice model, and f19_g17 resolution (approximately 2-degree atmosphere and 1-degree ocean). Simulations were run on the Derecho supercomputer at NSF NCAR (doi:10.5065/qx9apg09). The study compared a storm-heavy year (1992) against a storm-light year (2004) and a climatological control run.`,
  },
  {
    id: 'research-finding',
    text: `The key finding of Shayon's Arctic research is that the 1992 storm-heavy year showed significantly greater sea ice melt and lower ice concentration compared to both the 2004 storm-light year and the climatological control run. This confirms that Arctic cyclone frequency substantially impacts sea ice dynamics through cyclone-driven mixing, wind stress, and heat fluxes.`,
  },
  {
    id: 'research-plm',
    text: `As a Peer Learning Mentor (PLM) in UMD's FIRE program, Shayon mentored first-year students in research methods, scientific communication, climate data interpretation, and data analysis workflows. He helped peers develop their own research questions within the FIRE curriculum.`,
  },
  {
    id: 'writing',
    text: `Shayon has written several technical reports and research papers: (1) A 10-page income classification ML report covering EDA, model selection, hyperparameter tuning, and results. (2) A political survey EDA report with demographic trend analysis and visualizations. (3) A FIRE program research paper on Arctic cyclone frequency and sea ice using CESM2/CICE6 simulations on the Derecho HPC system.`,
  },
  {
    id: 'education',
    text: `Shayon Biswas attends the University of Maryland, College Park, pursuing a Bachelor of Science in Computer Science. He is expected to graduate in May 2027. His coursework includes CMSC216 (Introduction to Computer Systems) in C, and CMSC330 (Organization of Programming Languages) in OCaml.`,
  },
  {
    id: 'coursework-cmsc216',
    text: `In CMSC216 at UMD, Shayon worked on systems programming in C including a shell implementation (shellac), a memory allocator, and assembly exercises. Projects were compiled with GCC using strict flags including -Wall, -Werror, -g, and -fstack-protector-all.`,
  },
  {
    id: 'coursework-cmsc330',
    text: `In CMSC330 at UMD, Shayon worked with OCaml implementing a SmallC interpreter (lexer, parser, evaluator pipeline), a database module, and a racetrack simulator using the Dune build system.`,
  },
  {
    id: 'projects',
    text: `Shayon has worked on a variety of projects, including: TerrapinPlannerAI, YouTube Trend Predictor, Income Classification ML Pipeline, Political Survey EDA.`,
  },
  {
    id: 'age',
    text: `Shayon is 20 years old.`,
  },
  {
    id: 'birth-date',
    text: `Shayon was born on November 9, 2005.`,
  },
  {
    id: 'birth-place',
    text: `Shayon was born in Bilaspur, Chhattisgarh, India.`,
  },
  {
    id: 'hobbies',
    text: `Shayon enjoys playing video games, playing basketball, working out, drinking coffee, hiking, watching movies, and spending time with friends and family.`,
  },
  {
    id: 'favorite-games',
    text: `Shayon's favorite video games include Minecraft, Valorant, Fortnite, Legend of Zelda BOTW/TOTK, and he loves Pokemon above all else.`,
  },
  {
    id: 'favorite-movies',
    text: `Shayon's favorite movies include Zootopia 1/2, Interstellar, Your Name, and the Spider-Man trilogy.`,
  },
  {
    id: 'favorite-shows',
    text: `Shayon's favorite shows include Stranger Things, Outer Banks, and YOU.`,
  },
  {
    id: 'favorite-anime',
    text: `Shayon's favorite anime include Demon Slayer, Jujutsu Kaisen, Attack on Titan, One Piece, Solo Leveling, Hunter x Hunter, and Frieren: Beyond Journey's End.`,
  },
  {
    id: 'favorite-drinks',
    text: `Shayon's favorite drinks include Coffee and Boba.`,
  },
  {
    id: 'favorite-food',
    text: `Shayon's favorite food is Butter Chicken.`,
  },
  {
    id: 'favorite-color',
    text: `Shayon's favorite color is Blue or Black.`,
  },
  {
    id: 'favorite-fruit',
    text: `Shayon's favorite fruit is Apple.`,
  },
  {
    id: 'favorite-season',
    text: `Shayon's favorite season is Fall.`,
  },
  {
    id: 'favorite-holiday',
    text: `Shayon's favorite holiday is Halloween.`,
  },
  {
    id: 'favorite-animal',
    text: `Shayon's favorite animal is a Dog.`,
  },
  {
    id: 'favorite-sport',
    text: `Shayon's favorite sport is Basketball.`,
  },
  {
    id: 'favorite-team',
    text: `Shayon's favorite team is the Golden State Warriors.`,
  }, 
  {
    id: 'pet',
    text: `Shayon has a pug named Cody.`,
  },
  {
    id: 'siblings',
    text: `Shayon has no siblings.`,
  },
]
