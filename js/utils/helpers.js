export function getCityImage(city) {
  return `https://picsum.photos/600/400?random=${encodeURIComponent(city)}`;
}