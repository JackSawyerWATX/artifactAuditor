const collection = {
  101: {
    title: "Ark of the Covanant",
    category: "Ceremonial",
    curator: {
      id: 201,
      name: "Dr. Henry Jones Jr.",
    },
    locations: [
      { gallery: "Hall A", year: 1936 },
      { gallery: "Hall C", year: 1938 },
    ],
    tags: ["gold", "egypt"],
    onDisplay: true,
  },
  102: {
    title: "Holy Grail",
    category: "Inscription",
    curator: {
      id: 202,
      name: "Dr. Henry Jones, Sr.",
    },
    locations: [{ gallery: "Archive Wing", year: 1939 }],
    tags: ["bronze", "writing"],
    onDisplay: false,
  },
};

console.log(collection[101].title)
console.log(collection[101].curator.name)

function getArtifactTitle(id) {
  const artifact = collection[id]
  return artifact ? artifact.title : "Artifact not found";
}

console.log(getArtifactTitle(102));

function addTag(id, tag) {
  const artifact = collection[id];
  if (artifact && !artifact.tags.includes(tag)) {
    artifact.tags.push(tag);
  }
}

addTag(101, "royal");
console.log(collection[101].tags);

function moveArtifact(id, gallery, year) {
  const artifact = collection[id];
  if (artifact) {
    artifact.locations.push({ gallery, year });
  }
}

moveArtifact(102, "Hall B", 1941);
console.log(collection[102].locations);

function toggleDisplayStatus(id) {
  const artifact = collection[id];
  if (artifact) {
    artifact.onDisplay = !artifact.onDisplay;
  }
}

console.log(collection[102].onDisplay)
toggleDisplayStatus(102)
console.log(collection[102].onDisplay)

function updateCurator(id, name) {
  const artifact = collection[id];
  if (artifact) {
    artifact.curator.name = name;
  }
}

updateCurator(101, "Marcus Brody")
console.log(collection[101].curator.name)

function buildSummary(id) {
  const artifact = collection[id];
  if(!artifact) {
    return "Artifact not found";
  }
  const currentLocation = artifact.locations[artifact.locations.length - 1];

  return `${artifact.title}
  Category: ${artifact.category}
  Curator: ${artifact.curator.name}
  Current Gallery: ${currentLocation.gallery}
  On Display: ${artifact.onDisplay}`;
}

console.log(buildSummary(101))

