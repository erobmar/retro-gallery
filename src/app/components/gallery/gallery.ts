import { Component, signal, computed } from '@angular/core';
import { GalleryImage } from '../../models/gallery-image';
import { ImageCard } from '../image-card/image-card';
import { ImageViewer } from '../image-viewer/image-viewer';

@Component({
  selector: 'app-gallery',
  imports: [ImageCard, ImageViewer],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {

  protected readonly selectedImage = signal<GalleryImage | null>(null);

  protected readonly images: GalleryImage[] = [

  // ZX SPECTRUM

  {
    id: 1,
    src: 'images/manic-miner.jpg',
    title: 'Manic Miner',
    platform: 'ZX Spectrum',
    year: 1983,
    description: 'Un clásico de las plataformas creado por Matthew Smith. El minero Willy debe recorrer veinte cavernas, recoger diferentes objetos y evitar numerosos peligros antes de agotar su suministro de oxígeno. Su dificultad y diseño de niveles lo convirtieron en un referente del ZX Spectrum.'
  },
  {
    id: 2,
    src: 'images/jet-set-willy.jpg',
    title: 'Jet Set Willy',
    platform: 'ZX Spectrum',
    year: 1984,
    description: 'Tras enriquecerse en Manic Miner, Willy celebra una fiesta en su mansión y debe recoger todos los objetos desperdigados por sus habitaciones. Esta secuela amplía la fórmula original mediante una estructura de exploración no lineal, numerosas pantallas conectadas y un peculiar sentido del humor.'
  },
  {
    id: 3,
    src: 'images/knight-lore.jpg',
    title: 'Knight Lore',
    platform: 'ZX Spectrum',
    year: 1984,
    description: 'Una aventura de Ultimate Play the Game que emplea la perspectiva isométrica mediante su tecnología Filmation. El protagonista debe explorar un castillo y reunir los ingredientes necesarios para romper una maldición que lo transforma en hombre lobo durante la noche. Combina exploración, plataformas y puzles.'
  },
  {
    id: 4,
    src: 'images/saboteur.jpg',
    title: 'Saboteur!',
    platform: 'ZX Spectrum',
    year: 1985,
    description: 'Desarrollado por Clive Townsend y publicado por Durell Software, combina acción, sigilo y exploración. El jugador controla a un ninja encargado de infiltrarse en unas instalaciones protegidas, recuperar un disco con información confidencial y escapar antes de que se agote el tiempo disponible.'
  },
  {
    id: 5,
    src: 'images/head-over-heels.jpg',
    title: 'Head Over Heels',
    platform: 'ZX Spectrum',
    year: 1987,
    description: 'Aventura isométrica protagonizada por dos criaturas con habilidades complementarias. Head destaca por su capacidad de salto, mientras que Heels posee mayor velocidad. El jugador debe aprovechar las características de ambos personajes, por separado o conjuntamente, para superar obstáculos y resolver los numerosos puzles.'
  },
  {
    id: 6,
    src: 'images/chuckie-egg.jpg',
    title: 'Chuckie Egg',
    platform: 'ZX Spectrum',
    year: 1983,
    description: 'Un juego de plataformas en el que el jugador debe recoger huevos repartidos por diferentes escenarios mientras evita a las aves que los custodian. Su combinación de escaleras, plataformas, saltos precisos y dificultad creciente proporciona una experiencia arcade sencilla de aprender pero difícil de dominar.'
  },
  {
    id: 7,
    src: 'images/la-abadia-del-crimen.jpg',
    title: 'La Abadía del Crimen',
    platform: 'ZX Spectrum',
    year: 1988,
    description: 'Obra de Paco Menéndez y Juan Delcán inspirada en la novela El nombre de la rosa. El jugador debe investigar unos misteriosos crímenes en una abadía medieval mientras respeta sus estrictos horarios. Su perspectiva isométrica y ambientación constituyen un referente de la edad de oro del software español.'
  },

  // COMMODORE AMIGA

  {
    id: 8,
    src: 'images/another-world.jpg',
    title: 'Another World',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Creado por Éric Chahi, narra la historia de un científico transportado accidentalmente a un mundo hostil. Combina acción, plataformas y resolución de puzles mediante una presentación cinematográfica, gráficos poligonales y una narrativa que transmite gran parte de la historia sin recurrir a diálogos.'
  },
  {
    id: 9,
    src: 'images/lotus-turbo-challenge-2.jpg',
    title: 'Lotus Turbo Challenge 2',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Juego de conducción desarrollado por Magnetic Fields que propone recorrer diferentes carreteras y superar puntos de control antes de que termine el tiempo. Sus cambios de ambientación, condiciones meteorológicas y modalidad para dos jugadores proporcionan variedad a una experiencia centrada en la velocidad.'
  },
  {
    id: 10,
    src: 'images/sensible-soccer.jpg',
    title: 'Sensible Soccer',
    platform: 'Commodore Amiga',
    year: 1992,
    description: 'Desarrollado por Sensible Software, ofrece partidos de fútbol rápidos mediante una perspectiva aérea y un sistema de control sencillo. El reducido tamaño de los jugadores permite visualizar buena parte del campo y favorece un estilo de juego basado en pases, anticipación y velocidad.'
  },
  {
    id: 11,
    src: 'images/the-secret-of-monkey-island.jpg',
    title: 'The Secret of Monkey Island',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Aventura gráfica de Lucasfilm Games protagonizada por Guybrush Threepwood, un joven aspirante a pirata. El jugador explora escenarios caribeños, conversa con personajes extravagantes y resuelve puzles mediante el sistema SCUMM. Destaca por sus diálogos humorísticos y su particular interpretación de las aventuras de piratas.'
  },
  {
    id: 12,
    src: 'images/lemmings.jpg',
    title: 'Lemmings',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Juego de puzles desarrollado por DMA Design en el que debemos conducir a un grupo de pequeñas criaturas hasta la salida de cada escenario. Para conseguirlo, el jugador asigna habilidades específicas que permiten superar obstáculos, modificar el terreno y evitar que los personajes sufran accidentes.'
  },
  {
    id: 13,
    src: 'images/turrican-ii.jpg',
    title: 'Turrican II',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Juego de acción y plataformas desarrollado por Factor 5 que combina grandes escenarios, exploración, disparos y enfrentamientos contra enemigos de gran tamaño. La versión de Amiga destaca especialmente por su apartado audiovisual y por la banda sonora compuesta por el músico alemán Chris Hülsbeck.'
  },
  {
    id: 14,
    src: 'images/gods.jpg',
    title: 'Gods',
    platform: 'Commodore Amiga',
    year: 1991,
    description: 'Desarrollado por The Bitmap Brothers, presenta una aventura de acción y plataformas inspirada en la mitología clásica. El protagonista debe recorrer fortalezas, combatir enemigos y resolver puzles para alcanzar la inmortalidad. Su diseño combina la exploración de escenarios con una cuidada ambientación arquitectónica.'
  },

  // SEGA MEGA DRIVE

  {
    id: 15,
    src: 'images/sonic-the-hedgehog.jpg',
    title: 'Sonic the Hedgehog',
    platform: 'Sega Mega Drive',
    year: 1991,
    description: 'El emblemático juego de plataformas de Sega presenta a un erizo capaz de desplazarse a gran velocidad. Sus escenarios incorporan pendientes, bucles y rutas alternativas que permiten aprovechar la inercia del protagonista. El objetivo consiste en detener al Doctor Robotnik y liberar a los animales capturados.'
  },
  {
    id: 16,
    src: 'images/streets-of-rage-2.jpg',
    title: 'Streets of Rage 2',
    platform: 'Sega Mega Drive',
    year: 1992,
    description: 'Un juego de lucha callejera en el que cuatro personajes con habilidades diferentes se enfrentan a una organización criminal. Su sistema de combate, modalidad cooperativa y banda sonora, con música de Yuzo Koshiro y Motohiro Kawashima, representan algunas de las características más destacadas del título.'
  },
  {
    id: 17,
    src: 'images/golden-axe.jpg',
    title: 'Golden Axe',
    platform: 'Sega Mega Drive',
    year: 1989,
    description: 'Adaptación de la recreativa de Sega ambientada en un universo de fantasía medieval. El jugador puede elegir entre tres guerreros con diferentes capacidades de combate y magia. La aventura combina enfrentamientos cuerpo a cuerpo, criaturas fantásticas y una modalidad cooperativa para dos jugadores.'
  },
  {
    id: 18,
    src: 'images/gunstar-heroes.jpg',
    title: 'Gunstar Heroes',
    platform: 'Sega Mega Drive',
    year: 1993,
    description: 'Desarrollado por Treasure, combina acción, plataformas y disparos mediante un sistema que permite combinar diferentes tipos de armas. Sus escenarios presentan situaciones variadas, numerosos efectos visuales y grandes enfrentamientos contra jefes finales. También ofrece una modalidad cooperativa para completar la aventura entre dos jugadores.'
  },
  {
    id: 19,
    src: 'images/shinobi-iii.jpg',
    title: 'Shinobi III',
    platform: 'Sega Mega Drive',
    year: 1993,
    description: 'Aventura de acción protagonizada por el ninja Joe Musashi. El jugador debe superar escenarios mediante técnicas de combate, saltos y movimientos acrobáticos, enfrentándose a diferentes enemigos y obstáculos. Sus controles ágiles y su variedad de situaciones amplían las posibilidades de las anteriores entregas de la serie.'
  },
  {
    id: 20,
    src: 'images/thunder-force-iv.jpg',
    title: 'Thunder Force IV',
    platform: 'Sega Mega Drive',
    year: 1992,
    description: 'Juego de disparos de desplazamiento lateral desarrollado por Technosoft. El jugador pilota una nave espacial equipada con diferentes armas y debe enfrentarse a oleadas de enemigos. Sus escenarios destacan por el desplazamiento de múltiples planos, los grandes jefes finales y una intensa banda sonora.'
  },
  {
    id: 21,
    src: 'images/virtua-racing.jpg',
    title: 'Virtua Racing',
    platform: 'Sega Mega Drive',
    year: 1994,
    description: 'Adaptación doméstica del juego de conducción poligonal desarrollado por Sega AM2. La versión para Mega Drive incorpora el procesador adicional Sega Virtua Processor en el cartucho, permitiendo representar circuitos y vehículos mediante gráficos tridimensionales. Ofrece carreras de monoplazas con diferentes perspectivas de conducción.'
  },

  // SUPER NINTENDO

  {
    id: 22,
    src: 'images/super-mario-world.jpg',
    title: 'Super Mario World',
    platform: 'Super Nintendo',
    year: 1990,
    description: 'Aventura de plataformas en la que Mario y Luigi recorren un mundo lleno de caminos alternativos, secretos y enemigos. Introduce a Yoshi como compañero del protagonista y amplía las posibilidades de exploración mediante salidas ocultas que permiten descubrir nuevas rutas en el mapa.'
  },
  {
    id: 23,
    src: 'images/super-metroid.jpg',
    title: 'Super Metroid',
    platform: 'Super Nintendo',
    year: 1994,
    description: 'La cazadora de recompensas Samus Aran explora el planeta Zebes en una aventura que combina acción, plataformas y exploración no lineal. La adquisición progresiva de nuevas habilidades permite acceder a zonas anteriormente inaccesibles. Su diseño constituye uno de los referentes del género metroidvania.'
  },
  {
    id: 24,
    src: 'images/f-zero.jpg',
    title: 'F-Zero',
    platform: 'Super Nintendo',
    year: 1990,
    description: 'Juego de carreras futuristas en el que diferentes vehículos antigravitatorios compiten sobre circuitos de gran velocidad. Utiliza el modo gráfico Mode 7 de Super Nintendo para simular la perspectiva del terreno mediante escalado y rotación. Introduce una experiencia de conducción basada en reflejos y precisión.'
  },
  {
    id: 25,
    src: 'images/the-legend-of-zelda-a-link-to-the-past.jpg',
    title: 'The Legend of Zelda: A Link to the Past',
    platform: 'Super Nintendo',
    year: 1991,
    description: 'Aventura de acción protagonizada por Link que combina exploración, combate y resolución de puzles. El jugador debe recorrer dos versiones diferentes del reino de Hyrule, descubrir mazmorras y conseguir nuevos objetos para progresar. La relación entre ambos mundos constituye una de sus principales características.'
  },
  {
    id: 26,
    src: 'images/donkey-kong-country.jpg',
    title: 'Donkey Kong Country',
    platform: 'Super Nintendo',
    year: 1994,
    description: 'Desarrollado por Rare, presenta una aventura de plataformas protagonizada por Donkey Kong y Diddy Kong. Sus gráficos prerenderizados proporcionan una estética visual característica, mientras que los escenarios incorporan barriles, vagonetas, animales aliados y numerosos secretos que favorecen la exploración y la rejugabilidad.'
  },
  {
    id: 27,
    src: 'images/chrono-trigger.jpg',
    title: 'Chrono Trigger',
    platform: 'Super Nintendo',
    year: 1995,
    description: 'Juego de rol desarrollado por Square que propone una aventura a través de diferentes épocas históricas y futuros alternativos. Su sistema de combate permite combinar habilidades entre personajes, mientras que las decisiones del jugador y determinados acontecimientos pueden conducir a diferentes desenlaces de la historia.'
  },
  {
    id: 28,
    src: 'images/pilotwings.jpg',
    title: 'Pilotwings',
    platform: 'Super Nintendo',
    year: 1990,
    description: 'Simulador de vuelo de estilo accesible en el que el jugador debe superar diferentes pruebas de pilotaje. Las actividades incluyen avionetas, paracaidismo, ala delta y propulsores individuales. Utiliza el Mode 7 para representar el terreno y transmitir una sensación de profundidad durante las maniobras aéreas.'
  }

];

protected readonly platforms = [
  'Todas',
  ...new Set(this.images.map(image => image.platform))
];

protected readonly selectedPlatform = signal<string>('Todas');

protected readonly filteredImages = computed(() => {
  const platform = this.selectedPlatform();

  if(platform === 'Todas'){
    return this.images;
  }

  return this.images.filter(image => image.platform === platform);

});

selectImage(image: GalleryImage): void {
    this.selectedImage.set(image);
  }

closeViewer(): void{
  this.selectedImage.set(null);
}

selectPlatform(platform: string): void {
  this.selectedPlatform.set(platform);
}

navigateImage(direction: number): void{

  const images = this.filteredImages();
  const currentImage = this.selectedImage();

  if(!currentImage || images.length === 0){
    return;
  }

  const currentIndex = images.findIndex(
    image => image.id === currentImage.id
  );

  if(currentIndex === -1){
    return;
  }

  const nextIndex = (currentIndex + direction + images.length) % images.length;

  this.selectedImage.set(images[nextIndex]);
}

}
