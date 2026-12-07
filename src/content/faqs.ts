// Preguntas frecuentes validadas por el despacho (FAQ_SITIO_WEB_*_IMPPAT.docx).
// Agrupadas por bloque; el texto no se modifica sin aprobación de IMPPAT.

export type FaqItem = { q: string; a: string }
export type FaqBlock = { block: string; items: FaqItem[] }

export const faqPLD: FaqBlock[] = [
  {
    "block": "Lo básico de actividades vulnerables",
    "items": [
      {
        "q": "¿Qué es una actividad vulnerable?",
        "a": "Es una actividad económica que la ley identifica como susceptible de ser utilizada para lavar dinero. Quien la realiza adquiere obligaciones de identificación de clientes, conservación de información y aviso a las autoridades. Implica que la ley le pide controles al negocio, y no que el negocio esté haciendo algo indebido."
      },
      {
        "q": "¿Cómo sé si mi negocio realiza una actividad vulnerable?",
        "a": "La ley enumera las actividades de forma específica. Entre las más comunes se encuentran la compraventa y el desarrollo de inmuebles, la comercialización de vehículos, la joyería y los metales preciosos, las obras de arte, el blindaje, el otorgamiento de préstamos, el arrendamiento, los donativos, el comercio exterior, la fe pública, los activos virtuales y ciertos servicios profesionales.\n\nNo depende del giro que tenga declarado, sino de las operaciones que realiza en los hechos y, en varias actividades, de que se realicen de manera habitual y a partir de ciertos montos. Si tiene duda, lo correcto es hacer un diagnóstico."
      },
      {
        "q": "Mi actividad es vulnerable. ¿Qué tengo que hacer?",
        "a": "En términos generales: darse de alta ante la autoridad, identificar a sus clientes y a su beneficiario controlador, conservar esa información en expediente, presentar los avisos que correspondan, permitir las visitas de verificación y contar con un manual de políticas internas. Las personas morales designan además a un representante encargado del cumplimiento. Otras obligaciones, como la evaluación de riesgos, la capacitación y la revisión anual, entran en vigor de manera gradual. El detalle cambia según la actividad de que se trate."
      },
      {
        "q": "¿Qué es el beneficiario controlador?",
        "a": "Es la persona física, o el grupo de personas físicas, que en última instancia se beneficia de una operación o controla a un cliente que es persona moral. La ley obliga a identificarla y a documentar la respuesta, aun cuando el cliente sea una empresa conocida. El porcentaje de participación para considerar que existe control no es el mismo en la ley de prevención de lavado de dinero y en el Código Fiscal de la Federación, por lo que se revisa en cada caso."
      }
    ]
  },
  {
    "block": "Avisos, umbrales y plazos",
    "items": [
      {
        "q": "¿Qué es un aviso?",
        "a": "Es el reporte que se presenta a la autoridad por medios electrónicos cuando una operación alcanza o rebasa el monto que la ley fija para esa actividad. Tiene fecha límite mensual, el día 17 del mes siguiente. Cuando existe sospecha de una operación con recursos de procedencia ilícita, el aviso se presenta dentro de las 24 horas siguientes."
      },
      {
        "q": "¿Los umbrales son iguales para todas las actividades?",
        "a": "No. Cada actividad tiene sus propios montos, y se expresan en veces el valor de la Unidad de Medida y Actualización (UMA), que se actualiza cada año. Por eso el equivalente en pesos cambia anualmente, y es importante revisarlo y no asumir que el del año pasado sigue vigente."
      },
      {
        "q": "¿Cuál es la diferencia entre el umbral de identificación y el de aviso?",
        "a": "El de identificación obliga a recabar y conservar los datos del cliente a partir de cierto monto. El de aviso obliga, además, a reportar la operación a la autoridad, y normalmente corresponde a un monto mayor. Una operación puede requerir identificación sin requerir aviso. En algunas actividades solo existe el monto del aviso."
      },
      {
        "q": "¿Tengo que presentar algo aunque no haya tenido operaciones?",
        "a": "Sí. Cuando en el mes no hubo operaciones que reportar, de todos modos se presenta el informe correspondiente, en el que se señala que no hubo operaciones. Omitirlo también constituye un incumplimiento."
      },
      {
        "q": "Si una operación se divide en varias más pequeñas, ¿se evita el aviso?",
        "a": "No. La ley suma las operaciones de una misma persona realizadas en un periodo de seis meses, por lo que dividir una operación no evita la obligación."
      },
      {
        "q": "¿Durante cuánto tiempo debo conservar la información?",
        "a": "Al menos diez años contados desde que se realizó la operación, en forma física o electrónica y en el domicilio registrado ante la autoridad."
      }
    ]
  },
  {
    "block": "Riesgos, autoridad y consecuencias",
    "items": [
      {
        "q": "¿Qué pasa si no cumplo?",
        "a": "Existen multas económicas, cuyo monto depende de la infracción cometida. En los casos más graves se puede suspender temporalmente la operación con ciertos clientes, y presentar información falsa, alterada o ilegible en los avisos constituye un delito."
      },
      {
        "q": "Ya tengo incumplimientos de meses o años pasados. ¿Tiene remedio?",
        "a": "En la mayoría de los casos sí. Lo primero es dimensionar con precisión qué se dejó de hacer y en qué periodos, porque de eso depende la vía de regularización y el orden en que se atiende. La ley contempla beneficios cuando el cumplimiento es espontáneo y ocurre antes de que la autoridad inicie una verificación, por lo que actuar a tiempo mejora la posición."
      },
      {
        "q": "¿Puedo recibir pagos en efectivo?",
        "a": "En ciertas operaciones no. La ley prohíbe pagar o recibir efectivo en la compraventa de inmuebles y vehículos, la joyería, las obras de arte, los juegos y sorteos, el blindaje, la transmisión de acciones y los arrendamientos, a partir de los montos que fija. La prohibición incluye el depósito en ventanilla bancaria. El diagnóstico permite saber si el negocio está en alguno de estos casos."
      },
      {
        "q": "¿Puede la autoridad visitar mi negocio?",
        "a": "Sí. La autoridad puede verificar el cumplimiento en cualquier momento y pedir la documentación de soporte, y el negocio debe dar las facilidades. Tener los expedientes completos y los avisos al corriente es la mejor preparación."
      }
    ]
  },
  {
    "block": "Trabajar con el despacho",
    "items": [
      {
        "q": "¿Cómo empieza un trabajo con ustedes?",
        "a": "Con un diagnóstico. Revisamos si está dado de alta, si sus expedientes están completos, si sus avisos se han presentado en tiempo y qué riesgos tiene abiertos. A partir de ahí le decimos qué hace falta, en qué orden y con qué alcance."
      },
      {
        "q": "¿Mi información está protegida?",
        "a": "Sí. La información que nos comparte se trata de forma confidencial y conforme a nuestro aviso de privacidad. En materia de cumplimiento manejamos documentación sensible de manera habitual y la tratamos con los controles que corresponden. La confidencialidad se mantiene sin perjuicio de los avisos que la ley obliga a presentar a quienes prestan ciertos servicios profesionales."
      },
      {
        "q": "¿Cómo sé cuánto va a costar y cuánto va a tardar?",
        "a": "Revisamos qué se necesita y le entregamos una propuesta con alcance, precio cerrado y tiempo estimado antes de empezar. Si lo que necesita es cumplimiento constante, se contrata por iguala mensual. Si hay gastos de terceros, van señalados por separado para que no haya sorpresas."
      }
    ]
  }
];

