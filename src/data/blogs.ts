export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  body: string[];
}

/** Blog posts. Each one is prerendered to /blogs/<slug>.html. */
export const posts: BlogPost[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started with the Template',
    description: 'Install, run the dev server and build a prerendered static site in minutes.',
    date: '2026-12-01',
    author: 'Webpack Templet',
    body: [
      'Clone the repository and run npm install. Start the dev server with npm start.',
      'Run npm run build to create dist/: every route is rendered to static HTML and hydrated in the browser.'
    ]
  },
  {
    slug: 'seo-and-social-images',
    title: 'SEO and Social Images',
    description:
      'Per-page meta tags, Open Graph, Twitter cards and generated 1200x630 share images.',
    date: '2026-12-05',
    author: 'Webpack Templet',
    body: [
      'Call <Seo /> in a page with a title and description. The build writes them into the HTML.',
      'Pages without an image get a share image generated from their title and description.'
    ]
  },
  {
    slug: 'dynamic-routes',
    title: 'Prerendering Dynamic Routes',
    description:
      'List the slugs of a dynamic route in handle.prerender to turn each one into a static page.',
    date: '2026-12-10',
    author: 'Webpack Templet',
    body: [
      'A route such as /blogs/:slug has no fixed URL, so the build cannot guess its pages.',
      'Add handle: { prerender: () => [{ slug: "hello" }] } to the route to list them.'
    ]
  }
];

export const getPost = (slug?: string) => posts.find((post) => post.slug === slug);
