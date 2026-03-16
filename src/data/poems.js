export const poems = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: [
    "The Architect of Dawn", "Brass and Bone", "Midnight Monsoons", 
    "The Geometry of Us", "Ashes in the Guava Tree", "Steel Echoes",
    "Elegy for the Madras Wind", "Tea Stains and Typography", "The Arithmetic of Loss",
    "Vinyl Tides", "Whispers of the Banyan", "Traffic Light Sonnets",
    "The Glassblower's Breath", "Ink in the Estuary", "Jasmine in the Exhaust",
    "Algorithms of the Heart", "The Copper Vessel", "Silk Routines",
    "Neon Sutras", "The Last Monsoon"
  ][i],
  theme: [
    "Hope", "Resilience", "Nature", "Love", "Grief", "Urbanization",
    "Nostalgia", "Art", "Sorrow", "Change", "Nature", "Urban Life",
    "Creation", "Time", "Contrast", "Technology", "Memory", "Daily Life",
    "Modernity", "Endings"
  ][i],
  style: i % 3 === 0 ? "Free Verse" : i % 3 === 1 ? "Spoken Word" : "Sonnet",
  description: "A meticulously crafted piece exploring " + 
    ["hope", "resilience", "nature", "love", "grief", "urbanization", "nostalgia", "art", "sorrow", "change", "nature", "urban life", "creation", "time", "contrast", "technology", "memory", "daily life", "modernity", "endings"][i] +
    " through the unique lens of modern Indian life and the rhythmic cadence associated with VerseForge's signature style.",
  author: i % 2 === 0 ? "Kavya Ramesh" : "Arjun Krishnan",
  lines: [
    "The sun breaks like a yolk over the dusty skyline,",
    "We are the sudden rustle of silk in an empty room,",
    "And all the words we left unsaid",
    "Are gathering like rain in the hollows of my hands."
  ]
}));
