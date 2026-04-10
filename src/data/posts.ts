import { Post } from '../types/blog';

export const posts: Post[] = [
  {
    id: '1',
    title: 'The Future of Quantum Computing in Material Science',
    excerpt: 'Exploring how quantum algorithms are revolutionizing the way we discover new materials for energy storage.',
    content: `
      <h2>Introduction</h2>
      <p>Quantum computing represents a paradigm shift in computational power. Unlike classical bits, qubits can exist in multiple states simultaneously, allowing for the simulation of complex molecular interactions that were previously impossible.</p>
      
      <h2>The Challenge of Material Discovery</h2>
      <p>Traditional material discovery is a slow, trial-and-error process. It can take decades to move from a theoretical concept to a commercial product. Quantum computers can simulate the electronic structure of molecules with high precision, significantly accelerating this timeline.</p>
      
      <blockquote>
        "Quantum computing is not just about faster computers; it's about solving problems that were fundamentally unsolvable."
      </blockquote>
      
      <h2>Recent Breakthroughs</h2>
      <p>Researchers at the Institute of Advanced Materials recently demonstrated a quantum algorithm that predicted the properties of a new class of superconductors with 99% accuracy. This discovery could lead to more efficient power grids and faster transportation systems.</p>
      
      <h2>Conclusion</h2>
      <p>While we are still in the early stages of the quantum era, the potential for material science is boundless. As quantum hardware continues to improve, we can expect a surge in the discovery of materials that will define the 21st century.</p>
    `,
    author: 'Dr. Elena Vance',
    date: '2024-03-15',
    category: 'Quantum Physics',
    tags: ['Quantum', 'Material Science', 'Computing'],
    imageUrl: 'https://picsum.photos/seed/quantum/1200/600',
    readTime: '8 min read'
  },
  {
    id: '2',
    title: 'Sustainable Urban Planning: A Data-Driven Approach',
    excerpt: 'How big data and AI are helping city planners create more livable and environmentally friendly urban environments.',
    content: `
      <h2>The Urbanization Challenge</h2>
      <p>By 2050, it is estimated that 68% of the world's population will live in urban areas. This rapid urbanization poses significant challenges for infrastructure, energy consumption, and public health.</p>
      
      <h2>Leveraging Big Data</h2>
      <p>Modern cities generate vast amounts of data—from traffic sensors to energy meters. By analyzing this data, planners can identify inefficiencies and optimize resource allocation.</p>
      
      <h2>AI in Action</h2>
      <p>AI models are being used to predict traffic patterns, optimize waste collection routes, and even design buildings that maximize natural light and ventilation, reducing the need for artificial cooling.</p>
      
      <h2>Case Study: Copenhagen</h2>
      <p>Copenhagen has successfully integrated data-driven strategies to become one of the most sustainable cities in the world. Their smart grid system has reduced carbon emissions by 25% over the last decade.</p>
    `,
    author: 'Prof. Marcus Thorne',
    date: '2024-03-10',
    category: 'Urban Studies',
    tags: ['Sustainability', 'AI', 'Urban Planning'],
    imageUrl: 'https://picsum.photos/seed/city/1200/600',
    readTime: '6 min read'
  },
  {
    id: '3',
    title: 'The Ethics of Synthetic Biology',
    excerpt: 'As we gain the ability to engineer life, we must confront the profound ethical questions that arise from our new capabilities.',
    content: `
      <h2>Engineering Life</h2>
      <p>Synthetic biology allows us to design and construct new biological parts, devices, and systems. This technology has the potential to cure diseases, create sustainable fuels, and even restore extinct species.</p>
      
      <h2>The Ethical Dilemma</h2>
      <p>With great power comes great responsibility. The ability to "play God" raises questions about the definition of life, the potential for unintended consequences, and the risk of bioweapons.</p>
      
      <h2>Regulatory Frameworks</h2>
      <p>Current regulations are struggling to keep pace with the rapid development of synthetic biology. We need international cooperation to establish ethical guidelines that promote innovation while ensuring safety.</p>
    `,
    author: 'Dr. Sarah Jenkins',
    date: '2024-03-05',
    category: 'Bioethics',
    tags: ['Biology', 'Ethics', 'Science'],
    imageUrl: 'https://picsum.photos/seed/biology/1200/600',
    readTime: '10 min read'
  }
];