export const faqPT: FaqBlock[] = [
  {
    "block": "¿Me aplica?",
    "items": [
      {
        "q": "Solo opero en México. ¿Me aplica?",
        "a": "Sí. Mucha gente cree que esto es solo para multinacionales. Las operaciones entre partes relacionadas nacionales también están sujetas a estas reglas."
      },
      {
        "q": "¿Qué es una parte relacionada?",
        "a": "Quien participa en la administración, el control o el capital de la otra. Si usted es socio de dos empresas y una le factura a la otra, son partes relacionadas. También lo son quienes tienen vinculación en términos de la legislación aduanera, como ciertos familiares. Es más común de lo que la gente cree."
      },
      {
        "q": "Mi empresa es chica. ¿También me aplica?",
        "a": "La obligación no depende del tamaño sino de que existan operaciones con partes relacionadas. Lo que sí cambia según el monto es el nivel de documentación que se exige."
      }
    ]
  },
  {
    "block": "El estudio y las declaraciones",
    "items": [
      {
        "q": "Mi contador ya presenta mis declaraciones. ¿Falta algo?",
        "a": "Probablemente sí. La declaración informa la operación. El estudio es lo que la justifica. Son dos cosas distintas, y la segunda es la que le piden cuando hay revisión."
      },
      {
        "q": "¿Qué pasa si no tengo el estudio?",
        "a": "Lo más caro no es la multa. Si no puede demostrar que la operación fue a valor de mercado, la autoridad puede ajustar sus ingresos o rechazar la deducción. Eso puede convertir un gasto que usted ya hizo en un impuesto que no esperaba."
      },
      {
        "q": "¿Qué es un estudio de precios de transferencia?",
        "a": "Es el documento que demuestra que sus operaciones con partes relacionadas se pactaron a valor de mercado. Lleva análisis económico y comparables. No es un formato que se llena: es un trabajo técnico que tiene que sostenerse en una revisión. También concluye si fue necesario hacer un ajuste y, cuando no se aplicó, lo manifiesta expresamente."
      },
      {
        "q": "¿Cada cuándo se hace?",
        "a": "Cada ejercicio. El estudio corresponde al año que documenta, así que uno de hace tres años no respalda lo que usted hizo este."
      }
    ]
  },
  {
    "block": "Si ya tengo un pendiente",
    "items": [
      {
        "q": "Llevo años operando y nunca lo he hecho. ¿Qué hago?",
        "a": "Dimensionar primero: qué operaciones hubo, con quién, por cuánto y qué ejercicios siguen abiertos. Con eso se decide qué se documenta y en qué orden. Es más común de lo que parece y casi siempre tiene salida."
      },
      {
        "q": "La autoridad ya me está cuestionando una operación con una parte relacionada.",
        "a": "Revise primero el plazo de respuesta. Después, qué documentación existe de esa operación y de ese ejercicio. Aunque no haya estudio, casi siempre hay elementos con qué sostener la posición. Escríbanos antes de contestar: una respuesta apresurada puede cerrar opciones que todavía están abiertas."
      }
    ]
  },
  {
    "block": "Trabajar con el despacho",
    "items": [
      {
        "q": "¿Cómo sé cuánto va a costar y cuánto va a tardar?",
        "a": "Depende de cuántas operaciones haya y de qué tan ordenada esté la información, por eso primero revisamos y luego cotizamos. La propuesta lleva alcance, precio cerrado y fecha de entrega. Lo normal son de cuatro a seis semanas desde que la empresa entrega la información completa, y no conviene dejarlo para el cierre del ejercicio."
      },
      {
        "q": "¿Qué servicios de precios de transferencia ofrecen?",
        "a": "Elaboramos el estudio de precios de transferencia, presentamos las declaraciones informativas, asesoramos a la empresa para cumplir de forma continua y atendemos las revisiones de la autoridad. Cada trabajo se define en una propuesta según las operaciones de la empresa."
      }
    ]
  }
];

