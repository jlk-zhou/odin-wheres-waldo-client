import { baseUrl } from "./baseUrl";

async function getIllustrationDetails({ params }) {
  try {
    const queries = new URLSearchParams();
    queries.append("n", 3);

    const charactersResponse = await fetch(
      `${baseUrl}/illustrations/${params.illustrationId}/characters?${queries}`,
    );

    if (!charactersResponse.ok) {
      throw new Error(`Response status: ${charactersResponse.status}`);
    }

    const characters = await charactersResponse.json();

    const artistResponse = await fetch(
      `${baseUrl}/illustrations/${params.illustrationId}/artist`,
    );

    if (!artistResponse.ok) {
      throw new Error(`Response status: ${artistResponse.status}`);
    }

    const artist = await artistResponse.json();

    return { characters, artist };
  } catch (error) {
    console.error(error.message);
  }
}

export default getIllustrationDetails;
