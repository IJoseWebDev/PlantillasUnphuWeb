export interface Acontecimiento {
  id: string;
  year: number;
  title: string;
  text: string;
  image: { image: string; source: string } | null;
}

export interface HistoriaBibliotecaProps {
  /** Datos opcionales para reemplazar la cronología incluida. */
  events?: readonly Acontecimiento[];
  /** Ruta pública de las imágenes, incluido el basePath de Next.js si existe. */
  assetBasePath?: string;
  initialDecade?: number;
  className?: string;
}
