// Servicios de Prevención HS: los usa la sección de servicios y los datos estructurados para Google.
import { Shield, Microscope, GraduationCap, FileText, Building, CheckCircle } from "lucide-react"

export const services = [
  {
    id: "realizacion_estudios",
    title: "Realización de Estudios",
    icon: Microscope,
    description: "Estudios técnicos especializados según normativas vigentes",
    content: {
      title: "Realización de Estudios",
      items: [
        "Estudios de carga de fuego, según Decreto 351/79",
        "Estudios de iluminación, según Resolución SRT 84/2012",
        "Estudios de ruido, según Resolución SRT 85/2012",
        "Estudios de estrés térmico, según Resolución SRT 30/23",
        "Estudios de puesta a tierra, según Resolución SRT 900/2015",
        "Estudios de ergonomía, según Resolución SRT 886/2015",
      ],
    },
  },
  {
    id: "relevamientos_generales",
    title: "Relevamientos Generales",
    icon: Shield,
    description: "Servicios integrales de higiene y seguridad laboral",
    content: {
      title: "Relevamientos Generales",
      items: [
        "Servicio de Higiene y Seguridad acorde a RES SRT 905/2015",
        "Procedimientos de trabajo seguro",
        "Relevamientos de equipos de protección personal",
        "Presentación ante ART de Relevamiento General de Riesgos Laborales (RGRL)",
        "Presentación ante ART de Relevamiento de Agentes de Riesgos (RAR)",
      ],
    },
  },
  {
    id: "respuesta_emergencias",
    title: "Respuesta a Emergencias",
    icon: FileText,
    description: "Planes y protocolos de emergencia y evacuación",
    content: {
      title: "Respuesta a Emergencias",
      items: [
        "Elaboración de Planos de evacuación",
        "Elaboración de protocolos de evacuación y actuación en caso de emergencias",
        "Capacitación de brigadistas y simulacros de emergencias",
      ],
    },
  },
  {
    id: "capacitaciones",
    title: "Capacitaciones",
    icon: GraduationCap,
    description: "Programas de formación y capacitación especializada",
    content: {
      title: "Capacitaciones",
      items: [
        "Plan de capacitación anual con temas básicos y específicos según actividad",
        "Capacitaciones en modalidad online o presencial",
      ],
    },
  },
  {
    id: "sistema_autoproteccion",
    title: "Sistema de Autoprotección",
    icon: Shield,
    description: "Sistemas integrales de autoprotección y defensa civil",
    content: {
      title: "Sistema de Autoprotección",
      items: [
        "Confección de informe del Sistema de Autoprotección Ley 5920/17 CABA y presentación ante Defensa Civil (plataforma TAT)",
        "Confección de simulacros virtuales de incendio y evacuación",
        "Elaboración de planos de evacuación según Ley de Autoprotección",
      ],
    },
  },
  {
    id: "construccion",
    title: "Construcción",
    icon: Building,
    description: "Gestión de seguridad en obras y construcción",
    content: {
      title: "Construcción",
      items: [
        "Gestión de seguridad acorde a Dec. 911/96",
        "Confección y presentación en ART de programas de Seguridad y Avisos de Obra (Res. 51/97, 35/98 y 319/99)",
        "Confección de análisis de tarea segura y permisos para trabajos especiales",
      ],
    },
  },
  {
    id: "asesoramiento_iso",
    title: "Asesoramiento Normas ISO",
    icon: CheckCircle,
    description: "Implementación y asesoramiento en normas ISO",
    content: {
      title: "Asesoramiento Normas ISO",
      items: [
        "ISO 9001:2015 Sistemas de gestión de calidad",
        "ISO 45001:2018 Sistemas de gestión de la seguridad y salud en el trabajo",
        "ISO 19011:2018 Directrices para la auditoría de sistemas de gestión",
      ],
    },
  },
]
