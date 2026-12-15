// Shared Open Graph card. Every page that declares its own openGraph block
// replaces the root one, which silently dropped the generated image and left
// shared links with no preview. Import this into those blocks.
export const OG_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Rahul Muraleedharan — Full Stack Developer and Automation Specialist",
  },
];
