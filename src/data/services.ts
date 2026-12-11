export type ServiceSlug = "electricidad" | "remodelaciones" | "seguridad";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortDesc: string;
  homesDesc: string;
  businessDesc: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "electricidad",
    title: "Electricidad",
    shortDesc:
      "Instalaciones eléctricas, adecuación de redes, tableros, iluminación y mantenimiento preventivo o correctivo bajo criterios técnicos y de seguridad.",
    homesDesc:
      "Adecuaciones, tableros, iluminación, puntos eléctricos y mantenimiento seguro para viviendas.",
    businessDesc:
      "Redes eléctricas, cargas, tableros y soporte técnico para oficinas, locales y sedes empresariales.",
    whatsappMessage:
      "Hola Electroremodelaciones JD SAS, me gustaría cotizar un servicio de Electricidad.",
  },
  {
    slug: "remodelaciones",
    title: "Remodelaciones",
    shortDesc:
      "Soluciones de remodelación y adecuación para hogares y empresas en Bogotá y a nivel nacional.",
    homesDesc:
      "Renovación de baños, salas y viviendas completas con excelentes acabados.",
    businessDesc:
      "Adecuación de locales comerciales, oficinas y espacios corporativos listos para operar.",
    whatsappMessage:
      "Hola Electroremodelaciones JD SAS, me gustaría cotizar un proyecto de Remodelaciones.",
  },
  {
    slug: "seguridad",
    title: "Seguridad",
    shortDesc:
      "Implementación y adecuación de sistemas de seguridad electrónica y física para proteger personas, bienes y operaciones.",
    homesDesc:
      "Soluciones de seguridad electrónica y prevención para proteger a tu familia y tu hogar.",
    businessDesc:
      "Control, monitoreo y resguardo para locales, bodegas y sedes empresariales.",
    whatsappMessage:
      "Hola Electroremodelaciones JD SAS, me gustaría cotizar una solución de Seguridad.",
  },
];
