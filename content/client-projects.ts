import type { MediaAsset, Project } from "./projects";

type ClientPhoto = Pick<MediaAsset, "alt" | "width" | "height" | "focalPoint"> & {
  file: string;
  rightsApproved?: boolean;
};

type ClientGallery = Pick<Project, "slug" | "title" | "category" | "description" | "featured"> & {
  photos: [ClientPhoto, ...ClientPhoto[]];
};

const galleries: ClientGallery[] = [
  {
    slug: "the-raghu-dixit-project",
    title: "The Raghu Dixit Project",
    category: ["live-concerts"],
    description: "The Raghu Dixit Project photographed live by The Visual Kaarigar.",
    featured: true,
    photos: [
      { file: "stage-1.jpg", width: 1080, height: 1440, alt: "Raghu Dixit sings with an acoustic guitar under blue stage lights", focalPoint: { x: 50, y: 40 } },
      { file: "stage-2.jpg", width: 1080, height: 1440, alt: "Raghu Dixit sings into a microphone in a warm spotlight" },
      { file: "stage-3.jpg", width: 1080, height: 1440, alt: "Raghu Dixit performs with his guitar against a dark stage" },
    ],
  },
  {
    slug: "rajesh-krishnan",
    title: "Rajesh Krishnan",
    category: ["live-concerts"],
    description: "Portraits of playback singer Rajesh Krishnan performing live, photographed by The Visual Kaarigar.",
    featured: true,
    photos: [
      { file: "stage-1.jpg", width: 1080, height: 1440, alt: "Rajesh Krishnan sings into a handheld microphone under blue and purple lights", focalPoint: { x: 50, y: 38 } },
      { file: "stage-2.jpg", width: 1080, height: 1440, alt: "Rajesh Krishnan stands onstage holding a microphone" },
      { file: "stage-3.jpg", width: 1080, height: 1440, alt: "Rajesh Krishnan performs against a warm amber backdrop" },
    ],
  },
  {
    slug: "outdoor-couple-portraits",
    title: "Outdoor Couple Portraits",
    category: ["weddings"],
    description: "An outdoor portrait session with candid walks, close details, and quieter moments together.",
    featured: true,
    photos: [
      { file: "couple-portrait.webp", width: 1680, height: 1260, alt: "A couple in soft neutral clothing lean together against a pale wall", focalPoint: { x: 50, y: 38 } },
      { file: "walking-together.webp", width: 1680, height: 1260, alt: "The couple move hand in hand outdoors" },
      { file: "portrait-through-greenery.webp", width: 1260, height: 1680, alt: "The couple touch foreheads through soft foreground greenery" },
      { file: "shared-laughter.webp", width: 1260, height: 1680, alt: "A close portrait of the couple laughing together" },
      { file: "hands-and-fabric.webp", width: 1260, height: 1680, alt: "A detail of the couple holding hands" },
      { file: "playful-run.webp", width: 1260, height: 1680, alt: "The couple run hand in hand along an outdoor path" },
    ],
  },
  {
    slug: "celebration-in-song",
    title: "Celebration in Song",
    category: ["celebrations", "parties"],
    description: "Candid photographs from a gathering filled with singing, dancing, and shared reactions.",
    featured: true,
    photos: [
      { file: "group-cheering.webp", width: 1260, height: 1680, alt: "Guests cheer and throw their arms in the air at an indoor gathering", focalPoint: { x: 50, y: 30 } },
      { file: "singing-in-red.webp", width: 1260, height: 1680, alt: "A guest in red sings into a microphone" },
      { file: "dancing-together.webp", width: 1260, height: 1680, alt: "Two guests smile together in a warmly lit room" },
      { file: "sunglasses-portrait.webp", width: 1260, height: 1680, alt: "A smiling guest in sunglasses poses at the gathering" },
      { file: "crowd-moments.webp", width: 1260, height: 1680, alt: "A three-image sequence of guests singing and dancing" },
      { file: "dance-floor.webp", width: 1260, height: 1680, alt: "A guest smiles with arms outstretched on the dance floor" },
    ],
  },
  {
    slug: "portraits-in-ivory",
    title: "Portraits in Ivory",
    category: ["portraits"],
    description: "An outdoor portrait series with stone steps, ivory and gold fabric, and pink flowers.",
    featured: false,
    photos: [
      { file: "portrait-on-stone-steps.webp", width: 1260, height: 1680, alt: "A woman in an ivory and gold sari stands beside stone steps", focalPoint: { x: 50, y: 24 } },
      { file: "seated-portrait.webp", width: 1260, height: 1680, alt: "A woman rests an arm on a stone ledge beside pink flowers" },
      { file: "portrait-by-the-water.webp", width: 1261, height: 1680, alt: "An ivory-clad woman holds flowers above green water" },
      { file: "flowers-and-fabric.webp", width: 1261, height: 1680, alt: "A close-up of a brass bowl, pink flowers and ivory fabric" },
      { file: "flower-close-up.webp", width: 1261, height: 1680, alt: "A woman holds pale pink flowers near her face" },
      { file: "portrait-in-motion.webp", width: 1261, height: 1680, alt: "A woman lifts a hand as gold-edged fabric moves around her" },
    ],
  },
  {
    slug: "family-ceremony",
    title: "Family Ceremony",
    category: ["celebrations"],
    description: "Details of the flowers, the decorated cradle and the family gathered around the baby.",
    featured: false,
    photos: [
      { file: "garland-portrait.webp", width: 1260, height: 1680, alt: "A baby wearing a flower garland looks toward the camera", focalPoint: { x: 50, y: 30 } },
      { file: "decorated-cradle.webp", width: 1260, height: 1680, alt: "A baby lies in a cradle dressed with flowers" },
      { file: "family-member-at-ceremony.webp", width: 1260, height: 1680, alt: "A woman in a deep pink sari smiles at the gathering" },
      { file: "ceremony-moments.webp", width: 1260, height: 1680, alt: "Two photographs show the decorated cradle and family members nearby" },
      { file: "family-together.webp", width: 1260, height: 1680, alt: "A collage of family members interacting with the baby outdoors" },
    ],
  },
  {
    slug: "festival-after-dark",
    title: "Festival After Dark",
    category: ["live-concerts"],
    description: "Views from the stage and the crowd as an outdoor festival moves from dusk into lights, haze, and pyrotechnics.",
    featured: false,
    photos: [
      { file: "crowd-and-city-lights.webp", width: 1680, height: 1260, alt: "A performer raises an arm toward an outdoor crowd against the city skyline after dark", focalPoint: { x: 50, y: 52 } },
      { file: "dusk-from-the-decks.webp", width: 1680, height: 1260, alt: "A view from the decks over the festival crowd at dusk" },
      { file: "green-lasers.webp", width: 1680, height: 1260, alt: "Green laser lines sweep across the silhouetted audience" },
      { file: "orange-smoke.webp", width: 1680, height: 1260, alt: "Bright orange smoke columns frame the outdoor stage" },
      { file: "red-lasers-and-smoke.webp", width: 1680, height: 1260, alt: "Red laser beams and smoke spread over the stage" },
      { file: "pyrotechnics-and-crowd.webp", width: 1680, height: 1260, alt: "Silhouetted hands rise in front of flame effects at the stage" },
    ],
  },
  {
    slug: "family-portraits",
    title: "Family Portraits",
    category: ["celebrations", "baby-shoots"],
    description: "Quiet family portraits with soft light and close details of the baby being held.",
    featured: false,
    photos: [
      { file: "family-with-baby.webp", width: 1260, height: 1680, alt: "Two adults cradle a baby in soft natural light", focalPoint: { x: 50, y: 24 } },
      { file: "outdoor-baby-portrait.webp", width: 1260, height: 1680, alt: "An adult cradles a baby beside garden greenery" },
      { file: "small-hand-detail.webp", width: 1260, height: 1680, alt: "A close-up of the baby's hand and white clothing" },
      { file: "family-diptych.webp", width: 1260, height: 1680, alt: "Two framed photographs of the family with the baby" },
    ],
  },
  {
    slug: "open-air-live-set",
    title: "Open-Air Live Set",
    category: ["live-concerts"],
    description: "Low angles from the stage and views over the audience capture the energy of an outdoor live set.",
    featured: false,
    photos: [
      { file: "performers-under-stage-truss.webp", width: 1680, height: 1260, alt: "Two vocalists perform beneath a steel stage truss and blue lights", focalPoint: { x: 50, y: 48 } },
      { file: "performers-facing-crowd.webp", width: 1680, height: 1260, alt: "Two vocalists raise their arms toward the crowd at an outdoor show" },
      { file: "raised-microphone.webp", width: 1260, height: 1680, alt: "A vocalist in black and red raises a microphone above the stage" },
      { file: "backlit-vocalist.webp", width: 1260, height: 1680, alt: "A vocalist reaches upward in a bright wash of stage light" },
      { file: "blue-stage-light.webp", width: 1260, height: 1680, alt: "A vocalist sings beneath a wash of blue light" },
      { file: "views-from-the-stage.webp", width: 1260, height: 1680, alt: "Three photographs from the stage looking out toward the audience" },
    ],
  },
  {
    slug: "classical-music-on-stage",
    title: "Classical Music on Stage",
    category: ["live-concerts"],
    description: "Portraits of the musicians, details of the instruments, and wider views of the hall.",
    featured: false,
    photos: [
      { file: "flute-on-stage.webp", width: 1260, height: 1680, alt: "A flautist performs on a stage lit in warm amber and green", focalPoint: { x: 50, y: 35 } },
      { file: "seated-string-player.webp", width: 1260, height: 1680, alt: "A seated musician plays a string instrument against a blue stage backdrop" },
      { file: "musicians-in-ochre.webp", width: 1260, height: 1680, alt: "Two musicians in ochre clothing perform side by side" },
      { file: "percussion-on-stage.webp", width: 1260, height: 1680, alt: "A seated musician performs beside a stage microphone" },
      { file: "musicians-and-audience.webp", width: 1260, height: 1680, alt: "A photo sequence showing the performers and the audience in the hall" },
    ],
  },
  {
    slug: "the-yellow-diary-live",
    title: "The Yellow Diary Live",
    category: ["live-concerts"],
    description: "Stage portraits, wide lighting cues and crowd-facing angles from a live show.",
    featured: false,
    photos: [
      { file: "spotlit-guitarist.webp", width: 1260, height: 1680, alt: "A vocalist photographed from below beneath bright white spotlights", focalPoint: { x: 50, y: 33 } },
      { file: "yellow-diary-stage.webp", width: 1260, height: 1680, alt: "A performer stands beneath The Yellow Diary logo and purple stage lights" },
      { file: "blue-lit-duo.webp", width: 1260, height: 1680, alt: "Two performers share the stage under deep blue lighting" },
      { file: "smoke-and-spotlight.webp", width: 1260, height: 1680, alt: "A vocalist at the microphone appears in silhouette against lit stage haze" },
      { file: "green-beams.webp", width: 1260, height: 1680, alt: "A performer stretches both arms wide beneath green beams" },
    ],
  },
  {
    slug: "live-music-in-colour",
    title: "Live Music in Colour",
    category: ["live-concerts"],
    description: "A collection of performance photographs built around saturated stage light, close-ups and crowd reactions.",
    featured: false,
    photos: [
      { file: "magenta-vocals.webp", width: 1260, height: 1680, alt: "A vocalist wearing a purple drape sings into a microphone under pink stage lighting", focalPoint: { x: 49, y: 29 } },
      { file: "guitar-in-magenta.webp", width: 1260, height: 1680, alt: "A musician plays electric guitar in a wash of magenta light" },
      { file: "red-lit-audience.webp", width: 1260, height: 1680, alt: "A two-image composition of the audience and stage under red lighting" },
      { file: "purple-stage-portrait.webp", width: 1260, height: 1680, alt: "A guitarist sings at a microphone against a violet stage backdrop" },
      { file: "bassist-in-the-spotlight.webp", width: 1260, height: 1680, alt: "A bassist plays a pale electric instrument under pink light" },
    ],
  },
];

export const clientProjects: Project[] = galleries.map(({ photos, ...project }) => {
  const images: MediaAsset[] = photos.map(({ file, rightsApproved = false, ...photo }) => ({
    ...photo,
    id: `${project.slug}/${file}`,
    src: `/media/projects/${project.slug}/${file}`,
    kind: "image",
    placeholder: false,
    rightsApproved,
  }));
  const [coverImage, ...gallery] = images;

  return {
    ...project,
    id: project.slug,
    tags: [],
    published: true,
    coverImage,
    gallery,
    deliverables: [],
    mediaType: "photo",
  };
});
