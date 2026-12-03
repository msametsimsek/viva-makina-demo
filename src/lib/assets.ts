import carousel1 from "../assets/images/carousel-1.webp";
import carousel2 from "../assets/images/carousel-2.webp";
import carousel3 from "../assets/images/carousel-3.webp";
import about from "../assets/images/about.webp";
import service1 from "../assets/images/service-1.webp";
import service2 from "../assets/images/service-2.webp";
import service4 from "../assets/images/service-4.webp";
import service6 from "../assets/images/service-6.webp";
const images: Record<string, string> = {
  "carousel-1.webp": carousel1,
  "carousel-2.webp": carousel2,
  "carousel-3.webp": carousel3,
  "about.webp": about,
  "service-1.webp": service1,
  "service-2.webp": service2,
  "service-4.webp": service4,
  "service-6.webp": service6,
};
export function asset(name: string): string {
  const value = images[name];
  if (!value) throw new Error(`Missing image asset: ${name}`);
  return value;
}
