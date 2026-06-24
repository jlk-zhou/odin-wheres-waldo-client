import { baseUrl } from "./baseUrl";

async function getRecords() {
  try {
    const params = new URLSearchParams(); 
    params.append("sortAscend", "true"); 
    params.append("n", 10); 

    const response = await fetch(`${baseUrl}/records?${params}`);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const records = await response.json();
    return records;
  } catch (error) {
    console.error(error.message);
  }
}

export default getRecords;