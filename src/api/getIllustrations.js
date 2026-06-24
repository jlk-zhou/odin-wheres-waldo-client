import { baseUrl } from "./baseUrl";

let memoizedData = null;

async function getIllustrations() {
  try {
    if (memoizedData) {
      return memoizedData;
    }

    const response = await fetch(`${baseUrl}/illustrations`);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    memoizedData = result;
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

export default getIllustrations;
