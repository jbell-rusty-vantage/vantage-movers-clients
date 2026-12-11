import { draft } from "./draft";
import type { EditorialEntry } from "./types";

export const locationEntries: EditorialEntry[] = [
  draft("en", {
    id: "wisconsin", kind: "state", path: "/locations/wisconsin-movers",
    navLabel: "Wisconsin", title: "Getting ready for your move to Wisconsin",
    description: "Plan the delivery address, prepare your paperwork and use official new-resident resources. Start with a practical guide, then confirm arrangements for your own route.",
    sourceIds: ["wisconsin-new-residents", "fmcsa-checklist"], relatedIds: ["madison-wisconsin", "long-distance-moving", "packing-services", "before-the-inventory-call"],
    sections: [
      { heading: "Prepare for the address, not just the state", paragraphs: ["The useful delivery details are the ones at your actual building: who can let the crew in, where unloading can be discussed, and when the receiving area is available. Ask the property manager about stairs, elevators, loading access and any reservation. Send those answers with the inventory to your coordinator.", "This is a Wisconsin preparation guide. Its presence in the directory does not confirm carrier availability, an intrastate service or a Vantage office in Wisconsin. Confirm your origin, destination, requested services and dates in your own quote conversation."] },
      { heading: "Use Wisconsin's official new-resident instructions", paragraphs: ["Wisconsin DOT's new-resident page links to driver license or ID information and vehicle title and plate instructions. Use the state page to check which process applies to you, the documents required and the current timing. Keep those tasks separate from the household shipment; this guide does not determine your residency or eligibility.", "Gather your existing identification and vehicle records where you can reach them during travel. Check the official instructions before making an appointment or sending documents. The state page also offers Spanish information."], sourceIds: ["wisconsin-new-residents"] },
      { heading: "Choose a useful planning path", paragraphs: ["For an interstate shipment, the long-distance guide helps you prepare the information behind an estimate. The packing guide helps separate what you will pack from work you want a provider to review. Use one room-by-room inventory for both conversations so changes do not get lost."], bullets: ["Long-distance moving: inventory, dates, access and written comparisons.", "Packing services: materials, tasks and carrier-specific instructions.", "Madison guide: building access, campus-area move-out information and a first-week plan."] },
      { heading: "Leave room for the day of arrival", paragraphs: ["Confirm who will receive the shipment if you arrive separately. Keep keys, personal documents, essential medication and the agreement with you. Ask your coordinator and carrier how to communicate a change in the destination or access plan, and save the answer with their contact details."], sourceIds: ["fmcsa-checklist"] },
    ],
  }),
  draft("es", {
    id: "wisconsin", kind: "state", path: "/es/destinos/wisconsin",
    navLabel: "Wisconsin", title: "Prepárese para mudarse a Wisconsin",
    description: "Revise el domicilio de entrega, prepare documentos y consulte recursos oficiales para nuevos residentes. Confirme después los acuerdos de su propia ruta.",
    sourceIds: ["wisconsin-new-residents", "fmcsa-checklist"], relatedIds: ["madison-wisconsin", "long-distance-moving", "packing-services", "before-the-inventory-call"],
    sections: [
      { heading: "Prepare el domicilio concreto, no solo el estado", paragraphs: ["Los detalles útiles de entrega son los de su edificio: quién abrirá, dónde puede acordarse la descarga y cuándo está disponible la zona de recepción. Pregunte por escaleras, ascensores, acceso de carga y reservas. Envíe esas respuestas al coordinador junto con el inventario.", "Esta es una guía de preparación para Wisconsin. Su presencia en el directorio no confirma disponibilidad de transportista, servicio dentro del estado ni una oficina de Vantage en Wisconsin. Confirme origen, destino, servicios y fechas al hablar de su cotización."] },
      { heading: "Consulte las instrucciones oficiales para nuevos residentes", paragraphs: ["La página de Wisconsin DOT para nuevos residentes enlaza información sobre licencia o identificación y trámites de título y placas del vehículo. Consulte allí qué proceso le corresponde, qué documentos necesita y los plazos vigentes. Separe esos trámites del envío del hogar; esta guía no determina residencia ni elegibilidad.", "Guarde identificación y documentos del vehículo donde pueda acceder durante el viaje. Revise las instrucciones antes de pedir cita o enviar documentos. La página estatal también ofrece información en español."], sourceIds: ["wisconsin-new-residents"] },
      { heading: "Elija la guía que le ayude a avanzar", paragraphs: ["Para un envío interestatal, la guía de larga distancia ayuda a preparar los datos del presupuesto. La de embalaje permite separar lo que hará usted del trabajo que debe revisar un proveedor. Use el mismo inventario por habitación para ambas conversaciones y manténgalo actualizado."], bullets: ["Larga distancia: inventario, fechas, acceso y comparación escrita.", "Embalaje: materiales, tareas e instrucciones del transportista.", "Madison: acceso al edificio, salida de estudiantes cerca del campus y preparación de la primera semana."] },
      { heading: "Prepare también el día de llegada", paragraphs: ["Confirme quién recibirá el envío si usted llega por separado. Lleve consigo llaves, documentos, medicamentos esenciales y el acuerdo. Pregunte al coordinador y al transportista cómo comunicar cambios de destino o acceso, y guarde la respuesta con sus contactos."], sourceIds: ["fmcsa-checklist"] },
    ],
  }),
  draft("en", {
    id: "madison-wisconsin", kind: "city", path: "/locations/wisconsin-movers/madison",
    navLabel: "Madison, Wisconsin", title: "Getting ready to move to Madison, Wisconsin",
    description: "Start with the delivery entrance and your building's rules. Then plan for campus-area turnover, state paperwork and a manageable first week in Madison.",
    sourceIds: ["madison-student-move", "wisconsin-new-residents", "madison-lakeway", "madison-washington-manor"],
    relatedIds: ["wisconsin", "before-the-inventory-call", "long-distance-moving", "packing-services"],
    sections: [
      { heading: "Confirm the entrance your delivery will actually use", paragraphs: ["A street address alone will not tell a carrier which doorway or loading area works for your building. Ask the manager for the delivery entrance, permitted hours, elevator reservation process and a day-of-arrival contact. Measure narrow doors and mention stairs or a long route from parking before the written estimate is finalized.", "Keep those answers in a short arrival note. If you are collecting keys at another location, name the person who can meet the shipment. Ask the carrier to review the access plan rather than assuming a curb space or loading zone will be available. This guide concerns Madison in Wisconsin, not another city with the same name."] },
      { heading: "Near campus in August? Check the current move-out area and rules", paragraphs: ["Madison's Streets Division publishes a special August student move-out page with an area map, seasonal collection information and instructions for large items and electronics. The special arrangements apply to the defined area and dates, not automatically to every Madison address.", "The page checked for this guide described the 2026 season. If your move is in another year, open the city's current notice and confirm the applicable schedule; do not reuse last year's dates. Ask your building whether other residents will be moving at the same time and how it allocates elevators or loading access. City collection guidance is not a reservation for your moving truck.", "If you are discarding items before or after the move, use the city instructions or your building's waste provider. Do not leave unwanted electronics or furniture outside based on an assumption that a seasonal collection applies."], sourceIds: ["madison-student-move"] },
      { heading: "Make a first-week folder before the boxes arrive", paragraphs: ["Keep your lease or home documents, building contacts, shipment paperwork and the assigned carrier's contact information accessible. Add a short list of tasks you can do independently of delivery: collecting keys, confirming utility arrangements and checking the building's recycling instructions.", "For driver license, identification or vehicle paperwork, use Wisconsin DOT's new-resident page. It links to the state processes and a Spanish version. Check current document and timing requirements directly with the state rather than relying on a moving checklist to decide what applies to you."], sourceIds: ["wisconsin-new-residents"] },
      { heading: "Choose a small first outing, and check access before you go", paragraphs: ["If you want a simple local destination after unpacking the essentials, Washington Manor Park is listed by Madison Parks with a playground and basketball court. Use its official page to check current information and decide whether it suits your household and location; this guide does not promise that any amenity is available on your arrival date.", "For the Lake Monona waterfront, distinguish the existing place from proposed improvements. The city's LakeWay project page described future construction in its October 15, 2026 update, with construction anticipated to begin in June 2027 subject to contract award. The planned improvements are not presented here as open attractions. Check the latest city access and project notices before planning a waterfront outing."], sourceIds: ["madison-washington-manor", "madison-lakeway"] },
      { heading: "Bring the plan back to your shipment", paragraphs: ["Return to your inventory with the building answers in hand. Add anything you discovered about stairs, elevator reservations or packing needs, and ask your coordinator whether the written estimate needs updating. Keep a personal arrival bag separate from the shipment so the first evening does not depend on finding a particular box.", "Use the Wisconsin directory for state-level preparation or return to the quote with your current details. A city guide is reading material; carrier availability and service arrangements still need confirmation for your own route."] },
    ],
  }),
  draft("es", {
    id: "madison-wisconsin", kind: "city", path: "/es/destinos/wisconsin/madison",
    navLabel: "Madison, Wisconsin", title: "Cómo prepararse para mudarse a Madison, Wisconsin",
    description: "Empiece por la entrada de entrega y las reglas del edificio. Después revise la salida de estudiantes cerca del campus, los trámites estatales y su primera semana.",
    sourceIds: ["madison-student-move", "wisconsin-new-residents", "madison-lakeway", "madison-washington-manor"],
    relatedIds: ["wisconsin", "before-the-inventory-call", "long-distance-moving", "packing-services"],
    sections: [
      { heading: "Confirme la entrada que se usará para la entrega", paragraphs: ["La dirección postal no indica al transportista qué puerta o zona de carga funciona para su edificio. Pida a la administración la entrada de entrega, los horarios permitidos, cómo reservar ascensor y un contacto para el día de llegada. Mida puertas estrechas y comunique escaleras o recorridos largos desde el estacionamiento antes de finalizar el presupuesto escrito.", "Reúna esas respuestas en una nota breve. Si recogerá las llaves en otro lugar, designe a quien recibirá el envío. Pida al transportista que revise el acceso, en vez de suponer que habrá espacio en la calle o una zona de carga disponible. Esta guía se refiere a Madison, Wisconsin, no a otra ciudad del mismo nombre."] },
      { heading: "¿Cerca del campus en agosto? Revise la zona y las reglas vigentes", paragraphs: ["La División de Calles de Madison publica una página especial de salida de estudiantes en agosto con mapa del área, información estacional de recogida e instrucciones para objetos grandes y aparatos electrónicos. Esas medidas corresponden a una zona y unas fechas concretas; no se aplican automáticamente a todos los domicilios de Madison.", "La página consultada para esta guía describía la temporada de 2026. Si se muda otro año, abra el aviso vigente y confirme el calendario; no reutilice las fechas anteriores. Pregunte al edificio si otros residentes se mudarán a la vez y cómo reparte ascensores o acceso de carga. Las reglas municipales de residuos no reservan espacio para su camión.", "Si desecha objetos antes o después de mudarse, siga las instrucciones municipales o del proveedor del edificio. No deje aparatos electrónicos o muebles fuera suponiendo que les corresponde una recogida estacional."], sourceIds: ["madison-student-move"] },
      { heading: "Prepare una carpeta para la primera semana", paragraphs: ["Tenga accesibles contrato de alquiler o documentos de la vivienda, contactos del edificio, documentos del envío y contacto del transportista asignado. Añada tareas independientes de la entrega: recoger llaves, confirmar servicios de la vivienda y consultar las reglas de reciclaje del edificio.", "Para licencia de conducir, identificación o documentos del vehículo, use la página de Wisconsin DOT para nuevos residentes. Enlaza los trámites estatales y una versión en español. Confirme documentos y plazos directamente con el estado, en vez de usar una lista de mudanza para decidir qué le corresponde."], sourceIds: ["wisconsin-new-residents"] },
      { heading: "Elija una salida breve y compruebe el acceso antes de ir", paragraphs: ["Si busca un destino local sencillo después de desempacar lo esencial, Madison Parks incluye Washington Manor Park con zona de juegos y cancha de baloncesto. Consulte su página oficial y valore si le conviene a su familia y ubicación; esta guía no garantiza que una instalación esté disponible el día que llegue.", "En la orilla del lago Monona, distinga el lugar existente de las mejoras previstas. La actualización municipal de LakeWay del 15 de octubre de 2026 describía obras futuras, con inicio previsto para junio de 2027 sujeto a la adjudicación del contrato. Aquí no se presentan las mejoras proyectadas como atracciones abiertas. Revise los avisos vigentes de acceso y obras antes de planear una visita."], sourceIds: ["madison-washington-manor", "madison-lakeway"] },
      { heading: "Incorpore lo aprendido al plan del envío", paragraphs: ["Vuelva al inventario con las respuestas del edificio. Añada detalles de escaleras, reserva de ascensor o embalaje y pregunte al coordinador si debe actualizar el presupuesto escrito. Lleve una bolsa personal de llegada fuera del envío para no depender de encontrar una caja la primera noche.", "Use el directorio de Wisconsin para preparar trámites del estado o vuelva a la cotización con sus datos actuales. Una guía de ciudad orienta; la disponibilidad de transportista y los servicios deben confirmarse para su ruta."] },
    ],
  }),

  draft("en", {
    "id": "texas",
    "kind": "state",
    "path": "/locations/texas-movers",
    "navLabel": "Texas",
    "title": "Moving to Texas",
    "description": "A Dallas apartment and a Hill Country driveway call for different unloading plans. Walk your coordinator through the last mile before you compare estimates.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Mark the right entrance",
        "paragraphs": [
          "At a large apartment complex, the leasing office and your building may face different streets. Send the carrier the gate instructions, building number and closest unloading space."
        ]
      },
      {
        "heading": "Check the ranch road",
        "paragraphs": [
          "For a rural delivery, photograph cattle guards, gravel turns and overhead branches. Ask the carrier whether its vehicle can turn around before agreeing to an unloading spot."
        ]
      },
      {
        "heading": "Build in a heat break",
        "paragraphs": [
          "Carry water, medication and heat-sensitive belongings with you. Ask which items the carrier will accept and who can receive the shipment if delivery shifts later in the day."
        ]
      },
      {
        "heading": "Compare the same route",
        "paragraphs": [
          "Give each estimator the same ZIP codes and inventory. List patio furniture, garage shelving and appliances separately so you can see which items each written estimate includes."
        ]
      }
    ]
  }),
  draft("es", {
    "id": "texas",
    "kind": "state",
    "path": "/es/destinos/texas",
    "navLabel": "Texas",
    "title": "Mudarse a Texas",
    "description": "Un apartamento en Dallas y una casa rural pueden requerir accesos muy distintos. Describa el tramo final antes de comparar presupuestos.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Identifique la entrada",
        "paragraphs": [
          "En un complejo grande, la oficina y su edificio pueden dar a calles distintas. Comparta el número del edificio, las instrucciones del portón y el punto de descarga."
        ]
      },
      {
        "heading": "Revise el camino rural",
        "paragraphs": [
          "Fotografíe curvas de grava, pasos de ganado y ramas bajas. Pregunte si el vehículo puede dar la vuelta antes de acordar el punto de descarga."
        ]
      },
      {
        "heading": "Prepárese para el calor",
        "paragraphs": [
          "Lleve agua, medicamentos y objetos sensibles al calor. Confirme qué artículos acepta el transportista y quién podrá recibirlos si cambia la hora de entrega."
        ]
      },
      {
        "heading": "Compare el mismo recorrido",
        "paragraphs": [
          "Entregue los mismos códigos postales e inventario a cada empresa. Enumere por separado muebles de patio, estantes del garaje y electrodomésticos."
        ]
      }
    ]
  }),
  draft("en", {
    "id": "california",
    "kind": "state",
    "path": "/locations/california-movers",
    "navLabel": "California",
    "title": "Moving to California",
    "description": "Plan the unloading spot before pickup, whether your destination is a hillside home, a walk-up in San Francisco or a gated Southern California community.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Walk the approach",
        "paragraphs": [
          "Trace the path from the nearest level unloading area to your front door. Photograph steep grades and tight switchbacks so the carrier can assess access for its truck."
        ]
      },
      {
        "heading": "Measure the turns",
        "paragraphs": [
          "In an older walk-up, measure landings as well as doorways. Flag a sectional sofa or long tabletop that might need disassembly, and ask who will handle it."
        ]
      },
      {
        "heading": "Coordinate the loading window",
        "paragraphs": [
          "Ask the building manager about dock hours, elevator protection and keys. Give the carrier the reservation details and ask how it handles a missed window."
        ]
      },
      {
        "heading": "Flag outdoor belongings",
        "paragraphs": [
          "List potted plants and soil separately from patio equipment. Check destination guidance and carrier acceptance before including them in the shipment."
        ]
      }
    ]
  }),
  draft("es", {
    "id": "california",
    "kind": "state",
    "path": "/es/destinos/california",
    "navLabel": "California",
    "title": "Mudarse a California",
    "description": "Prepare el punto de descarga tanto para una casa en una ladera como para un apartamento sin ascensor o una comunidad con entrada controlada.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Recorra el acceso",
        "paragraphs": [
          "Recorra el trayecto desde una zona nivelada hasta la puerta. Fotografíe pendientes y curvas cerradas para que el transportista evalúe el acceso."
        ]
      },
      {
        "heading": "Mida los giros",
        "paragraphs": [
          "En edificios sin ascensor, mida los descansillos y las puertas. Indique si un sofá o una mesa requiere desmontaje y confirme quién lo hará."
        ]
      },
      {
        "heading": "Reserve la descarga",
        "paragraphs": [
          "Consulte horarios del muelle, llaves y protección del ascensor. Comparta la reserva y pregunte qué ocurre si la entrega se retrasa."
        ]
      },
      {
        "heading": "Separe los artículos de jardín",
        "paragraphs": [
          "Enumere macetas y tierra por separado. Revise las indicaciones del destino y confirme si el transportista los acepta antes de embalarlos."
        ]
      }
    ]
  }),
  draft("en", {
    "id": "new-york",
    "kind": "state",
    "path": "/locations/new-york-movers",
    "navLabel": "New York",
    "title": "Moving to New York",
    "description": "From a city freight elevator to an upstate driveway, the receiving address sets the plan. Confirm who controls access and when your carrier can unload.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Book the freight elevator",
        "paragraphs": [
          "For a city apartment, ask the superintendent about service entrances, elevator slots and any insurance paperwork. Share the building contact with the assigned carrier."
        ]
      },
      {
        "heading": "Walk the block",
        "paragraphs": [
          "A front door and a legal unloading spot may be on different streets. Note the distance, steps and narrow corridors, then ask how the carrier accounts for that carry."
        ]
      },
      {
        "heading": "Prepare an upstate delivery",
        "paragraphs": [
          "If snow is possible, arrange for the driveway and steps to be cleared. Discuss a backup unloading point and confirm that someone can open the home."
        ]
      },
      {
        "heading": "Keep possession dates handy",
        "paragraphs": [
          "Carry keys and closing or lease contacts with you. If the home might be unavailable, ask for written storage and redelivery terms before pickup."
        ]
      }
    ]
  }),
  draft("es", {
    "id": "new-york",
    "kind": "state",
    "path": "/es/destinos/nueva-york",
    "navLabel": "Nueva York",
    "title": "Mudarse a Nueva York",
    "description": "Desde un montacargas en la ciudad hasta una entrada en el norte del estado, la dirección de entrega determina el plan. Confirme quién abrirá y cuándo se podrá descargar.",
    "updatedAt": "2026-12-10",
    "relatedIds": [
      "before-the-inventory-call",
      "comparing-moving-estimates"
    ],
    "sourceIds": [
      "fmcsa-checklist"
    ],
    "sections": [
      {
        "heading": "Reserve el montacargas",
        "paragraphs": [
          "Pregunte al encargado por la entrada de servicio, los turnos del ascensor y los documentos de seguro. Facilite su contacto al transportista asignado."
        ]
      },
      {
        "heading": "Recorra la manzana",
        "paragraphs": [
          "El punto de descarga y la puerta pueden estar en calles distintas. Anote la distancia, los escalones y los pasillos estrechos y pregunte cómo se calcula ese recorrido."
        ]
      },
      {
        "heading": "Prepare la llegada al norte",
        "paragraphs": [
          "Si pudiera nevar, coordine la limpieza de la entrada y los escalones. Acuerde un punto alternativo de descarga y quién abrirá la vivienda."
        ]
      },
      {
        "heading": "Confirme la entrega de llaves",
        "paragraphs": [
          "Lleve las llaves y los contactos de la firma o del alquiler. Si la vivienda podría estar cerrada, solicite por escrito las condiciones de almacenaje y segunda entrega."
        ]
      }
    ]
  }),
];
