export type Fact = { term: string; definition: string };
export type Topic = { id: number; short: string; title: string; description: string; facts: Fact[] };
export type Question = { id: string; prompt: string; options: string[]; correct: number; explanation: string; concept: string };
export type StudyGuide = {
  topicId: number;
  overview: string;
  notes: {
    title: string;
    paragraphs: string[];
  }[];
  keyPoints: string[];
  remember: string;
};

export const topics: Topic[] = [
  {
    id: 1, short: "UD1", title: "Conceptos básicos sobre seguridad y salud",
    description: "Trabajo, salud, daños laborales y disciplinas preventivas.",
    facts: [
      { term: "Prevención", definition: "Actuar de antemano para evitar los riesgos o reducir los daños que puedan causar." },
      { term: "Factor de riesgo", definition: "Condición de trabajo no controlada que puede producir un daño a las personas trabajadoras." },
      { term: "Riesgo laboral", definition: "Posibilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo." },
      { term: "Daño derivado del trabajo", definition: "Enfermedad, patología o lesión sufrida con motivo u ocasión del trabajo." },
      { term: "Accidente de trabajo", definition: "Lesión corporal que la persona trabajadora sufre con ocasión o por consecuencia del trabajo." },
      { term: "Accidente blanco", definition: "Suceso con potencial para lesionar que solo ocasiona daños materiales." },
      { term: "Incidente", definition: "Suceso sin daños materiales ni personales, pero con frecuencia o potencial para causar lesiones." },
      { term: "Enfermedad profesional", definition: "Enfermedad contraída por el trabajo en las actividades y por los agentes incluidos en el cuadro oficial." },
      { term: "Asbestosis", definition: "Enfermedad pulmonar profesional asociada a la inhalación de fibras de amianto." },
      { term: "Patología ergonómica", definition: "Daño como una lumbalgia relacionado con posturas, esfuerzos o movimientos inadecuados." },
      { term: "Patología psicosocial", definition: "Daño mental relacionado, por ejemplo, con falta de tiempo, recursos o una organización inadecuada." },
      { term: "Seguridad en el trabajo", definition: "Disciplina que actúa sobre condiciones materiales para prevenir accidentes de trabajo." },
      { term: "Higiene industrial", definition: "Disciplina que identifica, evalúa y controla agentes físicos, químicos y biológicos." },
      { term: "Ergonomía", definition: "Disciplina que adapta el trabajo a las capacidades y características de las personas." },
      { term: "Psicosociología aplicada", definition: "Disciplina que previene daños ligados a la organización y las relaciones sociales del trabajo." },
      { term: "Medicina del trabajo", definition: "Disciplina sanitaria que estudia, vigila y protege la salud en relación con el trabajo." },
      { term: "Técnica de prevención", definition: "Medida aplicada sobre factores de riesgo para evitar o minimizar los riesgos." },
      { term: "Técnica de protección", definition: "Medida destinada a eliminar o reducir el daño cuando el riesgo no ha podido evitarse." },
      { term: "Protección colectiva", definition: "Sistema que protege simultáneamente a varias personas frente a un riesgo." },
      { term: "Protección individual", definition: "Equipo que protege únicamente a la persona que lo utiliza frente a uno o varios riesgos." },
    ],
  },
  {
    id: 2, short: "UD2", title: "Marco normativo básico de prevención",
    description: "LPRL, derechos, deberes y normativa específica de construcción.",
    facts: [
      { term: "Ley 31/1995", definition: "Ley de Prevención de Riesgos Laborales que articula el marco preventivo español." },
      { term: "Principio de evitar los riesgos", definition: "Primer criterio general de la acción preventiva: eliminar el riesgo siempre que sea posible." },
      { term: "Evaluación de riesgos", definition: "Proceso para valorar los riesgos que no hayan podido evitarse." },
      { term: "Planificación preventiva", definition: "Organización de medidas, responsables, plazos y recursos para controlar los riesgos evaluados." },
      { term: "Plan de prevención", definition: "Instrumento principal para integrar la prevención en el sistema general de gestión de la empresa." },
      { term: "Derecho a protección eficaz", definition: "Derecho de las personas trabajadoras frente a los riesgos laborales que genera un deber empresarial correlativo." },
      { term: "Formación preventiva", definition: "Debe ser teórica y práctica, suficiente, adecuada, centrada en el puesto y a cargo de la empresa." },
      { term: "Información preventiva", definition: "Comunicación de riesgos, medidas de protección y actuaciones de emergencia a las personas trabajadoras." },
      { term: "Vigilancia de la salud", definition: "Seguimiento de la incidencia de las condiciones de trabajo sobre la salud, respetando intimidad y confidencialidad." },
      { term: "Riesgo grave e inminente", definition: "Riesgo racionalmente probable en un futuro inmediato y capaz de causar un daño grave." },
      { term: "Real Decreto 39/1997", definition: "Norma que aprueba el Reglamento de los Servicios de Prevención." },
      { term: "Real Decreto 1627/1997", definition: "Norma de disposiciones mínimas de seguridad y salud en las obras de construcción." },
      { term: "Promotor", definition: "Persona física o jurídica por cuenta de la cual se realiza una obra." },
      { term: "Proyectista", definition: "Autor o autores del proyecto de obra por encargo del promotor." },
      { term: "Contratista", definition: "Empresa que asume ante el promotor el compromiso de ejecutar toda o parte de la obra." },
      { term: "Subcontratista", definition: "Empresa que asume ante el contratista ejecutar determinadas partes o instalaciones de la obra." },
      { term: "Trabajador autónomo en obra", definition: "Persona que realiza personalmente una actividad sin contrato laboral y asume ejecutar parte de la obra." },
      { term: "Coordinación de actividades empresariales", definition: "Acciones para controlar las interacciones entre empresas que concurren en un mismo centro de trabajo." },
      { term: "Protección colectiva prioritaria", definition: "Criterio legal que antepone las medidas que protegen a varias personas a los equipos individuales." },
      { term: "Trabajos con riesgos especiales", definition: "Incluyen, entre otros, riesgo grave de caída o sepultamiento, alta tensión, explosivos y túneles." },
    ],
  },
  {
    id: 3, short: "UD3", title: "Riesgos generales y su prevención (I)",
    description: "Lugares de trabajo, equipos, electricidad, incendios y orden.",
    facts: [
      { term: "Orden y limpieza", definition: "Medida básica para prevenir tropiezos, caídas, golpes y obstrucciones en zonas de trabajo y paso." },
      { term: "Barandilla", definition: "Protección colectiva instalada en un desnivel para evitar caídas a distinto nivel." },
      { term: "Rodapié", definition: "Elemento de protección que ayuda a impedir la caída de objetos desde un nivel elevado." },
      { term: "Marquesina", definition: "Protección colectiva frente a objetos que puedan caer desde niveles superiores." },
      { term: "Entibación", definition: "Estructura auxiliar que sostiene las paredes de zanjas o pozos para evitar su desmoronamiento." },
      { term: "Apeo", definition: "Conjunto provisional de elementos de sostenimiento, como puntales, para soportar una estructura." },
      { term: "Equipo de trabajo", definition: "Cualquier máquina, aparato, instrumento o instalación utilizado durante el trabajo." },
      { term: "Uso seguro de un equipo", definition: "Utilizarlo conforme a las instrucciones del fabricante y con todos sus protectores colocados." },
      { term: "Defecto en una máquina", definition: "Obliga a dejar de utilizarla hasta que sea reparada o sustituida por otra en buen estado." },
      { term: "Carga máxima", definition: "Límite que no debe superarse ni en el equipo de elevación ni en sus accesorios." },
      { term: "Señalista", definition: "Persona designada para guiar operaciones o maniobras peligrosas cuando resulte necesario." },
      { term: "Zona de operación de maquinaria", definition: "Área que debe delimitarse y mantenerse separada de la circulación de peatones." },
      { term: "Estabilidad de maquinaria", definition: "Se asegura con terreno firme y, cuando proceda, calzos o plataformas de apoyo." },
      { term: "Final de uso de maquinaria móvil", definition: "Exige estacionar en zona habilitada, parar motor, aplicar freno y apoyar implementos en el suelo." },
      { term: "Contacto eléctrico directo", definition: "Contacto con partes activas de una instalación que están normalmente en tensión." },
      { term: "Contacto eléctrico indirecto", definition: "Contacto con una masa puesta accidentalmente en tensión por un defecto." },
      { term: "Revisión de instalación eléctrica", definition: "Control periódico del estado de la instalación y de sus sistemas de protección." },
      { term: "Almacenamiento de combustible", definition: "Debe situarse en zona específica, señalizada y alejada de posibles focos de ignición." },
      { term: "Atmósfera explosiva", definition: "Ambiente que requiere evaluación específica y equipos eléctricos adecuados al riesgo." },
      { term: "Plan de circulación", definition: "Organización que separa, señaliza y hace seguras las rutas de personas, vehículos y maquinaria." },
    ],
  },
  {
    id: 4, short: "UD4", title: "Riesgos generales y su prevención (II)",
    description: "Agentes ambientales, ergonomía, carga mental y organización.",
    facts: [
      { term: "Agente físico", definition: "Forma de energía como ruido, vibraciones, radiaciones o condiciones térmicas." },
      { term: "Agente químico", definition: "Elemento o compuesto químico con el que puede entrar en contacto la persona trabajadora." },
      { term: "Agente biológico", definition: "Microorganismo como una bacteria, un hongo o un virus capaz de afectar a la salud." },
      { term: "Ruido", definition: "Sonido no deseado que puede causar pérdida auditiva y otros efectos sobre la salud." },
      { term: "Vibración mano-brazo", definition: "Vibración transmitida por herramientas o equipos a las manos y brazos de quien los utiliza." },
      { term: "Vibración de cuerpo entero", definition: "Vibración transmitida al conjunto del cuerpo, habitualmente desde asientos o plataformas." },
      { term: "Estrés térmico", definition: "Carga fisiológica producida por exposición a temperaturas extremas y condiciones ambientales." },
      { term: "Vía respiratoria", definition: "Principal vía de entrada de muchos contaminantes presentes como polvo, humo, gas o vapor." },
      { term: "Sílice cristalina respirable", definition: "Polvo peligroso generado al cortar o perforar materiales como hormigón, piedra o ladrillo." },
      { term: "Amianto", definition: "Agente cancerígeno cuyas fibras pueden liberarse al intervenir materiales que lo contienen." },
      { term: "Medida frente al polvo", definition: "Priorizar métodos húmedos, extracción localizada y reducción de la emisión en origen." },
      { term: "Manipulación manual de cargas", definition: "Operación de transporte o sujeción que puede generar riesgo, especialmente dorsolumbar." },
      { term: "Ayuda mecánica", definition: "Transpaleta, carretilla o elevador que reduce el esfuerzo de manipular cargas." },
      { term: "Levantamiento seguro", definition: "Separar los pies, flexionar rodillas, mantener la espalda recta y acercar la carga al cuerpo." },
      { term: "Giro con una carga", definition: "Debe realizarse moviendo los pies y evitando girar la cintura mientras se sostiene el peso." },
      { term: "Postura forzada", definition: "Posición de trabajo alejada de la postura natural que, mantenida, puede causar trastornos." },
      { term: "Movimientos repetitivos", definition: "Repetición continuada de gestos que puede sobrecargar músculos, tendones y articulaciones." },
      { term: "Carga mental", definition: "Exigencia cognitiva relacionada con atención, ritmo, cantidad o dificultad de la tarea." },
      { term: "Burnout", definition: "Estrés laboral crónico caracterizado por agotamiento emocional y pérdida de motivación." },
      { term: "Prevención psicosocial", definition: "Mejorar organización, comunicación, participación, autonomía, apoyo y resolución de conflictos." },
    ],
  },
  {
    id: 5, short: "UD5", title: "Riesgos generales y su prevención (III)",
    description: "Evaluación, protecciones, señalización, emergencias y salud.",
    facts: [
      { term: "Evaluación de riesgos laborales", definition: "Proceso que valora la magnitud de los riesgos no evitados para decidir medidas preventivas." },
      { term: "Evaluación elemental", definition: "Valoración directa que no exige análisis, cálculos, ensayos ni tratamiento complejo de datos." },
      { term: "Nivel básico y evaluación", definition: "Permite realizar evaluaciones elementales y proponer medidas preventivas del mismo carácter." },
      { term: "Secuencia de evaluación elemental", definition: "Identificar riesgos, decidir si están controlados y establecer medidas elementales cuando proceda." },
      { term: "Probabilidad", definition: "Posibilidad de que el daño llegue a producirse, utilizada junto con la severidad para valorar el riesgo." },
      { term: "Severidad", definition: "Gravedad de las consecuencias que puede ocasionar la materialización de un riesgo." },
      { term: "Protección colectiva", definition: "Medida que protege a varias personas y debe priorizarse frente a la protección individual." },
      { term: "EPI", definition: "Equipo llevado o sujetado por una persona para protegerla de uno o varios riesgos." },
      { term: "Señal de advertencia", definition: "Panel triangular, fondo amarillo, pictograma y borde negros." },
      { term: "Señal de prohibición", definition: "Panel redondo con fondo blanco, borde y banda rojos y pictograma negro." },
      { term: "Señal de obligación", definition: "Panel redondo de fondo azul con pictograma blanco." },
      { term: "Señal de salvamento o socorro", definition: "Panel rectangular o cuadrado, de fondo verde y pictograma blanco." },
      { term: "Señal contra incendios", definition: "Panel rectangular o cuadrado, de fondo rojo y pictograma blanco." },
      { term: "Señalización gestual", definition: "Movimientos codificados de brazos o manos para guiar maniobras con riesgo." },
      { term: "Conato de emergencia", definition: "Situación controlable de forma sencilla y rápida con personal y medios de la zona." },
      { term: "Evacuación", definition: "Desalojo organizado hacia un lugar seguro ante una emergencia." },
      { term: "Espacio confinado", definition: "Lugar de acceso limitado, ventilación desfavorable y posible atmósfera peligrosa, no previsto para ocupación continua." },
      { term: "Vigilancia de la salud", definition: "Técnica de Medicina del Trabajo que sigue la incidencia de las condiciones laborales en la salud." },
      { term: "Reconocimiento médico", definition: "Es normalmente voluntario, salvo supuestos legales o cuando resulte imprescindible por el riesgo." },
      { term: "Confidencialidad médica", definition: "Los resultados se comunican a la persona; la empresa solo conoce conclusiones de aptitud preventiva." },
    ],
  },
  {
    id: 6, short: "UD6", title: "Gestión de la prevención de riesgos",
    description: "Documentación, agentes, recursos preventivos y accidentes.",
    facts: [
      { term: "Estudio de seguridad y salud", definition: "Documento que el promotor hace elaborar para una obra con proyecto cuando corresponde." },
      { term: "Plan de seguridad y salud", definition: "Documento de cada contratista que analiza, desarrolla y complementa el estudio según su ejecución." },
      { term: "Obra sin proyecto", definition: "Organiza la prevención mediante la evaluación de riesgos y la planificación de las empresas participantes." },
      { term: "Recurso preventivo", definition: "Persona cuya presencia se asigna para vigilar el cumplimiento de medidas en actividades que lo requieren." },
      { term: "Permanencia del recurso preventivo", definition: "Debe mantenerse en la obra mientras duren las actividades cuya vigilancia exige su presencia." },
      { term: "Formación del recurso preventivo", definition: "Como mínimo nivel básico, además de conocimientos, cualificación y experiencia adecuados." },
      { term: "Promotor", definition: "Agente por cuenta del cual se realiza la obra y que impulsa documentos y designaciones que le corresponden." },
      { term: "Dirección facultativa", definition: "Técnicos designados por el promotor para dirigir y controlar la ejecución de la obra." },
      { term: "Coordinador de seguridad y salud", definition: "Técnico competente que coordina la aplicación de los principios preventivos cuando resulta preceptivo." },
      { term: "REA", definition: "Registro de Empresas Acreditadas en el que deben inscribirse contratistas y subcontratistas." },
      { term: "Apertura del centro de trabajo", definition: "Comunicación que el contratista presenta a la administración antes de iniciar los trabajos." },
      { term: "Libro de subcontratación", definition: "Registro cronológico que el contratista mantiene en obra cuando subcontrata trabajos." },
      { term: "Conservación del libro", definition: "El contratista debe conservar el libro de subcontratación durante cinco años tras finalizar su participación." },
      { term: "Coordinación empresarial", definition: "Control de las interferencias entre actividades simultáneas o sucesivas en un mismo centro." },
      { term: "Investigación de accidentes", definition: "Busca causas y hechos para implantar medidas que eviten sucesos iguales o similares." },
      { term: "Investigación de incidentes", definition: "Permite descubrir fallos y actuar antes de que un suceso se repita con peores consecuencias." },
      { term: "Testimonio objetivo", definition: "Información basada en hechos y no en percepciones personales durante una investigación." },
      { term: "Notificación de accidente", definition: "Obligación empresarial de comunicar a la autoridad los sucesos que producen lesiones." },
      { term: "Rutina preventiva de observación", definition: "Revisar antes de empezar los riesgos presentes en el tajo y cómo evitarlos o controlarlos." },
      { term: "Rutina preventiva de comunicación", definition: "Informar al mando de los riesgos observados y pedir que se eliminen, controlen o señalicen." },
    ],
  },
  {
    id: 7, short: "UD7", title: "Representación y organismos preventivos",
    description: "Delegados, comité, organismos públicos y entidades del sector.",
    facts: [
      { term: "Delegado de prevención", definition: "Representante de las personas trabajadoras con funciones específicas en prevención." },
      { term: "Número de delegados", definition: "Se determina en función del número de personas que integran la plantilla." },
      { term: "Comité de Seguridad y Salud", definition: "Órgano paritario y colegiado de participación destinado a la consulta periódica de la prevención." },
      { term: "Carácter paritario", definition: "Implica igual número de representantes de la empresa y de las personas trabajadoras." },
      { term: "Consulta preventiva", definition: "Participación previa de los representantes en decisiones empresariales con efectos sobre seguridad y salud." },
      { term: "Facultad de acompañamiento", definition: "Permite a representantes acompañar a técnicos e Inspección en visitas relacionadas con prevención." },
      { term: "ITSS", definition: "Inspección de Trabajo y Seguridad Social, organismo que vigila y exige el cumplimiento normativo." },
      { term: "INSST", definition: "Instituto Nacional de Seguridad y Salud en el Trabajo, órgano científico-técnico estatal." },
      { term: "CNSST", definition: "Comisión Nacional de Seguridad y Salud en el Trabajo, órgano colegiado asesor y de participación institucional." },
      { term: "FUNPRL", definition: "Fundación Estatal para la Prevención de Riesgos Laborales que promueve actividades de mejora preventiva." },
      { term: "Organismos técnicos autonómicos", definition: "Entidades de las comunidades autónomas con funciones técnicas en prevención de riesgos laborales." },
      { term: "Autoridad sanitaria", definition: "Administración cuyas actuaciones de salud pública y laboral inciden en la prevención." },
      { term: "Seguridad industrial", definition: "Ámbito administrativo que controla la seguridad de instalaciones y productos industriales." },
      { term: "Mutua colaboradora", definition: "Asociación privada sin ánimo de lucro que colabora en la gestión de la Seguridad Social." },
      { term: "Fundación Laboral de la Construcción", definition: "Entidad paritaria sin ánimo de lucro creada por el convenio sectorial." },
      { term: "Objetivos de la FLC", definition: "Fomentar formación profesional, seguridad y salud y dignificación del empleo en construcción." },
      { term: "TPC", definition: "Tarjeta Profesional de la Construcción expedida dentro de las actuaciones de la Fundación Laboral." },
      { term: "Participación desde seis personas", definition: "En empresas o centros con seis o más trabajadores se canaliza a través de sus representantes." },
      { term: "Servicio de prevención", definition: "Conjunto de medios humanos y materiales que asesora y asiste en la actividad preventiva." },
      { term: "Autoridad competente", definition: "Organismo oficial facultado para autorizar, resolver y exigir el cumplimiento de sus decisiones." },
    ],
  },
  {
    id: 8, short: "UD8", title: "Primeros auxilios",
    description: "Organización, protocolo PAS, valoración, RCP y botiquín.",
    facts: [
      { term: "Primeros auxilios", definition: "Actuaciones inmediatas para estabilizar y evitar el agravamiento hasta la asistencia especializada." },
      { term: "Conducta PAS", definition: "Secuencia de Proteger, Activar o Avisar y Socorrer ante un accidente." },
      { term: "Proteger", definition: "Asegurar la zona y evitar nuevos daños para la víctima, quien auxilia y terceras personas." },
      { term: "Activar o Avisar", definition: "Contactar con emergencias y facilitar información clara sobre lugar, situación y víctimas." },
      { term: "Socorrer", definition: "Prestar ayuda según prioridades y capacidades después de proteger y avisar." },
      { term: "Evaluación primaria", definition: "Comprobación prioritaria del estado de consciencia y de la respiración." },
      { term: "Evaluación secundaria", definition: "Búsqueda ordenada de otras lesiones después de asegurar las funciones vitales." },
      { term: "Persona inconsciente que respira", definition: "Debe vigilarse y colocarse en posición lateral de seguridad si no hay contraindicación." },
      { term: "Parada cardiorrespiratoria", definition: "Ausencia de respuesta y respiración normal que exige activar emergencias e iniciar RCP." },
      { term: "RCP", definition: "Reanimación cardiopulmonar mediante compresiones torácicas y, si se sabe y puede, ventilaciones." },
      { term: "Hemorragia externa", definition: "Se controla inicialmente mediante presión directa sobre la herida con material limpio." },
      { term: "Fractura sospechada", definition: "Debe inmovilizarse en la posición encontrada y evitar movimientos innecesarios." },
      { term: "Quemadura térmica", definition: "Debe enfriarse con agua corriente templada o fresca, sin aplicar pomadas ni arrancar ropa adherida." },
      { term: "Objeto clavado", definition: "No debe retirarse; se estabiliza y se solicita asistencia sanitaria." },
      { term: "Traslado de la víctima", definition: "Es la última etapa y solo debe hacerse cuando sea necesario y con medios adecuados." },
      { term: "Personal designado", definition: "La empresa debe nombrar personas encargadas del funcionamiento de las medidas de primeros auxilios." },
      { term: "Organización externa", definition: "La empresa debe coordinarse con servicios de emergencia para asegurar rapidez y eficacia." },
      { term: "Botiquín de obra", definition: "Recurso mínimo obligatorio con material de cura, instrumental y auxiliar adecuado." },
      { term: "Local de primeros auxilios", definition: "Es obligatorio, al menos, cuando la obra supera 50 trabajadores o sus circunstancias lo exigen." },
      { term: "Emergencia general", definition: "Situación que requiere todos los medios de la obra y ayuda exterior, pudiendo exigir evacuación total." },
    ],
  },
];

