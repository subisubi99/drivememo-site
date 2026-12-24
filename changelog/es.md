# DriveMemo - Historial de cambios

## 0.60.0 (2026-12-24)

- Modo adhesivo: guarda la ventana principal y deja las notas en la pantalla como notas adhesivas, con colores, chincheta, opacidad, opción de pegarlas en el escritorio o enrollarlas y un menú circular en el borde de la pantalla (cambia cuando quieras con el botón de nota adhesiva de la fila superior o con Win+Alt+P)
- Recordatorios: recibe un aviso de una nota en la fecha y hora que elijas, también repetido (clic derecho en la lista → Recordatorio, o escribe /reminder)
- Hoy (Ctrl+Shift+T): los recordatorios de hoy y las casillas sin marcar de todas las notas en una sola ventana, listas para marcar
- Enlaces entrantes: mira qué notas enlazan a esta en «Enlaces n», en la parte inferior; los enlaces se actualizan al cambiar el nombre de una nota, y al señalar un enlace se ve una vista previa
- Gráfico de notas (Ctrl+Shift+M): mira las notas enlazadas en un dibujo y arrastra para enlazar más; soltar el botón + sobre otra nota también añade un enlace
- Impresión: vista previa e impresión de notas con formato, tablas e imágenes (Ctrl+Alt+P); los PDF muestran antes cómo queda cada página en el papel
- Duplicar notas y carpetas (Ctrl+D), sugerencias de etiquetas, arrastrar enlaces o texto desde la web y pegar con la fuente (Ctrl+Alt+V)
- Cuatro idiomas más: chino simplificado, japonés, español y ruso (Configuración → Idioma)
- Selecciona varias notas y arrástralas juntas para cambiar el orden; la lista se desplaza con suavidad mientras te mantienes en su borde
- Desplazamiento más suave con el botón central, en la lista y en la vista de Markdown; las imágenes que no estás viendo se liberan de la memoria
- El texto ahora ocupa todo el ancho de la ventana (para una columna centrada, pon «Ancho del texto» en 680 en Configuración → Editor)
- La chincheta de las ventanas flotantes alterna entre normal, siempre visible y pegada en el escritorio
- Corregido: formato que no se podía quitar en líneas con casilla, tamaño del texto con Ctrl+rueda que solo variaba entre 90 y 110 %, y menú contextual demasiado grande en las imágenes

## 0.58.1 (2026-12-23)

- Corregido: podía aparecer sola una nota de «conflicto», idéntica o con el texto mezclado, aunque solo tú estuvieras editando (en Google Drive, al guardar una nota dos veces en pocos segundos). El texto editado en otro PC se sigue conservando aparte, como antes.

## 0.58.0 (2026-12-23)

- Panel izquierdo: todas las notas, las editadas hoy, las tareas, las que están fuera de carpetas y las que tienen adjuntos se agrupan solas, con favoritos y carpetas en un mismo sitio (activado de forma predeterminada; el botón a la izquierda del cuadro de búsqueda o Ctrl+Shift+E lo activa o desactiva en todos tus PC)
- Todo sigue funcionando con el panel izquierdo desactivado: una fila de favoritos sobre la lista y Ver → Listas rápidas
- Suelta varias carpetas sobre otra para mover solo sus notas y eliminar las carpetas arrastradas (con Shift se mueven las carpetas); el número junto a cada carpeta indica las notas que contiene directamente / incluidas las subcarpetas
- Al arrastrar notas a otra carpeta se pregunta si moverlas o copiarlas (puedes elegir mover siempre o copiar siempre en Configuración → Lista)
- Mantén pulsado Ctrl y arrastra en la lista para seleccionar varias notas con un recuadro
- Suelta archivos del Explorador sobre una carpeta para guardarlos directamente en ella
- Al eliminar una nota favorita puedes elegir quitarla solo de favoritos
- Al hacer clic en una carpeta solo se selecciona; haz clic otra vez o usa la flecha para abrirla o cerrarla
- Activar o desactivar el panel, abrir carpetas, mover notas y las ventanas de zoom, fuente, interlineado y calendario ahora se mueven con suavidad
- Ctrl+Z / Ctrl+Y también deshacen y rehacen la activación del panel izquierdo y los cambios de su ancho
- Corregidos los tirones ocasionales al desplazarse por el editor y la vista de Markdown
- Doble clic en el botón Notas flotantes para traer al frente todas las ventanas flotantes; corregido que otros programas las taparan después de cerrar un aviso
- Corregido que a veces una imagen no se viera en la nota al adjuntar varias a la vez

