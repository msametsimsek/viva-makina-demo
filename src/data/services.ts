import type { Service } from "../types/service";
export const services: readonly Service[] = [
  {
    id: "fason-imalat",
    title: "Fason İmalat",
    image: "service-1.webp",
    description:
      "İhtiyaç duyduğunuz parçaları ve imalat işlerini, proje kapsamına ve talep ettiğiniz ölçülere göre ele alıyoruz.",
    category: "metal",
  },
  {
    id: "kaynakli-imalat",
    title: "Kaynaklı İmalat",
    image: "service-2.webp",
    description:
      "Metal parçaların birleştirilmesi ve kaynaklı yapıların hazırlanması için işinize özel çözümler.",
    category: "steel",
  },
  {
    id: "bukum-isleri",
    title: "Büküm İşleri",
    image: "service-6.webp",
    description:
      "Parçanızın ölçülerini, malzemesini ve kullanım amacını birlikte değerlendirerek büküm talebinizi planlıyoruz.",
    category: "metal",
  },
  {
    id: "ozel-makine",
    title: "Özel Makine İmalatı",
    image: "service-4.webp",
    description:
      "Standart çözümlerin yeterli olmadığı işlerde, ihtiyacınıza göre şekillenen makine imalatı.",
    category: "custom",
  },
];
