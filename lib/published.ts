export type Work = {
  id: string;
  title: string;
  year: string;
  dimensions: string;
  technique: string;
  material: string;
  price: string;
  concept?: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  sourceUrl: string;
  sourceLabel: string;
  paragraphs: string[];
  wide?: boolean;
};

export const ARTIST = "BJ Stern";

export const BIOGRAPHY = [
  "BJ Stern is a Detroit-based mixed media artist whose work explores memory, identity, grief, resilience, and the complexities of the female experience. Working primarily with thread, Stern creates large-scale portraits and figurative works that blur the boundaries between drawing, sculpture, and textile art. Through the repetitive act of stitching, she transforms personal narratives into visual meditations on healing, connection, and transformation.",
  "Influenced by artists such as Mickalene Thomas, Miriam Schapiro, and Frida Kahlo, Stern combines elements of portraiture and landscape to create emotionally charged works that invite viewers to reflect on their own experiences. Her distinctive use of red thread serves as both a material and symbolic language, representing relationships, vulnerability, loss, and the invisible ties that bind us together.",
  "Stern studied at Kendall College of Art and Design and is actively engaged in Detroit’s vibrant arts community. Her work has been exhibited internationally, including the 12th Open International Juried Art Competition in Venice, Italy, as well as regionally through exhibitions such as the Gilda Snowden Memorial Exhibition at the Scarab Club. Through her practice, Stern seeks to create spaces for reflection, empathy, and meaningful human connection.",
];

export const PROFILE = {
  livesAndWorks: "Detroit, United States of America",
  bornIn: "Detroit, United States of America",
  dateOfBirth: "16-05-1977",
  directoryName: "BJ Stern - Fine Artist",
  unit: "2-323",
  building: "Building 2",
  address: "1600 Clay Street, Detroit, MI 48211",
  place: "Russell Industrial Center",
  biographyUrl: "https://artelaguna.world/artist/bj-stern.80522/",
  image: "/images/profile.jpeg",
  imageWidth: 1320,
  imageHeight: 1745,
};

export const WORKS: Work[] = [
  {
    id: "self-portrait",
    title: "Self portrait",
    year: "2024",
    dimensions: "91.00 × 122.00 cm",
    technique: "Sewing/threading",
    material: "Canvas",
    price: "Not for sale",
    concept: "What Remains Unspoken",
    image: "/images/self-portrait.jpeg",
    imageWidth: 1320,
    imageHeight: 1732,
    alt: "Self portrait, 2024, sewing and threading on canvas, by BJ Stern",
    sourceUrl: "https://artelaguna.world/paintings/self-portrait.124682/",
    sourceLabel: "Arte Laguna World",
    paragraphs: [
      "This piece examines the tension between concealment and revelation through a fragmented portrait rendered in red thread. The face emerges from a field of densely stitched lines, while large portions of the figure remain absent, creating a visual dialogue between what is seen and what is withheld.",
      "The eye serves as the emotional center of the work—a witness, a memory keeper, and a point of connection between the subject and viewer. In contrast, the mouth appears partially obscured and intertwined with the surrounding thread, suggesting the difficulty of articulating grief, vulnerability, or deeply personal experience. The portrait exists in a state of becoming, constructed through individual stitches that simultaneously build and unravel the image.",
      "The red thread functions as both material and metaphor. It evokes blood, memory, attachment, and the invisible networks of emotion that shape identity. The stitched lines extend beyond the boundaries of the face, suggesting that human experience cannot be neatly contained within physical form. Instead, our histories, losses, and relationships continue outward, connecting us to others through unseen threads.",
      "By allowing areas of the composition to remain open and unresolved, the work invites viewers to participate in its completion. The empty spaces become sites for reflection, encouraging consideration of the emotions, memories, and stories that often remain unspoken.",
      "Ultimately, this piece explores how identity is formed not only by what we reveal, but also by what we carry in silence. It is a meditation on presence, absence, and the fragile connections that hold us together.",
    ],
  },
  {
    id: "scream",
    title: "Scream",
    year: "2024",
    dimensions: "91.00 × 122.00 cm",
    technique: "Sewing/threading",
    material: "Canvas",
    price: "Not for sale",
    image: "/images/scream.jpeg",
    imageWidth: 1130,
    imageHeight: 1531,
    alt: "Scream, 2024, sewing and threading on canvas, by BJ Stern",
    sourceUrl: "https://artelaguna.world/paintings/scream.124680/",
    sourceLabel: "Arte Laguna World",
    paragraphs: [
      "This work explores the body as a vessel of emotion and the moment when internal experience becomes impossible to contain. Constructed through stitched red thread, the portrait emerges from a network of fragmented lines that simultaneously build and unravel the image. The face appears suspended between formation and dissolution, reflecting the instability of memory, identity, and emotional expression.",
      "The open mouth suggests a scream, but the work is not solely about anguish. It is about release—the point at which grief, fear, anger, or longing can no longer remain hidden beneath the surface. The red thread functions as both material and metaphor, evoking blood, connection, vulnerability, and the invisible wounds carried within the body. Through the act of stitching, emotional experiences that are often difficult to articulate are given physical form.",
      "The fragmented construction of the portrait resists traditional representation. Rather than defining the figure through complete description, the work focuses on absence, interruption, and incompleteness. Areas of transparency and exposed structure invite viewers to participate in the image, filling gaps with their own experiences and emotional histories.",
      "The repetitive process of sewing transforms thread into a record of time, labor, and reflection. Each stitch becomes an act of both excavation and repair, acknowledging that healing does not erase damage but exists alongside it.",
      "Ultimately, this piece examines the human need to express what cannot remain silent. It is a portrait of vulnerability, resilience, and the profound tension between holding oneself together and allowing oneself to come apart.",
    ],
  },
  {
    id: "reclining-nude",
    title: "Reclining nude (2 panels)",
    year: "2024",
    dimensions: "304.80 × 91.44 cm",
    technique: "Threading",
    material: "Canvas",
    price: "Not for sale",
    image: "/images/reclining-nude.jpeg",
    imageWidth: 1318,
    imageHeight: 1319,
    alt: "Reclining nude (2 panels), 2024, threading on canvas, by BJ Stern",
    sourceUrl: "https://artelaguna.world/paintings/reclining-nude-2-panels/",
    sourceLabel: "Arte Laguna World",
    wide: true,
    paragraphs: [
      "This work explores the body as a vessel of memory, vulnerability, and transformation. Created through the layering of thread and paint, the figure exists in a state of emergence and fragmentation, revealing an interior landscape rather than a literal representation of the human form.",
      "The exposed red thread functions as both structure and metaphor, evoking bloodlines, emotional wounds, connection, and resilience. Areas of stitching reveal what lies beneath the surface, while painted passages obscure and conceal, creating a tension between revelation and disappearance. The body becomes a site where personal history, loss, and healing coexist.",
      "The labor-intensive process of stitching serves as an act of reconstruction. Each thread records a gesture of repair while simultaneously acknowledging fracture and impermanence. Rather than presenting the figure as complete, the work embraces vulnerability as an essential aspect of the human experience.",
      "Through the interplay of absence and presence, the piece invites viewers to reflect on their own hidden narratives and the invisible threads that connect memory, grief, endurance, and renewal. The work ultimately considers how we continue to carry and reconstruct ourselves through experiences that leave lasting marks upon both body and spirit.",
    ],
  },
];

export const BLOCK_MEMBERS_URL =
  "https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center";

export const SELF_SLUG = "bj-stern";