## 0.57.1 (2026-12-23)

- Corregido un bloqueo al cambiar la carpeta de datos mientras la nube aún descargaba archivos (ahora se ve el progreso y se puede cancelar)
- Corregido un posible «no responde» al iniciar cuando la nube va lenta (primero se abre la ventana y las notas aparecen cuando están listas)

## 0.57.0 (2026-12-22)

- Ventana principal renovada: la fila de menús hace de barra de título, los botones son iconos y el texto queda en una cómoda columna centrada (el ancho se cambia en Configuración)
- La lista de notas muestra líneas de vista previa, «hace unos minutos» e insignias de imágenes, PDF y documentos (el botón junto al cuadro de búsqueda alterna entre 1 línea, 2 líneas y desactivado)
- Las carpetas pueden tener color y fijarse arriba, y se pueden seleccionar varias para moverlas, colorearlas o fijarlas a la vez
- Lo que haces en la lista (crear, renombrar y mover carpetas, colores, fijar, marcas, enviar a la papelera y más) se deshace y rehace con Ctrl+Z / Ctrl+Y, igual que mover ventanas o cambiar su tamaño
- Los adjuntos también se deshacen: Ctrl+Z quita la imagen del texto y, si lo pulsas otra vez, quita el archivo adjunto (va a la papelera)
- Nuevas marcas de favorito: corazón, bandera, visto, exclamación e interrogación (clic derecho en la marca para elegir; los demás PC las muestran cuando también tienen la 0.57)
- Las imágenes que añades en el Explorador a la carpeta de adjuntos de una nota abierta aparecen solas en la nota, y desaparecen de ella si las borras allí
- Nuevo ajuste de animaciones: activadas / según Windows / desactivadas (Configuración → Tema)
- Al hacer clic en la ventana principal, las notas flotantes ya no pasan al frente (puedes volver al comportamiento anterior)
- Ctrl+W cierra una nota flotante y la devuelve a la lista; en la ventana principal, la minimiza
- Más rápido: las notas se guardan en segundo plano, y el desplazamiento de la lista, el cambio de nota, la ventana de configuración y la restauración del programa son más fluidos
- Guardado más seguro: el texto que queda en este PC mientras la carpeta de sincronización está sin conexión y los cambios de otros PC ya no se sobrescriben entre sí
- La copia de seguridad secundaria ya no se detiene si no puede leer una carpeta de adjuntos y termina el resto

## 0.56.1 (2026-12-17)

- Un breve bloqueo justo después de iniciar Windows o salir de la suspensión ya no se notifica como error (esperaba a que Windows preparase la pantalla; ahora solo queda anotado en el registro)

## 0.56.0 (2026-12-12)

