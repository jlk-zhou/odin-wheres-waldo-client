async function getIllustrations() {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  await delay(1000);
  const characters = [
    {
      id: 1,
      name: "Kaonashi",
    },
    {
      id: 2,
      name: "Simpson",
    },
    {
      id: 3,
      name: "Goku",
    },
  ];
  return characters;
}

export default getIllustrations;
