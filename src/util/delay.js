/**
 * Pauses the running of code for a duration. 
 * 
 * @param {number} ms - The delay duration.
 * @returns {Promise} A Promise that resolves after set duration. 
 */

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default delay;