- Color de texto y de resaltado: selecciona texto y usa Formato → Color de texto / Color de resaltado, o los botones de color de la barra superior (solo cambia la selección; Ctrl+Shift+C / Ctrl+Shift+H repiten el último color)
- Selector de color (rueda de color y código hexadecimal) y hasta 10 colores guardados, compartidos por todos tus PC
- Color de nota: clic derecho en una nota → Color de nota (se ve una franja de color en la lista); escribe color:red en el cuadro de búsqueda para ver solo esas notas
- Búsqueda coreana por consonantes iniciales (ㅎㄱㄷ encuentra 홍길동); también se encuentra el inglés escrito con el teclado coreano
- Búsquedas guardadas y recientes: al escribir, las búsquedas anteriores aparecen bajo el cuadro de búsqueda; embudo → Guardar esta búsqueda (compartidas por todos los PC)
- Pegar como texto sin formato (Ctrl+Shift+V)
- Organiza las ventanas flotantes una al lado de otra (Ctrl+Alt+A o el menú Notas flotantes): este monitor o todos, y se deshace al momento con Ctrl+Z
- Doble clic derecho en una nota de la lista para abrirla con tu diseño de ventana guardado; el menú contextual de la lista está agrupado por tipo
- Las marcas de formato (**, {red}, etc.) ahora se ocultan de forma predeterminada también en la línea del cursor; mantén pulsada la tecla Alt izquierda para verlas un momento
- Todos los menús contextuales tienen el nuevo aspecto (arrastra el asa superior para moverlos y recuerdan el sitio); los menús de la barra se abren al pasar el ratón
- Guardado más seguro: las notas se escriben primero en un archivo temporal y luego se sustituyen, y los ajustes cambiados en dos PC se combinan uno a uno en lugar de sobrescribirse
- En coreano, las «notas flotantes» se llaman ahora «notas emergentes»; botón de conexión más corto; corregido un bloqueo al comprobar archivos reales cambiados en otros PC, y muchas correcciones más

## 0.55.0 (2026-12-10)

- Menú de inserción /: escribe / al principio de una línea para insertar una casilla, un título, una tabla, la fecha, un enlace o una plantilla (sigue escribiendo para filtrar, / Enter repite lo último, Esc deja la /); al principio se ve una pista tenue en las líneas vacías
- Paleta de comandos (Ctrl+Shift+P): busca cualquier comando de los menús por su nombre y ejecútalo
- Atrás y adelante (Alt+← →, botones laterales del ratón): muévete entre las notas que acabas de ver, como en un navegador
- Panel de esquema (Ctrl+Shift+O): los títulos # de la nota a la derecha; haz clic en uno para ir allí
- #etiquetas y [[enlaces a notas]]: haz clic en #palabra para buscar esa etiqueta y en [[título]] para abrir esa nota (al escribir [[ se abre una lista para elegir)
- Filtros de búsqueda: folder:nombre · mark: · has:attach · #etiqueta · -excluir, o elígelos con el botón del embudo. Los resultados dentro de documentos adjuntos indican el lugar, p. ej. «PDF, pág. 27»
- Más opciones en Reemplazar (Ctrl+H): palabra completa, expresiones regulares, vista previa antes de reemplazar y arreglos habituales (quitar líneas vacías, unir líneas copiadas de un PDF, etc.)
- Selecciona repeticiones: Alt+J añade la siguiente y Ctrl+Shift+L las selecciona todas; después escribe para cambiarlas a la vez
- Campos en plantillas: los nombres como {customer} se preguntan antes de insertar la plantilla
- Mostrar espacios en blanco (Ctrl+Shift+8) y exportar a Markdown o HTML (Guardar como)
- La copia de seguridad secundaria conserva por fecha las versiones anteriores de cada nota, y puedes restaurar una desde el menú contextual de la nota (30 días)
- Los cambios de otros PC se leen en segundo plano, así que la ventana ya no se bloquea cuando llegan muchos; los títulos, carpetas y marcas cambiados en dos PC a la vez se combinan
- Clic derecho en una imagen o GIF → Copiar imagen, datos del monitor en los informes de error, texto más suave en los cuadros de búsqueda y muchas correcciones más

## 0.54.1 (2026-12-04)

- Corregido un bloqueo largo al abrir la lista de fuentes en Configuración en PC con muchas fuentes

## 0.54.0 (2026-12-02)