export const faqLegal: FaqBlock[] = [
  {
    "block": "Constitución y documentos",
    "items": [
      {
        "q": "Quiero abrir una empresa. ¿Por dónde empiezo?",
        "a": "Por decidir tres cosas antes de ir al notario: qué tipo de sociedad le conviene, cómo queda repartido el capital y quién va a tener facultades para firmar. Esas son las que después cuesta trabajo cambiar. Nosotros las resolvemos con usted, preparamos el acta y coordinamos la constitución con nuestro notario de confianza, o con el que usted prefiera, hasta que la empresa quede inscrita y operando, y su beneficiario controlador, registrado."
      },
      {
        "q": "Un banco o un cliente me está pidiendo documentos corporativos que no tengo.",
        "a": "Pasa seguido y suele ser lo que detona todo. Lo primero es ver qué le están pidiendo exactamente y qué de eso ya existe. Muchas veces el documento sí se puede generar, solo que hay que formalizar antes lo que nunca se documentó."
      },
      {
        "q": "Nunca hemos hecho actas de asamblea. ¿Es grave?",
        "a": "Es común y tiene arreglo. El problema no es la omisión, es que decisiones importantes tomadas de palabra no tienen respaldo. Si hay un desacuerdo entre socios o una revisión, lo que vale es lo que está por escrito."
      },
      {
        "q": "¿Mi empresa tiene que identificar y registrar a su beneficiario controlador?",
        "a": "Sí. Toda sociedad mercantil debe identificar a la persona, o al grupo de personas físicas, que en última instancia la controla o se beneficia de ella, registrarla en el sistema que opera la Secretaría de Economía y mantener esa información actualizada, aunque no realice actividades vulnerables. Cuando cambian los socios, el registro también cambia, y no cumplir tiene multa.\n\nNosotros revisamos quién es su beneficiario controlador, integramos el soporte y llevamos el registro y su actualización."
      }
    ]
  },
  {
    "block": "Socios y riesgos",
    "items": [
      {
        "q": "Cambiamos de socios hace tiempo y nunca lo formalizamos.",
        "a": "De los problemas más frecuentes y de los más caros de arreglar tarde. Mientras no esté documentado, frente a terceros los socios siguen siendo los que aparecen en los registros, sin importar lo que ustedes hayan acordado entre sí. Además, el cambio de socios debe reflejarse en el registro del beneficiario controlador de la sociedad."
      },
      {
        "q": "Hay un desacuerdo entre socios, o uno se quiere salir.",
        "a": "Lo primero es revisar qué dicen el acta constitutiva y los acuerdos firmados, porque de ahí depende lo que cada quien puede exigir. Si nunca hubo convenio entre socios, las opciones son menos, pero existen. Entre más temprano se atienda, más barato sale y menos se daña la relación."
      },
      {
        "q": "Si no hago nada, ¿qué pasa?",
        "a": "Normalmente nada, hasta el día que importa. En lo corporativo el costo casi nunca es una multa, salvo en el registro del beneficiario controlador, que sí se sanciona. El problema es que siempre se descubre cuando usted tiene prisa. Cuando el banco pide el expediente, cuando llega un comprador, cuando hay un pleito. Y formalizar tres años de omisiones toma semanas que en ese momento ya no tiene."
      }
    ]
  },
  {
    "block": "Trabajar con el despacho",
    "items": [
      {
        "q": "¿Qué es una iguala de mantenimiento corporativo y me conviene?",
        "a": "Es una cuota mensual para que su empresa se mantenga al corriente sin que usted tenga que estar acordándose. Incluye la asamblea ordinaria anual con su acta, los libros corporativos al día, la actualización del registro del beneficiario controlador cuando cambian los socios y la asesoría corporativa del día a día. No incluye la constitución de sociedades, las reestructuras, los cambios de capital, los contratos específicos, los gastos de notaría y registro, ni los asuntos contenciosos, que se cotizan por separado. Conviene cuando hay varios socios, operación constante, o trato frecuente con bancos y clientes que piden documentos."
      },
      {
        "q": "¿Ustedes hacen el trámite o solo me asesoran?",
        "a": "Lo hacemos nosotros. Redactamos, formalizamos y damos seguimiento hasta que el documento queda en firme, incluida la coordinación con notaría y registro. Usted no se queda con la tarea."
      },
      {
        "q": "¿Cómo sé cuánto va a costar y cuánto va a tardar?",
        "a": "Revisamos qué se necesita y le entregamos una propuesta con alcance, precio cerrado y tiempo estimado antes de empezar. El mantenimiento corporativo se contrata por iguala mensual. Si hay gastos de terceros, como notaría o derechos de registro, van señalados por separado para que no haya sorpresas."
      },
      {
        "q": "Ya tengo contador y notario. ¿Cómo encajan ustedes?",
        "a": "Sin desplazarlos. El contador lleva lo fiscal y el notario da fe de ciertos actos. Nosotros nos encargamos de que las decisiones de la empresa estén bien tomadas y bien documentadas, que es el paso previo a que el notario pueda protocolizarlas."
      },
      {
        "q": "¿Qué servicios de legal corporativo ofrecen?",
        "a": "Acompañamos a la empresa desde su constitución y durante toda su vida: constitución de sociedades, asambleas, actas y libros corporativos, cambios de socios y de capital, poderes y modificación de estatutos, contratos entre socios, reestructuras y el registro de su beneficiario controlador. Cada servicio se define en una propuesta de trabajo según el caso."
      }
    ]
  }
];

export function flattenFaqBlocks(blocks: FaqBlock[]): FaqItem[] {
  return blocks.flatMap((block) => block.items)
}

export function getServiceFaqBlocks(slug: string): FaqBlock[] {
  switch (slug) {
    case 'prevencion-de-lavado-de-dinero':
      return faqPLD
    case 'precios-de-transferencia':
      return faqPT
    case 'legal-corporativo':
      return faqLegal
    default:
      return []
  }
}

