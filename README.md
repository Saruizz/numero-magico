# 🎯 Juego del Número Mágico

Un juego interactivo web donde el jugador debe adivinar un número aleatorio entre 1 y 100 en un máximo de 10 intentos.

## 📋 Descripción

El **Juego del Número Mágico** es una implementación moderna del clásico juego de adivinanza numérica. El jugador recibe pistas sobre si su conjetura es mayor o menor al número secreto, junto con indicadores de proximidad que hacen el juego más emocionante y estratégico.

## ✨ Características

### 🎮 Funcionalidades principales
- ✅ Generación de número aleatorio (1-100)
- ✅ Sistema de intentos limitados (máximo 10)
- ✅ Validación completa de entrada
- ✅ Historial visual de intentos anteriores
- ✅ Sistema de pistas inteligente (mayor/menor + proximidad)
- ✅ Mensajes personalizados de victoria/derrota
- ✅ Función de reinicio completo

### 🎨 Diseño y UX
- ✅ Interfaz moderna con efectos glassmorphism
- ✅ Diseño completamente responsivo
- ✅ Animaciones suaves y transiciones
- ✅ Colores diferenciados por tipo de mensaje
- ✅ Efectos de celebración al ganar
- ✅ Soporte para modo oscuro

### 🔧 Características técnicas
- ✅ Código modular y bien documentado
- ✅ Manejo robusto de errores
- ✅ Accesibilidad básica implementada
- ✅ Compatible con navegadores modernos
- ✅ Sin dependencias externas

## 📁 Estructura del proyecto

 script.js       # Lógica del juego
└── README.md       # Documentación
```

## 🚀 Instalación y uso

### Opción 1: Descarga directa
1. Descargar los archivos del proyecto
2. Colocar todos los archivos en la misma carpeta
3. Abrir `index.html` en tu navegador favorito

### Opción 2: Clonar repositorio
```bash
git clone [URL-DEL-REPOSITORIO]
cd numero-magico
# Abrir index.html en el navegador
```

## 🎯 Cómo jugar

1. **Inicio**: El juego genera automáticamente un número secreto entre 1 y 100
2. **Adivinar**: Ingresa tu conjetura en el campo de entrada
3. **Pistas**: Recibirás información sobre si el número es mayor/menor
4. **Proximidad**: Indicadores te dirán qué tan cerca estás
5. **Victoria**: ¡Acierta antes de agotar los 10 intentos!
6. **Reiniciar**: Usa el botón "Jugar de nuevo" para una nueva partida

## 💡 Sistema de pistas

### Indicadores de dirección:
- 📈 **"El número es MAYOR"** - Tu conjetura es menor al número secreto
- 📉 **"El número es MENOR"** - Tu conjetura es mayor al número secreto

### Indicadores de proximidad:
- 🔥 **"¡Estás muy cerca!"** - Diferencia ≤ 5
- 🎯 **"Te estás acercando"** - Diferencia ≤ 15
- 🌡️ **"Estás tibio"** - Diferencia ≤ 30
- ❄️ **"Aún estás frío"** - Diferencia > 30

## 🎪 Easter Eggs

### Código Konami
Ingresa la secuencia: `↑ ↑ ↓ ↓ ← → ← → B A` para revelar el número secreto durante el juego.

## 🛠️ Tecnologías utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con gradientes y animaciones
- **JavaScript ES6+** - Lógica del juego y manipulación del DOM
- **CSS Grid & Flexbox** - Layout responsivo
- **CSS Custom Properties** - Variables para temas

## 📱 Compatibilidad

### Navegadores soportados:
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Dispositivos:
- ✅ Escritorio (Windows, macOS, Linux)
- ✅ Tablets (iOS, Android)
- ✅ Móviles (iOS, Android)

## 🚀 Despliegue

### GitHub Pages
1. Subir archivos a un repositorio de GitHub
2. Ir a Settings → Pages
3. Seleccionar branch main como source
4. El juego estará disponible en: `https://tuusuario.github.io/numero-magico`

### Netlify
1. Arrastrar la carpeta del proyecto a [netlify.com](https://netlify.com)
2. Obtener URL automática
3. Opcional: configurar dominio personalizado

### Vercel
```bash
npm i -g vercel
cd numero-magico
vercel
```

## 📈 Futuras mejoras

- [ ] Sistema de puntuación basado en intentos
- [ ] Múltiples niveles de dificultad
- [ ] Tabla de récords local
- [ ] Modo multijugador
- [ ] Sonidos y efectos de audio
- [ ] Temas visuales personalizables
- [ ] Estadísticas detalladas de partidas
- [ ] Compartir resultados en redes sociales

## 🐛 Reporte de bugs

Si encuentras algún error o tienes sugerencias:

1. Verifica que estés usando un navegador compatible
2. Revisa que todos los archivos estén en la misma carpeta
3. Abre las herramientas de desarrollador para ver errores en consola
4. Reporta el issue con detalles específicos

## 👨‍💻 Autor

Desarrollado como proyecto educativo para demostrar conceptos de:
- Programación web frontend
- Lógica de juegos
- Diseño responsivo
- Buenas prácticas de código

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Puedes:
- Reportar bugs
- Sugerir nuevas características
- Mejorar el diseño
- Optimizar el código
- Añadir traducciones

## 📚 Recursos adicionales

### Para aprender más:
- [MDN Web Docs](https://developer.mozilla.org/) - Documentación web
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [JavaScript ES6 Features](https://es6-features.org/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**¡Disfruta jugando y aprendiendo! 🎮**