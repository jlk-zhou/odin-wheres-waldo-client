import { baseUrl } from "./baseUrl";

async function getFoundCharacter(illustrationId, characterId, coordinates) {
  try {
    const queries = new URLSearchParams(); 
    queries.append("x", coordinates.x); 
    queries.append("y", coordinates.y); 

    const response = await fetch(`${baseUrl}/illustrations/${illustrationId}/characters/${characterId}?${queries}`);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const records = await response.json();
    return records;
  } catch (error) {
    console.error(error.message);
  }
}

export default getFoundCharacter;