export default function formatMs(ms) {
  return new Date(ms).toISOString().slice(14, 22).replace(".", ":");
}
