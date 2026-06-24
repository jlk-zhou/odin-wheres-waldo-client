import { baseUrl } from "./baseUrl";

async function getCharacters({ params }) {
  try {
    const queries = new URLSearchParams(); 
    queries.append("n", 3); 

    const response = await fetch(
      `${baseUrl}/illustrations/${params.illustrationId}/characters?${queries}`,
    );

    if (!response.ok) { 
      throw new Error(`Response status: ${response.status}`)
    }

    const result = await response.json(); 
    console.log(result); 
    return result; 
  } catch (error) {
    console.error(error.message);
  }
}

export default getCharacters;
