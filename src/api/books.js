/* template api from open library
https://openlibrary.org/search.json?q=dune&limit=2
*/

/* template js fetch and await

async function getUserData(url) {
  try {
    // 1. Wait for the network request headers/status to resolve
    const response = await fetch(url);

    // 2. Manually check for HTTP errors (e.g., 404 or 500)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 3. Wait for the response body to parse as JSON
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}
*/

const url = "https://openlibrary.org/search.json";

// 200 successful response
// 422 error response

/* get the info from api
what i learned: 
 - 'async' marks a function so it always returns a Promise and can use 
    await inside it to pause that function until an operation finishes without freezing the rest of the program
 - 'export' allows this function to be used in other files
*/
export async function searchBooks(query) {
    // making the '?q='  and '&limit' query string for the url
}