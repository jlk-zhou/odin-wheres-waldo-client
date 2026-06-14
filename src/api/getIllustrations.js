let memoizedData = null;

async function getIllustrations() {
  if (memoizedData) {
    return memoizedData;
  }

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  await delay(1000);
  const serverData = {
    records: [
      {
        id: 1,
        name: "robo",
      },
      {
        id: 2,
        name: "uni",
      },
      {
        id: 3,
        name: "conference",
      },
    ],
  };
  memoizedData = serverData; 
  return serverData; 
}

export default getIllustrations;
