import { baseUrl } from "./baseUrl";

async function getIllustrationDetails({ params }) {
  try {
    const illustrationResponse = await fetch(
      `${baseUrl}/illustrations/${params.illustrationId}`,
    );
    const illustration = await illustrationResponse.json();
    const resourceResponse = await fetch(illustration.resourceUrl);
    const resourceBlob = await resourceResponse.blob();

    const readResource = async () => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result); 
      reader.onerror = reject; 
      reader.readAsDataURL(resourceBlob);
    });
    const resource = await readResource(); 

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

    return { resource, characters, artist };
  } catch (error) {
    console.error(error.message);
  }
}

export default getIllustrationDetails;
