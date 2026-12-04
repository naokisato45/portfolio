// Work history, newest first. Role titles, summaries, highlight bullets and
// metric labels live in public/locales/{en,ja}/translation.json under
// `experience`, matched by index. `metrics` holds only the language-neutral
// figures; their labels are translated at the same position.
export const experienceData = [
  {
    id: 'veritas',
    company: 'Veritas Digital',
    start: '2024-03',
    end: null,
    badge: 'current',
    metrics: ['35%', '40K+', '90%'],
    technologies: [
      'GPT-4o',
      'Azure OpenAI',
      'LangGraph',
      'MCP',
      'RAG',
      'BERT',
      'Apache Airflow',
      'Redis',
    ],
  },
  {
    id: 'infobridge',
    company: 'InfoBridge Solutions',
    start: '2020-05',
    end: '2024-02',
    badge: 'data',
    metrics: ['93%', '99.9%', '3'],
    technologies: [
      'Google Cloud',
      'Document AI',
      'BigQuery',
      'dbt',
      'Cloud Run',
      'GitHub Actions',
      'Python',
      'LLMs (Claude, GPT-4, Gemini)',
    ],
  },
  {
    id: 'nexcode',
    company: 'NexCode Japan',
    start: '2016-07',
    end: '2020-04',
    badge: 'backend',
    metrics: [],
    technologies: [
      'Node.js',
      'Go (Golang)',
      'React',
      'PostgreSQL',
      'GraphQL',
      'gRPC',
      'Kafka',
      'Kubernetes',
    ],
  },
];