- Además de Google Drive, ahora puedes sincronizar con carpetas de OneDrive, Dropbox, iCloud, Synology, MEGA o Naver MYBOX
- La primera vez se eligen por separado la carpeta de sincronización principal y la copia de seguridad secundaria (también en Cambiar carpeta de datos)
- La carpeta de la copia de seguridad secundaria ahora se define en cada PC (un mismo NAS puede tener rutas distintas)
- El estado de conexión, a la derecha de la barra de menús, es más preciso: también avisa si la aplicación de la nube no está en marcha o si falla la copia de seguridad
- Puedes cambiar la carpeta de datos directamente desde la ventana Estado de sincronización
- Los GIF animados ahora se mueven en el editor y en el visor de imágenes
- Al adjuntar una imagen se ve al momento en la nota, y al eliminar el adjunto desaparece también (se puede desactivar en Configuración)
- El menú contextual del editor ya no parpadea
- El resaltado de los paréntesis emparejados se ajusta al tamaño de los caracteres
- Corregidos los bloqueos al abrir notas con muchas imágenes y al seguir archivos de origen
- Corregido un error al escribir caracteres especiales en una línea [Attachment]
- Corregido que el texto del botón de fuente de la barra de estado tocara el borde en monitores con otra escala (p. ej. 150 %)
- Las notas y copias de seguridad de la carpeta de datos anterior ya no se mezclan al cambiar de carpeta de datos

## 0.53.0 (2026-12-01)

- Edición mucho más cómoda: plegar por títulos # (▾, Ctrl+Shift+[), números de línea, ajuste de línea desactivable, modo concentración (F11), ir a la línea (Ctrl+G), contar palabras (Ctrl+Shift+G)
- Selección en columna: Alt+arrastrar, o F4 como en Hangul, el procesador de textos coreano (F4 dos veces la mantiene hasta Esc, Ctrl+Alt+arrastrar añade más bloques); lo que escribes o borras se aplica a todas las líneas
- Paréntesis y comillas inteligentes: al escribir ( se obtiene (), el cierre se salta, un par vacío se borra con un solo Backspace, y Enter al final de una línea sin cerrar la cierra
- Se resaltan los paréntesis emparejados (Delete delante de uno borra el par, o clic derecho → Quitar corchetes) y también las palabras iguales (F3 / Shift+F3 para la siguiente / anterior)
- Rodea la selección (escribe * ( [ con texto seleccionado), inserta enlaces (Ctrl+K, o pega una dirección sobre el texto seleccionado), cambia mayúsculas y minúsculas (Ctrl+Shift+U), salta por párrafos (Ctrl+↑↓)
- Las citas > muestran una barra lateral y --- una línea divisoria · Mapa de caracteres (Ctrl+F10, una tabla de símbolos como la de Hangul más el panel de emojis)
- Mayúscula automática al inicio de las frases en inglés · la corrección de palabras escritas en el modo coreano/inglés equivocado ahora también funciona a mitad de palabra, en una selección y en bloques de columna (con un botón para volver a convertir las que deshiciste)
- Las imágenes adjuntas se ven justo debajo de su línea en el editor · el visor de imágenes amplía y desplaza con suavidad gracias a la tarjeta gráfica (hasta monitores de 120 Hz)
- Listas de tareas: marcar un encabezado marca los elementos que tiene debajo · los elementos marcados pasan al final (opcional; al desmarcarlos vuelven a su sitio) · globos con trucos para listas
- Lista de notas: haz clic en 📌 para fijar o soltar, y pasa el ratón por los iconos delante del título para ver una breve ayuda · doble clic en el número de caracteres de la barra de estado para contar palabras
- Los ajustes de edición se reparten en cinco páginas: Editor, Formato, Escritura, Listas y casillas, Botones de selección
- Correcciones: búsqueda dentro de un PDF en una ventana flotante, un bloqueo después de Ctrl+Z, la ventana de informe de errores cortada en monitores con otra escala, globos de ayuda que parpadeaban y tirones en notas con muchas imágenes

## 0.52.1 (2026-11-30)

- Correcciones de formato: la cursiva ya funciona en texto resaltado o tachado, y las marcas de formatos superpuestos ya no se enredan
- Borrar formato quita de una vez todos los formatos superpuestos
- Pulsar otra vez el mismo botón de formato (B, por ejemplo) lo quita, incluso en varias líneas o mezclado con otros formatos (antes volvía a añadir las marcas)
- Al aplicar un formato, título, casilla, viñeta o tamaño a parte de varias líneas se conserva exactamente esa selección (antes se seleccionaban líneas enteras)
- La negrita y la cursiva se aplican bien aunque la selección empiece a mitad de una palabra o junto a un símbolo

