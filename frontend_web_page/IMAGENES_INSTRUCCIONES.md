# Instrucciones para Agregar Imágenes

Este documento indica dónde y cómo agregar las imágenes de fondo y contenido en el proyecto.

## Estructura de Carpetas para Imágenes

Crea las siguientes carpetas en `public/images/`:

```
public/
  images/
    hero/
      artista-fondo.jpg          # Imagen del artista para Hero Section
    locations/
      bogota.jpg                 # Imagen de Bogotá
      cali.jpg                   # Imagen de Cali
      medellin.jpg               # Imagen de Medellín
      barranquilla.jpg           # Imagen de Barranquilla
      pereira.jpg                # Imagen de Pereira
      virtuales.jpg               # Imagen para Virtuales (laptop)
    benefits/
      ingles.jpg                 # Imagen curso de inglés
      software.jpg                # Imagen descuento software
    programs/
      production.jpg              # Fondo verde con artista para Producción
      dj.jpg                      # Fondo naranja con DJ
      music-composition.jpg       # Fondo rosa/rojo con artista
      sound.jpg                   # Fondo azul con guitarrista
      music-business.jpg          # Fondo con líneas horizontales y laptop
    hall-of-fame/
      khomha.jpg                  # Foto de KHOMHA
      ortzi.jpg                   # Foto de ORTZI
      moska.jpg                   # Foto de MOSKA
      mbo.jpg                     # Foto de MBO
    program-builder/
      concierto.jpg               # Imagen de concierto para Arma tu Programa
    alumni/
      video-thumbnail.jpg         # Thumbnail del video de egresados
```

## Dónde Actualizar las Imágenes

### 1. Hero Section (`src/sections/HeroSection.tsx`)
```tsx
// Línea ~15: Actualizar el div con clase hero__background-image
<div className="hero__background-image" style={{
  backgroundImage: 'url(/images/hero/artista-fondo.jpg)'
}}>
```

### 2. Locations Section (`src/sections/LocationsSection.tsx`)
```tsx
// Ya está preparado con el array de locations
// Solo asegúrate de que las rutas coincidan con las imágenes en public/images/locations/
```

### 3. Benefits Section (`src/sections/BenefitsSection.tsx`)
```tsx
// Línea ~12: Actualizar el array de benefits con las rutas correctas
const benefits = [
  {
    title: 'CURSO DE INGLÉS GRATUITO',
    image: '/images/benefits/ingles.jpg'
  },
  // ...
];
```

### 4. Programs Sections
Cada área de programa tiene su propio componente:

- **ProductionArea** (`src/sections/programs/ProductionArea.tsx`): Línea ~15
- **DJArea** (`src/sections/programs/DJArea.tsx`): Línea ~15
- **MusicCompositionArea** (`src/sections/programs/MusicCompositionArea.tsx`): Línea ~15
- **SoundArea** (`src/sections/programs/SoundArea.tsx`): Línea ~15
- **MusicBusinessArea** (`src/sections/programs/MusicBusinessArea.tsx`): Línea ~15

Actualiza cada uno con:
```tsx
<div className="[area]__background-image" style={{
  backgroundImage: 'url(/images/programs/[nombre].jpg)'
}}>
```

### 5. Hall of Fame (`src/sections/HallOfFameSection.tsx`)
```tsx
// Ya está preparado con el array de artists
// Solo asegúrate de que las rutas coincidan con las imágenes en public/images/hall-of-fame/
```

### 6. Program Builder (`src/sections/ProgramBuilderSection.tsx`)
```tsx
// Línea ~12: Actualizar el div con clase program-builder__image-placeholder
<div className="program-builder__image-placeholder" style={{
  backgroundImage: 'url(/images/program-builder/concierto.jpg)'
}}>
```

### 7. Alumni Section (`src/sections/AlumniSection.tsx`)
```tsx
// Línea ~12: Actualizar el div con clase alumni__video-placeholder
<div className="alumni__video-placeholder" style={{
  backgroundImage: 'url(/images/alumni/video-thumbnail.jpg)'
}}>
```

## Notas Importantes

1. **Todas las imágenes deben estar en formato JPG o PNG**
2. **Las rutas son relativas a la carpeta `public/`**
3. **Los placeholders actuales tienen gradientes que se pueden mantener como fallback**
4. **Las imágenes deben optimizarse para web (recomendado: WebP con fallback JPG)**
5. **Tamaños recomendados:**
   - Hero: 1920x1080px
   - Locations: 400x300px
   - Benefits: 600x400px
   - Programs backgrounds: 1920x1080px
   - Hall of Fame: 400x400px (cuadradas)
   - Program Builder: 1200x600px
   - Alumni video: 800x450px

## Cómo Agregar las Imágenes

1. Coloca las imágenes en las carpetas correspondientes dentro de `public/images/`
2. Actualiza los componentes según las instrucciones arriba
3. Reemplaza los placeholders con las imágenes reales
4. Prueba en diferentes tamaños de pantalla para asegurar que se vean bien

