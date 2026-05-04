const { initDb, db } = require('./db');

const templates = [
  {
    name: 'Startup Landing',
    description: 'A modern landing page for startups with product highlights and customer testimonials.',
    thumbnail_url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    category: 'Landing Page'
  },
  {
    name: 'Dashboard Pro',
    description: 'A sleek admin dashboard template with analytics cards and data visualization.',
    thumbnail_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    category: 'Dashboard'
  },
  {
    name: 'E-commerce Store',
    description: 'An online shop template with product grids, featured products, and clean UI.',
    thumbnail_url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    category: 'E-commerce'
  },
  {
    name: 'Agency Portfolio',
    description: 'A creative portfolio design for agencies and freelancers with project showcases.',
    thumbnail_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    category: 'Portfolio'
  },
  {
    name: 'Blog Minimal',
    description: 'A clean blog layout optimized for readability and fast content publishing.',
    thumbnail_url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
    category: 'Blog'
  }
];

async function seed() {
  await initDb();
  const count = await db('templates').count('id as count').first();
  if (Number(count.count) === 0) {
    await db('templates').insert(templates);
    console.log('Seeded templates.');
  } else {
    console.log('Templates already seeded.');
  }
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
