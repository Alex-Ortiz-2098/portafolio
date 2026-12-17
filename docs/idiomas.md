# Estrategia de idiomas

## Enfoque

El portafolio tendrá las mismas páginas y secciones en cada idioma. El contenido
será estable, escrito por el propietario y traducido manualmente; no hace falta
CMS, base de datos ni carga dinámica.

Se recomienda mantener una sola implementación de las páginas y componentes,
y seleccionar traducciones estáticas según el idioma de la ruta.

## Rutas

Usar una URL por idioma, por ejemplo:

```text
/es/
/en/
/es/proyectos/
/en/projects/
```

En Next.js App Router, esto puede organizarse bajo `app/[lang]/`. Las páginas
compartidas reciben `lang` y cargan el diccionario correspondiente. Si las
secciones no requieren páginas separadas, se conserva la misma página de inicio
en ambos idiomas.

## Traducciones

Para el tamaño actual del portafolio, bastan diccionarios TypeScript estáticos
con la misma estructura para todos los idiomas:

```text
messages/
  es.ts
  en.ts
```

Por ejemplo, ambos diccionarios pueden definir `navigation`, `hero`, `about`,
`projects`, `experience` y `contact`. Los componentes reciben las traducciones
o el diccionario seleccionado; no deben incluir condicionales de idioma
dispersos ni duplicarse por idioma.

Las páginas deben compartir la misma estructura visual. Solo cambian los textos
y, cuando corresponda, formatos locales como fechas. Los proyectos, datos
profesionales y demás información permanecen equivalentes entre idiomas.

## Selector de idioma

El selector debe ser un enlace a la versión equivalente en el otro idioma, no
solo un cambio de estado en el cliente. Si en el futuro hay varias rutas, debe
conservar la página actual al cambiar de idioma y resolver el slug equivalente.

El idioma de la ruta debe establecer el atributo `lang` del documento para
accesibilidad y buscadores. No es necesario guardar una preferencia en cookies
ni redirigir automáticamente: el usuario puede elegir el idioma mediante el
selector y acceder directamente a su URL.

## Cuándo sumar una biblioteca

No hace falta incorporar una biblioteca de i18n para traducciones fijas y un
conjunto pequeño de páginas. Se puede reevaluar si aparecen necesidades de
pluralización compleja, formatos regionales numerosos, carga diferida de
catálogos o un flujo de gestión de traducciones.
