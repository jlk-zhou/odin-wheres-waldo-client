async function createMockRequest(duration, data) {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  await delay(duration);
  return data;
}

export default createMockRequest;
