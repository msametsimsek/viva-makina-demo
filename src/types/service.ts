export interface Service {
  id: string;
  title: string;
  image: string;
  description: string;
  category: "metal" | "steel" | "pipe" | "custom";
}