export const studyGuides: StudyGuide[] = [
  {
    topicId: 1,
    overview: "Esta unidad explica la relación entre trabajo y salud y presenta el vocabulario básico que se utiliza en prevención. La idea central es que trabajar no debería implicar perder salud: los daños no aparecen por casualidad, sino que suelen estar relacionados con condiciones de trabajo que pueden identificarse y mejorarse.",
    notes: [
      {
        title: "Trabajo, salud y condiciones de trabajo",
        paragraphs: [
          "La salud no significa solamente no padecer una enfermedad. Incluye el bienestar físico, mental y social. El trabajo puede aportar ingresos, autonomía, aprendizaje y relaciones personales, pero también puede afectar negativamente cuando existen unas condiciones inadecuadas. Por eso, la prevención estudia tanto los elementos materiales de la tarea como su organización, el ambiente y la forma en que se realiza.",
          "Se considera condición de trabajo cualquier característica que pueda influir de manera importante en la aparición de riesgos: el estado de los espacios, las máquinas y herramientas, la presencia de agentes físicos, químicos o biológicos, la carga física y mental y la organización. Cuando una de estas condiciones no está controlada y puede producir un daño, hablamos de factor de riesgo.",
        ],
      },
      {
        title: "Del factor de riesgo al daño",
        paragraphs: [
          "Un riesgo laboral es la posibilidad de que una persona sufra un daño derivado del trabajo. Para valorar su importancia se tiene en cuenta la probabilidad de que ocurra y la gravedad de sus consecuencias. Prevenir significa actuar antes del daño: primero se intenta eliminar el riesgo y, si no es posible, reducirlo y mantenerlo bajo control.",
          "Los daños laborales pueden manifestarse como accidentes de trabajo, enfermedades profesionales o patologías relacionadas con la ergonomía y la organización. Un accidente produce una lesión con ocasión o por consecuencia del trabajo. La enfermedad profesional aparece por la exposición a actividades y agentes incluidos en el cuadro oficial. También deben atenderse la fatiga, las lumbalgias, el estrés u otros daños que, aunque se desarrollen de forma menos inmediata, pueden estar vinculados al trabajo.",
          "Los incidentes y los accidentes blancos son avisos importantes. En un incidente no se producen daños personales ni materiales, mientras que en un accidente blanco sí puede haber daños materiales, pero no lesiones. Ambos muestran que existía una situación peligrosa y deben analizarse para impedir que se repitan con consecuencias más graves.",
        ],
      },
      {
        title: "Cómo actúa la prevención",
        paragraphs: [
          "La Seguridad en el Trabajo trata de evitar accidentes actuando sobre máquinas, instalaciones, lugares y métodos de trabajo. La Higiene Industrial identifica, evalúa y controla contaminantes físicos, químicos y biológicos. La Ergonomía adapta el trabajo a las capacidades de la persona, y la Psicosociología aplicada interviene sobre la organización, la carga mental y las relaciones laborales. La Medicina del Trabajo vigila y protege la salud en relación con los riesgos existentes.",
          "No es lo mismo prevención que protección. La prevención intenta evitar que el riesgo exista o reducirlo en su origen. La protección limita las consecuencias cuando el riesgo no se ha podido eliminar. Además, la protección colectiva —por ejemplo, una barandilla— protege a varias personas y tiene prioridad sobre la individual. El EPI protege únicamente a quien lo lleva y se utiliza cuando las demás medidas no son suficientes.",
        ],
      },
    ],
    keyPoints: [
      "Un factor de riesgo es una condición de trabajo no controlada capaz de producir un daño.",
      "Los daños laborales incluyen accidentes, enfermedades profesionales y patologías ergonómicas o psicosociales.",
      "Los incidentes y accidentes blancos también deben investigarse porque revelan situaciones peligrosas.",
      "La Seguridad en el Trabajo previene accidentes y la Higiene Industrial controla agentes físicos, químicos y biológicos.",
      "La Ergonomía, la Psicosociología y la Medicina del Trabajo completan las disciplinas preventivas.",
    ],
    remember: "Prevenir es observar las condiciones de trabajo y actuar antes de que el riesgo se convierta en daño.",
  },
  {
    topicId: 2,
    overview: "La prevención no depende únicamente de la buena voluntad: está organizada por un conjunto de normas que reconoce derechos, asigna obligaciones y establece cómo debe gestionarse la seguridad. La empresa tiene el deber principal de protección, mientras que las personas trabajadoras deben participar y utilizar correctamente las medidas previstas.",
    notes: [
      {
        title: "Normas y principios preventivos",
        paragraphs: [
          "La norma básica es la Ley 31/1995 de Prevención de Riesgos Laborales. Se desarrolla mediante reglamentos, entre ellos el Real Decreto 39/1997, que regula los servicios de prevención. En construcción tiene especial importancia el Real Decreto 1627/1997, que fija disposiciones mínimas de seguridad y salud en las obras. Estas normas se complementan con otras disposiciones sobre equipos, lugares, señalización o agentes concretos.",
          "La acción preventiva sigue un orden lógico: evitar los riesgos, evaluar los que no puedan evitarse, combatirlos en su origen y adaptar el trabajo a la persona. También deben tenerse en cuenta la evolución de la técnica, la sustitución de lo peligroso y la planificación conjunta de medidas técnicas, organizativas y humanas. Siempre se antepone la protección colectiva a la individual.",
        ],
      },
      {
        title: "Derechos, deberes y organización",
        paragraphs: [
          "Toda persona trabajadora tiene derecho a una protección eficaz. Este derecho se corresponde con el deber empresarial de integrar la prevención, evaluar los riesgos, planificar las medidas y proporcionar equipos adecuados. La empresa también debe informar sobre los riesgos y emergencias, impartir formación teórica y práctica suficiente y específica del puesto, consultar a la plantilla y organizar la vigilancia de la salud respetando la intimidad.",
          "La persona trabajadora debe usar correctamente máquinas, herramientas, sustancias y equipos de protección; no debe inutilizar dispositivos de seguridad y ha de informar de inmediato sobre cualquier situación peligrosa. Ante un riesgo grave e inminente puede interrumpirse la actividad y abandonar el lugar si es necesario. La prevención funciona, por tanto, como una responsabilidad organizada en la que cada parte conoce y cumple su función.",
          "El plan de prevención integra la actividad preventiva en la gestión general de la empresa. Describe responsabilidades, procedimientos, recursos y modalidad organizativa. Sus instrumentos esenciales son la evaluación de riesgos, que determina qué puede causar daño y con qué importancia, y la planificación preventiva, que concreta medidas, responsables, plazos y recursos.",
        ],
      },
      {
        title: "Agentes y coordinación en construcción",
        paragraphs: [
          "En una obra intervienen varias figuras. El promotor encarga y financia la obra; el proyectista elabora el proyecto; el contratista asume ante el promotor la ejecución total o parcial; y el subcontratista realiza una parte por encargo del contratista. También pueden participar trabajadores autónomos. Cada agente conserva sus obligaciones y debe colaborar con los demás.",
          "La concurrencia de empresas crea interferencias: una actividad puede generar riesgos para trabajadores de otra. Por eso se exige coordinación de actividades empresariales, intercambio de información y aplicación coherente de medidas. Algunos trabajos —como los que presentan riesgo grave de caída, sepultamiento, alta tensión, explosivos o túneles— requieren una atención preventiva especialmente rigurosa.",
        ],
      },
    ],
    keyPoints: [
      "La prioridad de la acción preventiva es evitar los riesgos; los que no puedan evitarse deben evaluarse.",
      "El plan de prevención integra responsabilidades, procesos, procedimientos, modalidad preventiva y recursos.",
      "La evaluación de riesgos y la planificación de la actividad preventiva son los instrumentos esenciales del plan.",
      "La empresa debe informar, formar, proporcionar medios adecuados y organizar las emergencias y la vigilancia de la salud.",
      "En construcción destacan el Reglamento de los Servicios de Prevención y el Real Decreto 1627/1997.",
    ],
    remember: "La protección de la seguridad y la salud es un deber empresarial, pero la prevención necesita la participación de toda la plantilla.",
  },
  {
    topicId: 3,
    overview: "Esta unidad se centra en los riesgos más visibles de una obra: caídas, golpes, atrapamientos, circulación de maquinaria, electricidad e incendios. La mayoría se controla combinando un lugar de trabajo ordenado, protecciones colectivas, equipos en buen estado y procedimientos de uso seguros.",
    notes: [
      {
        title: "Lugares de trabajo, caídas y orden",
        paragraphs: [
          "Las zonas de trabajo y de paso deben mantenerse estables, iluminadas, accesibles y libres de obstáculos. Los materiales se acopian en lugares previstos sin invadir circulaciones ni salidas. El orden y la limpieza no son cuestiones estéticas: evitan tropiezos, caídas, golpes, pinchazos y dificultades durante una evacuación.",
          "Los huecos y desniveles se protegen preferentemente mediante sistemas colectivos, como barandillas resistentes o redes. El rodapié evita que herramientas y materiales caigan desde un nivel superior, y las marquesinas protegen las zonas inferiores frente a la caída de objetos. En zanjas y pozos debe evitarse el derrumbamiento de paredes mediante taludes, entibaciones u otros sistemas adecuados; los apeos sostienen provisionalmente elementos estructurales cuando es necesario.",
        ],
      },
      {
        title: "Máquinas, herramientas y elevación",
        paragraphs: [
          "Un equipo de trabajo es cualquier máquina, aparato, instrumento o instalación utilizado durante la actividad. Debe ser adecuado para la tarea, mantenerse en buenas condiciones y emplearse conforme a las instrucciones del fabricante. Los resguardos y dispositivos de seguridad deben permanecer colocados. Si aparece un defecto que compromete la seguridad, el equipo se retira del uso hasta su reparación o sustitución.",
          "Solo el personal formado y autorizado debe manejar los equipos que lo requieran. En los trabajos de elevación no se supera la carga máxima del equipo ni la de sus accesorios, y nadie debe permanecer bajo una carga suspendida. Cuando el operador no tenga visibilidad suficiente, una persona señalista guía la maniobra mediante instrucciones claras.",
          "La maquinaria móvil necesita un terreno firme y estable; cuando proceda se utilizan calzos o plataformas de apoyo. Al finalizar, se estaciona en la zona prevista, se detiene el motor, se aplica el freno y se apoyan los implementos en el suelo. Las áreas de operación se delimitan para impedir la entrada de peatones.",
        ],
      },
      {
        title: "Circulación, electricidad e incendio",
        paragraphs: [
          "El plan de circulación organiza recorridos, cruces, accesos y zonas de carga. Siempre que sea posible se separan físicamente las rutas peatonales de las de vehículos y maquinaria. La señalización, la iluminación, la velocidad adecuada y la presencia de señalistas en maniobras complejas completan la protección.",
          "El contacto eléctrico directo se produce al tocar una parte activa que normalmente tiene tensión. El indirecto ocurre al tocar una masa que se ha puesto accidentalmente en tensión por un fallo. Las instalaciones, cuadros, cables, tomas y protecciones deben revisarse; las reparaciones corresponden a personal competente y nunca se improvisan conexiones.",
          "Los combustibles y productos inflamables se almacenan en zonas específicas, ventiladas y señalizadas, alejadas de fuentes de calor o ignición. Deben existir medios de extinción apropiados y control de derrames. Cuando pueda formarse una atmósfera explosiva es necesaria una evaluación específica y equipos compatibles con ese riesgo.",
        ],
      },
    ],
    keyPoints: [
      "Los desniveles requieren protecciones colectivas como barandillas o redes; la caída de objetos se controla con rodapiés y marquesinas.",
      "Las zonas de paso deben permanecer acondicionadas, despejadas y separadas de acopios y equipos.",
      "Las máquinas se utilizan conforme al fabricante, con sus protectores y por personal autorizado y formado.",
      "Las rutas de peatones deben separarse de las zonas de circulación y operación de vehículos y maquinaria.",
      "Un equipo defectuoso se retira del uso hasta su reparación o sustitución.",
      "Las instalaciones eléctricas se revisan y los combustibles se almacenan en zonas señalizadas, alejadas de focos de ignición y con extinción adecuada.",
    ],
    remember: "Orden, separación de circulaciones, mantenimiento y protección colectiva son las bases para controlar los riesgos materiales.",
  },
  {
    topicId: 4,
    overview: "No todos los riesgos se ven de inmediato. El ruido, el polvo, las vibraciones, las posturas forzadas o una organización deficiente pueden dañar la salud tras una exposición repetida. Esta unidad reúne los riesgos ambientales, ergonómicos y psicosociales y explica cómo controlarlos desde su origen.",
    notes: [
      {
        title: "Agentes físicos, químicos y biológicos",
        paragraphs: [
          "Los agentes físicos son formas de energía presentes en el trabajo, como el ruido, las vibraciones, las radiaciones o las temperaturas extremas. El ruido puede producir pérdida auditiva y otros efectos; las vibraciones pueden transmitirse al sistema mano-brazo o al cuerpo entero; y el calor o el frío intensos pueden provocar estrés térmico. Se actúa reduciendo la emisión, aislando la fuente, manteniendo el equipo y limitando el tiempo de exposición.",
          "Los agentes químicos pueden presentarse como polvo, humo, gas, vapor o líquido. La vía respiratoria es una entrada especialmente importante. En construcción destacan la sílice cristalina respirable, generada al cortar o perforar hormigón, piedra o ladrillo, y el amianto en materiales antiguos. Debe evitarse generar polvo mediante métodos húmedos o extracción localizada. La información de la etiqueta y la ficha de datos de seguridad indica peligros, almacenamiento, manipulación y protección.",
          "Los agentes biológicos incluyen bacterias, hongos, virus y otros microorganismos. Pueden aparecer en aguas residuales, tierras, residuos o lugares contaminados. La prevención combina higiene, limpieza, control del foco, métodos de trabajo seguros y, cuando corresponda, vigilancia de la salud o vacunación.",
        ],
      },
      {
        title: "Carga física y ergonomía",
        paragraphs: [
          "La manipulación manual de cargas comprende levantar, empujar, arrastrar, transportar o sujetar objetos. Antes de hacerlo debe comprobarse si puede evitarse mediante una ayuda mecánica, como una carretilla, transpaleta o elevador. También influyen el peso, el agarre, la distancia al cuerpo, la altura, la frecuencia y el espacio disponible.",
          "Para levantar una carga se adopta una posición estable, se separan los pies, se flexionan las rodillas y se mantiene la espalda lo más recta posible. La carga se acerca al cuerpo y se eleva con la fuerza de las piernas. Los giros se realizan moviendo los pies, no retorciendo la cintura. Si el objeto es voluminoso o pesado, se pide ayuda.",
          "Las posturas forzadas y los movimientos repetitivos sobrecargan músculos, tendones y articulaciones. La altura de trabajo, el alcance, las herramientas y la duración de la tarea deben adaptarse a la persona. Alternar operaciones, introducir pausas y usar herramientas adecuadas ayuda a reducir la fatiga.",
        ],
      },
      {
        title: "Carga mental y riesgos psicosociales",
        paragraphs: [
          "La carga mental depende de la atención exigida, el ritmo, la cantidad y dificultad de la información y el tiempo disponible. Si las demandas superan de forma continuada los recursos de la persona pueden aparecer fatiga, errores y estrés. El burnout es una consecuencia del estrés laboral crónico y se relaciona con agotamiento, pérdida de motivación y distanciamiento del trabajo.",
          "Los riesgos psicosociales no se resuelven pidiendo a la persona que aguante más. Debe revisarse la organización: cargas y ritmos realistas, funciones claras, autonomía suficiente, comunicación, participación y apoyo. También son necesarios procedimientos para prevenir la violencia o el acoso y resolver conflictos de forma temprana.",
        ],
      },
    ],
    keyPoints: [
      "Frente a ruido, vibraciones, radiaciones o temperaturas extremas se actúa sobre la fuente, se limita la exposición y se mantiene el equipo.",
      "Los agentes químicos deben sustituirse cuando sea posible, almacenarse según su compatibilidad y manipularse siguiendo la ficha de seguridad.",
      "La ventilación, la extracción localizada y los métodos húmedos ayudan a reducir contaminantes como el polvo.",
      "Las medidas higiénicas y, cuando proceda, la vacunación ayudan a controlar los agentes biológicos.",
      "Para mover cargas se priorizan ayudas mecánicas; al levantar, se flexionan las rodillas, se mantiene la espalda recta y la carga cerca del cuerpo.",
      "Una buena organización adapta ritmo y exigencias, favorece autonomía y participación y prevé canales para resolver conflictos.",
    ],
    remember: "Primero se actúa sobre la fuente y la organización; los equipos de protección individual son una medida complementaria.",
  },
  {
    topicId: 5,
    overview: "Esta unidad enseña a pasar de la observación a la acción: identificar un peligro, valorar el riesgo y decidir qué medida corresponde. También reúne recursos que ayudan a controlar situaciones normales y de emergencia, como las protecciones, la señalización, la evacuación y la vigilancia de la salud.",
    notes: [
      {
        title: "Evaluación elemental de riesgos",
        paragraphs: [
          "La evaluación de riesgos es el proceso dirigido a estimar la magnitud de aquellos riesgos que no se han podido evitar. Su finalidad no es producir un documento sin más, sino obtener la información necesaria para decidir medidas y prioridades. La valoración combina la probabilidad de que ocurra el daño con la severidad de sus posibles consecuencias.",
          "El personal con funciones de nivel básico puede realizar evaluaciones elementales cuando la apreciación es directa y no se necesitan mediciones, cálculos, ensayos o interpretaciones complejas. La secuencia consiste en observar la tarea, identificar peligros, comprobar si los riesgos están controlados y proponer medidas sencillas. Si existe duda, el riesgo es importante o hace falta una evaluación especializada, se comunica a personal cualificado.",
        ],
      },
      {
        title: "Protección y señalización",
        paragraphs: [
          "Las medidas deben seguir una jerarquía: eliminar el riesgo, controlarlo en el origen, utilizar protección colectiva y recurrir al EPI para el riesgo residual. Un EPI tiene que ser adecuado al riesgo, compatible con otros equipos, ajustarse a la persona y utilizarse y mantenerse según sus instrucciones. Entregar un casco o un arnés no sustituye una protección colectiva que sea técnicamente posible.",
          "La señalización llama la atención, informa u orienta, pero tampoco elimina el riesgo. Las señales de advertencia son triangulares y amarillas; las de prohibición son redondas, blancas y rojas; y las de obligación, redondas y azules. Las señales verdes indican salvamento o socorro y las rojas localizan medios contra incendios. En maniobras también pueden emplearse señales gestuales normalizadas.",
        ],
      },
      {
        title: "Emergencias, espacios confinados y salud",
        paragraphs: [
          "La empresa debe prever posibles emergencias, medios de alarma, primeros auxilios, lucha contra incendios y evacuación. Un conato puede dominarse rápidamente con los medios de la zona; una emergencia de mayor alcance exige más recursos y puede requerir evacuación. Evacuar significa salir de forma ordenada por rutas previstas hasta un lugar seguro y seguir las instrucciones del personal responsable.",
          "Un espacio confinado tiene accesos limitados, ventilación desfavorable y posibilidad de atmósferas peligrosas, y no está diseñado para una ocupación continua. No se entra sin procedimiento, autorización, evaluación atmosférica, ventilación, vigilancia exterior y medios de rescate adecuados. Una intervención improvisada puede convertir también a quien intenta ayudar en víctima.",
          "La vigilancia de la salud comprueba cómo influyen las condiciones laborales en las personas y ayuda a detectar daños tempranos. Los reconocimientos son, con carácter general, voluntarios, salvo los supuestos establecidos legalmente. Los datos médicos son confidenciales: la empresa recibe únicamente las conclusiones necesarias sobre aptitud y medidas preventivas.",
        ],
      },
    ],
    keyPoints: [
      "El nivel básico puede realizar evaluaciones elementales por apreciación directa, sin cálculos, ensayos ni análisis complejos.",
      "La secuencia elemental es identificar el riesgo, comprobar si está controlado y establecer medidas sencillas cuando proceda.",
      "La protección colectiva tiene prioridad sobre el EPI, que protege únicamente a quien lo utiliza.",
      "Las señales de advertencia son triangulares y amarillas; las de prohibición y obligación son redondas; salvamento es verde e incendios, rojo.",
      "La evacuación debe ser organizada y conducir a un lugar seguro; un conato puede controlarse con medios propios de la zona.",
      "La vigilancia de la salud es complementaria al resto de disciplinas y los reconocimientos son normalmente voluntarios, salvo excepciones legales.",
    ],
    remember: "Si una situación supera las competencias del nivel básico, hay que comunicarla y colaborar con personal preventivo cualificado.",
  },
  {
    topicId: 6,
    overview: "La seguridad de una obra necesita organización y seguimiento, no solo medidas aisladas. Los documentos preventivos deben adaptarse a la ejecución real, los agentes han de coordinarse y los riesgos deben revisarse cada día. Investigar sucesos e incidencias permite corregir fallos antes de que vuelvan a repetirse.",
    notes: [
      {
        title: "Documentos preventivos de la obra",
        paragraphs: [
          "En las obras con proyecto, el promotor hace que se elabore el estudio o estudio básico de seguridad y salud que corresponda. A partir de él, cada contratista prepara su plan de seguridad y salud, donde analiza, desarrolla y complementa las previsiones según su sistema real de ejecución. El plan debe estar aprobado antes del comienzo de los trabajos y mantenerse actualizado cuando cambian procedimientos o condiciones.",
          "En una obra sin proyecto no existe estudio ni plan de seguridad y salud en ese mismo sentido. La prevención se organiza mediante la evaluación de riesgos y la planificación preventiva de las empresas intervinientes, junto con la coordinación necesaria. En ambos casos, el documento tiene que reflejar la realidad de la obra; no basta con conservar un modelo genérico.",
        ],
      },
      {
        title: "Responsabilidades, recursos y control",
        paragraphs: [
          "El promotor realiza las designaciones y encargos que le corresponden. La dirección facultativa dirige y controla técnicamente la ejecución, y el coordinador de seguridad y salud coordina la aplicación de los principios preventivos cuando su presencia es obligatoria. Contratistas, subcontratistas y autónomos deben aplicar las medidas que les afecten y cooperar entre sí.",
          "La presencia de un recurso preventivo se exige en determinadas actividades o cuando concurren condiciones que agravan el riesgo. Su tarea es vigilar el cumplimiento de las medidas previstas y debe permanecer mientras dure la actividad. Necesita como mínimo formación de nivel básico, además del conocimiento, cualificación y experiencia adecuados; su presencia no elimina la responsabilidad del resto de la organización.",
          "Contratistas y subcontratistas deben cumplir los requisitos de acreditación e inscripción en el Registro de Empresas Acreditadas. El contratista comunica la apertura del centro antes de iniciar los trabajos y, cuando existe subcontratación, mantiene en obra el libro correspondiente con su registro cronológico. Este libro debe conservarse durante cinco años después de finalizar su participación.",
        ],
      },
      {
        title: "Investigación y prevención diaria",
        paragraphs: [
          "Investigar un accidente no consiste en buscar culpables, sino en reconstruir hechos, identificar causas inmediatas y de fondo y establecer medidas correctoras. Deben recogerse datos pronto, observar el lugar y escuchar testimonios basados en hechos. También conviene investigar incidentes y accidentes blancos, porque ofrecen información preventiva sin que haya sido necesario sufrir una lesión.",
          "La prevención cotidiana se apoya en rutinas sencillas: protegerse uno mismo, comprobar que los compañeros estén protegidos, observar el tajo antes de empezar y comunicar los riesgos detectados al mando. Si una condición no puede corregirse de inmediato, debe controlarse o señalizarse y evitar que la tarea continúe de forma insegura.",
        ],
      },
    ],
    keyPoints: [
      "En obras con proyecto, el promotor hace elaborar el estudio de seguridad y cada contratista prepara su plan de seguridad y salud.",
      "En obras sin proyecto se aplican la evaluación de riesgos y la planificación preventiva de las empresas intervinientes.",
      "El recurso preventivo vigila las actividades que requieren su presencia y permanece mientras duren.",
      "El recurso preventivo necesita al menos formación de nivel básico, además de conocimientos y experiencia adecuados a la actividad.",
      "El libro de subcontratación registra cronológicamente las subcontrataciones y debe mantenerse disponible y actualizado.",
      "Investigar accidentes, incidentes y accidentes blancos permite detectar causas e implantar medidas correctoras.",
    ],
    remember: "Las cuatro rutinas básicas son protegerse, comprobar la protección de los compañeros, observar el tajo y comunicar los riesgos.",
  },
  {
    topicId: 7,
    overview: "La prevención también es participación. Las personas trabajadoras conocen de primera mano las tareas y sus dificultades, por lo que deben ser informadas, consultadas y representadas. Junto a los órganos internos de la empresa existen organismos públicos y entidades del sector que asesoran, vigilan y promueven la mejora preventiva.",
    notes: [
      {
        title: "Delegados y participación de la plantilla",
        paragraphs: [
          "Los delegados de prevención son representantes de las personas trabajadoras con funciones específicas en seguridad y salud. Su número depende del tamaño de la plantilla. Colaboran con la dirección, promueven la cooperación, son consultados sobre decisiones preventivas y vigilan el cumplimiento de la normativa.",
          "Para desarrollar sus funciones pueden acceder a información y documentación preventiva con los límites de confidencialidad correspondientes, visitar los lugares de trabajo y acompañar a técnicos o a la Inspección en determinadas actuaciones. La consulta debe realizarse antes de adoptar decisiones que puedan tener efectos importantes sobre la seguridad y la salud.",
        ],
      },
      {
        title: "Comité de Seguridad y Salud",
        paragraphs: [
          "El Comité de Seguridad y Salud es el órgano paritario y colegiado de consulta periódica en materia preventiva. Es paritario porque está formado por el mismo número de delegados de prevención y representantes de la empresa. Permite estudiar la situación preventiva, debatir problemas y participar en la elaboración, puesta en práctica y evaluación de planes y programas.",
          "No sustituye las obligaciones empresariales ni el trabajo técnico del servicio de prevención. Su valor está en crear un espacio estable de cooperación, análisis y seguimiento. En empresas o centros con seis o más personas trabajadoras, la participación preventiva se canaliza a través de la representación existente.",
        ],
      },
      {
        title: "Organismos y entidades de apoyo",
        paragraphs: [
          "La Inspección de Trabajo y Seguridad Social vigila el cumplimiento de la normativa y puede requerir correcciones o proponer responsabilidades. El Instituto Nacional de Seguridad y Salud en el Trabajo es el órgano científico-técnico estatal especializado. La Comisión Nacional de Seguridad y Salud permite la participación institucional, y los organismos autonómicos desarrollan funciones técnicas en sus territorios.",
          "También intervienen autoridades sanitarias y órganos de seguridad industrial dentro de sus competencias. Las mutuas colaboradoras participan en la gestión de determinadas prestaciones de la Seguridad Social y desarrollan actividades previstas legalmente.",
          "En el sector destaca la Fundación Laboral de la Construcción, entidad paritaria y sin ánimo de lucro creada por el convenio colectivo. Sus objetivos incluyen fomentar la formación profesional, la seguridad y salud y la mejora del empleo. Entre sus actuaciones se encuentra la Tarjeta Profesional de la Construcción.",
        ],
      },
    ],
    keyPoints: [
      "El número de delegados de prevención depende del tamaño de la plantilla.",
      "El Comité de Seguridad y Salud es un órgano paritario y colegiado de consulta periódica.",
      "La Inspección de Trabajo vigila el cumplimiento y el INSST actúa como organismo científico-técnico estatal.",
      "La CNSST permite la participación institucional y los organismos autonómicos desarrollan funciones técnicas en su territorio.",
      "Las mutuas y la Fundación Laboral de la Construcción son entidades privadas sin ánimo de lucro vinculadas a la seguridad y salud.",
    ],
    remember: "La prevención funciona mejor cuando las decisiones se consultan y empresa, plantilla y administraciones cooperan.",
  },
  {
    topicId: 8,
    overview: "Los primeros auxilios son la atención inmediata que se presta hasta la llegada de asistencia especializada. Su objetivo es conservar la vida, evitar que las lesiones empeoren y facilitar la recuperación. Para ayudar con seguridad hay que mantener la calma, respetar un orden y no realizar maniobras que no se conocen.",
    notes: [
      {
        title: "Organización y conducta PAS",
        paragraphs: [
          "La empresa debe prever los primeros auxilios según el tamaño de la obra, los riesgos existentes y la facilidad de acceso de los servicios externos. Debe designar personal, proporcionar formación, disponer de material y coordinarse con emergencias para conseguir una respuesta rápida. La información sobre teléfonos, accesos y puntos de encuentro debe estar disponible.",
          "Ante un accidente se aplica siempre la conducta PAS. Proteger significa asegurar la zona para impedir nuevos daños a la víctima, a quien auxilia y a terceras personas. Activar o Avisar consiste en llamar a emergencias y explicar con claridad el lugar, lo ocurrido, el número y estado aparente de las víctimas y los riesgos presentes. Solo después se pasa a Socorrer, actuando según la prioridad y los conocimientos disponibles.",
        ],
      },
      {
        title: "Valoración y actuación inicial",
        paragraphs: [
          "La evaluación primaria busca amenazas inmediatas para la vida. Se comprueba si la persona responde y si respira normalmente. Si está inconsciente pero respira, se vigila y, cuando no exista una contraindicación, se coloca en posición lateral de seguridad. Si no responde y no respira con normalidad, se activa el sistema de emergencias y se inicia la reanimación cardiopulmonar.",
          "La RCP se basa en compresiones torácicas y, si quien auxilia sabe y puede realizarlas, ventilaciones. Un desfibrilador externo automático se utiliza siguiendo sus instrucciones cuando está disponible. La asistencia se mantiene hasta que llegue ayuda, la víctima recupere signos de vida o resulte imposible continuar.",
          "Después de asegurar las funciones vitales se realiza la evaluación secundaria, buscando lesiones de manera ordenada. Una hemorragia externa se controla inicialmente con presión directa y material limpio. Una fractura sospechada se inmoviliza en la posición encontrada. Las quemaduras térmicas se enfrían con agua corriente fresca o templada, sin pomadas ni retirada de ropa adherida. Un objeto clavado no se extrae: se estabiliza y se solicita ayuda.",
        ],
      },
      {
        title: "Traslado, botiquín y medios",
        paragraphs: [
          "No se mueve a una persona accidentada sin necesidad, especialmente si puede existir una lesión de columna. El traslado es la última etapa de la asistencia y debe realizarse con medios y personal adecuados. Solo una situación de peligro inmediato puede justificar apartar a la víctima antes de la llegada de ayuda.",
          "Toda obra debe disponer, como mínimo, de un botiquín con material de cura, instrumental y elementos auxiliares apropiados, accesible y revisado. Debe reponerse lo utilizado y comprobarse la caducidad. Cuando la obra supera 50 trabajadores se exige un local de primeros auxilios; también puede ser necesario con una plantilla menor si lo aconsejan el tipo de actividad o la distancia a la asistencia.",
          "La respuesta se integra en el plan de emergencia. Una emergencia general puede requerir todos los medios internos, ayuda exterior y la evacuación total. Por ello, además de saber socorrer, es esencial conocer la alarma, las rutas de salida y el punto de reunión.",
        ],
      },
    ],
    keyPoints: [
      "La empresa debe designar personal, proporcionar formación y material y coordinarse con los servicios externos.",
      "La conducta PAS se sigue siempre en este orden: Proteger, Activar o Avisar y Socorrer.",
      "La evaluación primaria comprueba consciencia y respiración; si es necesario se inicia la RCP.",
      "Después se realiza la evaluación secundaria para localizar hemorragias, fracturas y otras lesiones por prioridad.",
      "No se mueve innecesariamente a la víctima: el traslado es la última etapa y debe hacerse con medios adecuados.",
      "Toda obra debe disponer al menos de botiquín; el local de primeros auxilios se exige al superar 50 trabajadores o cuando las circunstancias lo requieran.",
    ],
    remember: "Antes de ayudar, protege la zona. Después avisa con información clara y socorre sin exceder tus conocimientos.",
  },
];

function mulberry32(seed: number) {
  return () => {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  const random = mulberry32(seed);
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

export function buildTest(topic: Topic, testNumber: number): Question[] {
  const seed = topic.id * 1009 + testNumber * 7919;
  return shuffled(topic.facts, seed).slice(0, 15).map((fact, index) => {
    const reverse = (index + testNumber) % 3 === 0;
    const distractors = shuffled(topic.facts.filter((item) => item.term !== fact.term), seed + index * 97).slice(0, 3);
    const raw = reverse ? [fact.term, ...distractors.map((item) => item.term)] : [fact.definition, ...distractors.map((item) => item.definition)];
    const options = shuffled(raw, seed + index * 193);
    const answer = reverse ? fact.term : fact.definition;
    return {
      id: `${topic.id}-${testNumber}-${index + 1}`,
      prompt: reverse ? `¿A qué concepto corresponde esta definición?\n“${fact.definition}”` : `¿Cuál es la definición correcta de “${fact.term}”?`,
      options,
      correct: options.indexOf(answer),
      explanation: `${fact.term}: ${fact.definition}`,
      concept: fact.term,
    };
  });
}
