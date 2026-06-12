async function getIllustrations() {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  await delay(3000); 
  return [
    {
      id: 1, 
      name: "robo"
    }, 
    {
      id: 2, 
      name: "uni"
    }, 
    {
      id: 3, 
      name: "conference"
    }
  ]
}

export default getIllustrations; 