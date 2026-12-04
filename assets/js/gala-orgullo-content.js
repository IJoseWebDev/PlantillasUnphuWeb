/**
 * Gala Orgullo UNPHU 2026 — contenido editable
 *
 * Fuente única de los datos que se repiten entre el selector de pilares,
 * el programa de entrega y las piezas por pilar. Los textos salen de la
 * landing de referencia. Lo que allí sigue sin URL se conserva como estado
 * pendiente y no debe convertirse en un enlace ni en un reproductor.
 */
(function () {
    'use strict';

    var IMAGES = {
        salon: 'https://hercules-cdn.com/cdn-cgi/image/w=2048,quality=85,fit=scale-down,format=auto/file_r2M6nVfvBEd2wvDuR2zaetId',
        galardon: 'https://hercules-cdn.com/cdn-cgi/image/w=1400,quality=85,fit=scale-down,format=auto/file_Bmyp6whACLjxt9pwdLIcltU7',
        publico: 'https://hercules-cdn.com/cdn-cgi/image/w=1400,quality=85,fit=scale-down,format=auto/file_ore9Qb8Yq7mgCOF6MXu64nn8',
        podio: 'https://hercules-cdn.com/cdn-cgi/image/w=1400,quality=85,fit=scale-down,format=auto/file_OzEmF74ReQdtStXD5twNbGTd'
    };

    window.GALA_ORGULLO = {
        images: IMAGES,
        programRange: '6:17 p. m. – 7:00 p. m.',
        protocolNote: 'Nota de protocolo: Rafael Blanco ofreció las palabras en representación de los galardonados.',
        pillars: [
            {
                id: 'excelencia',
                numeral: 'I',
                title: 'Excelencia con Evidencia',
                time: '6:17 – 6:28 p. m.',
                presenter: 'Arq. Miguel Fiallo Calderón',
                summary: 'Egresados cuya trayectoria profesional demuestra resultados medibles y estándares de calidad que enaltecen a la UNPHU.',
                still: IMAGES.galardon,
                video: '2hj6HRDm83A',
                honorees: [
                    {
                        number: 1,
                        name: 'Daniel Vicente Taveras',
                        description: 'Reconocido por una carrera de logros sostenidos y medibles, ejemplo de rigor profesional y compromiso con la calidad.'
                    },
                    {
                        number: 2,
                        name: 'Evelyn Adams',
                        description: 'Distinguida por su liderazgo y por resultados que han marcado la diferencia en su campo de ejercicio.'
                    },
                    {
                        number: 3,
                        name: 'Janina Mercedes Rosado Peralta',
                        description: 'Galardonada por una trayectoria de excelencia que eleva el nombre de la universidad dentro y fuera del país.'
                    },
                    {
                        number: 4,
                        name: 'María Elena Vásquez',
                        description: 'Homenajeada por su dedicación constante y por una obra profesional sustentada en evidencia y disciplina.'
                    },
                    {
                        number: 5,
                        name: 'Rafael Blanco',
                        description: 'Reconocido por su sobresaliente desempeño profesional. Ofreció las palabras en representación de los galardonados.',
                        isSpeaker: true
                    },
                    {
                        number: 6,
                        name: 'Dr. Ramón Tallaj',
                        description: 'Distinguido por su destacada carrera en el área de la salud y su impacto en miles de vidas.'
                    }
                ]
            },
            {
                id: 'legado',
                numeral: 'II',
                title: 'Legado Vivo',
                time: '6:28 – 6:37 p. m.',
                presenter: 'Lic. Rosa Milagros Abreu Debord',
                summary: 'Egresados cuya obra trasciende generaciones y mantiene vivo el espíritu fundacional de la universidad.',
                still: IMAGES.salon,
                video: '5dGmOJ7z22s',
                honorees: [
                    {
                        number: 7,
                        name: 'Ana María Pellerano Paradas',
                        description: 'Homenajeada por una obra que perdura y sigue inspirando a nuevas generaciones de profesionales.'
                    },
                    {
                        number: 8,
                        name: 'Freddy Natiaski Marmolejos',
                        description: 'Reconocido por un legado de servicio y de aportes duraderos a su profesión y a la sociedad.'
                    },
                    {
                        number: 9,
                        name: 'Jaime Óscar González Hernández',
                        description: 'Distinguido por una trayectoria que es memoria viva de los valores de la UNPHU.'
                    },
                    {
                        number: 10,
                        name: 'Reymond Alberto Martínez Núñez',
                        description: 'Galardonado por su huella profesional y su contribución constante al desarrollo del país.'
                    }
                ]
            },
            {
                id: 'humanismo',
                numeral: 'III',
                title: 'Humanismo Sostenible',
                time: '6:37 – 6:45 p. m.',
                presenter: 'Dra. Patricia Matos Lluberes',
                summary: 'Egresados que ponen a las personas y al planeta en el centro de su labor, honrando el humanismo que nos define.',
                still: IMAGES.publico,
                video: 'qgBOwyDdkz8',
                honorees: [
                    {
                        number: 11,
                        name: 'Elízabeth Marisol Pérez Duval',
                        description: 'Reconocida por un ejercicio profesional guiado por la empatía, la ética y el servicio a los demás.'
                    },
                    {
                        number: 12,
                        name: 'Sina del Rosario',
                        description: 'Distinguida por iniciativas que combinan sensibilidad humana y visión de sostenibilidad.'
                    },
                    {
                        number: 13,
                        name: 'Virginia Cabral',
                        description: 'Homenajeada por su compromiso con el bienestar colectivo y el desarrollo responsable.'
                    }
                ]
            },
            {
                id: 'innovacion',
                numeral: 'IV',
                title: 'Innovación con Propósito',
                time: '6:45 – 6:53 p. m.',
                presenter: 'Lic. Claudia Acra',
                summary: 'Egresados que transforman ideas en soluciones con impacto real, abriendo caminos nuevos con sentido.',
                still: IMAGES.podio,
                video: 'LvszWZDChsg',
                honorees: [
                    {
                        number: 14,
                        name: 'Jeanet Francisco Ulloa',
                        description: 'Reconocida por impulsar soluciones creativas que responden a necesidades reales.'
                    },
                    {
                        number: 15,
                        name: 'Jesús Leonardo de la Cruz Cruz',
                        description: 'Distinguido por su visión innovadora y su capacidad de convertir ideas en resultados.'
                    },
                    {
                        number: 16,
                        name: 'Juan Miguel Bisso',
                        description: 'Galardonado por proyectos que combinan creatividad, tecnología y propósito.'
                    }
                ]
            },
            {
                id: 'comunidad',
                numeral: 'V',
                title: 'Comunidad que Trasciende',
                time: '6:53 – 7:00 p. m.',
                presenter: 'Ing. Walter Lendor',
                summary: 'Egresados cuyo trabajo fortalece comunidades y deja una huella que va más allá de lo profesional.',
                still: IMAGES.galardon,
                video: 'nes4S7wmwU0',
                honorees: [
                    {
                        number: 17,
                        name: 'Dr. Rafael Ortiz Quezada',
                        description: 'Homenajeado por su vocación de servicio y su aporte sostenido a la comunidad.'
                    },
                    {
                        number: 18,
                        name: 'Thaís Herrera',
                        description: 'Reconocida por construir redes de apoyo y oportunidades que transforman su entorno.'
                    }
                ]
            }
        ],
        gallery: [
            {
                src: 'https://firebasestorage.googleapis.com/v0/b/unphu-content-management.firebasestorage.app/o/banco-imagenes%2F1796307423387_ahfb8xqoo05.webp?alt=media',
                alt: 'Foto grupal de los galardonados en el escenario de Gala Orgullo UNPHU 2026',
                featured: true
            },
            {
                src: 'https://firebasestorage.googleapis.com/v0/b/unphu-content-management.firebasestorage.app/o/banco-imagenes%2F1796307426606_v39uo2xuuk.webp?alt=media',
                alt: 'Cinco galardonados posan frente al emblema de los 60 años de la UNPHU'
            },
            {
                src: 'https://firebasestorage.googleapis.com/v0/b/unphu-content-management.firebasestorage.app/o/banco-imagenes%2F1796307425892_i41kzxamxd7.webp?alt=media',
                alt: 'Cuatro galardonados posan con sus reconocimientos en la gala'
            },
            {
                src: 'https://firebasestorage.googleapis.com/v0/b/unphu-content-management.firebasestorage.app/o/banco-imagenes%2F1796308876901_6j6ib723brg.webp?alt=media',
                alt: 'Cuatro galardonados frente al emblema de aniversario de la UNPHU'
            },
            {
                src: null,
                href: 'https://drive.google.com/drive/folders/1g4UmkRsNWaT_DAnWtwUd7yRv24w9Q0xE',
                label: 'Ver más fotos'
            }
        ],
        videos: [
            {
                title: 'Resumen de la Gala Orgullo UNPHU 2026',
                tag: 'Video oficial',
                image: IMAGES.salon,
                url: 'https://www.youtube.com/embed/DQEg82Ha3z8',
                status: 'Próximamente'
            },
            {
                title: 'Videos de los galardonados',
                tag: '18 historias',
                image: IMAGES.galardon,
                url: null,
                status: 'Próximamente'
            },
            {
                title: 'Entrevistas',
                tag: 'Voces de la noche',
                image: IMAGES.publico,
                url: null,
                status: 'Próximamente'
            }
        ],
        press: [
            {
                outlet: 'UNPHU',
                title: 'Gala Orgullo UNPHU 2026: un reconocimiento a la trayectoria y el legado de sus egresados',
                url: 'https://unphu.edu.do/noticias/articulo/Q33vLDWQA1VupM5s9sOT',
                image: 'https://firebasestorage.googleapis.com/v0/b/unphu-content-management.firebasestorage.app/o/news%2FQ33vLDWQA1VupM5s9sOT%2Fgallery%2Fgallery-1795722732827_avvasxj4udm.jpeg?alt=media&token=53a67301-0801-4f87-bcf9-e72157bdb456'
            },
            {
                outlet: 'RC Noticias',
                title: 'UNPHU reconocerá a 18 egresados destacados durante la Gala Orgullo UNPHU 2026',
                url: 'https://robertocavada.com/unphu-reconocera-a-18-egresados-destacados-durante-la-gala-orgullo-unphu-2026/',
                image: 'https://robertocavada.com/wp-content/uploads/2026/11/IMG-20261124-WA0103.jpg'
            },
            {
                outlet: 'Diario Libre',
                title: 'Unphu reconoce a 18 egresados destacados en su primera Gala Orgullo',
                url: 'https://www.diariolibre.com/revista/sociales/2026/11/25/unphu-celebra-su-primera-gala-orgullo/3731864',
                image: 'https://resources.diariolibre.com/images/2026/11/26/unphu-celebra-su-primera-gala-orgullo-d2e95879-focus-0-0-1200-675_wam.jpg'
            },
            {
                outlet: 'El Nuevo Diario',
                title: 'Unphu reconoce a 18 egresados por sus aportes en distintos sectores',
                url: 'https://elnuevodiario.com.do/unphu-reconoce-a-18-egresados-por-sus-aportes-en-distintos-sectores/',
                image: 'https://i0.wp.com/nuevodiario-assets.s3.us-east-2.amazonaws.com/wp-content/uploads/2026/11/UNPHU-reconoce-a-18-egresados-por-sus-aportes-en-distintos-sectores-Foto-Napoleon-Marte-2.jpeg?resize=1200%2C856&quality=80&ssl=1'
            },
            {
                outlet: 'Oh Magazine',
                title: 'Gala Orgullo UNPHU 2026: un reconocimiento a la trayectoria y el legado de sus egresados',
                url: 'https://ohmagazinerd.com/gala-orgullo-unphu-2026-un-reconocimiento-a-la-trayectoria-y-el-legado-de-sus-egresados/',
                image: 'https://ohmagazinerd.com/wp-content/uploads/2026/11/IMG_1771.jpeg'
            },
            {
                outlet: 'Noticias SIN',
                title: 'Gala Orgullo Unphu 2026: un reconocimiento a la trayectoria y el legado de sus egresados',
                url: 'https://noticiassin.com/pais/nacional/2026/11/26/gala-orgullo-unphu-2026-reconoce-a-18-egresados-distinguidos-2177353/',
                image: 'https://multimedia.noticiassin.com/wp-content/uploads/2026/11/Egresados-galardonados-en-de-la-Gala-Orgullo-UNPHU-2026-1200x675.webp'
            }
        ]
    };
})();
