---
title: "Descargar y verificar la ISO"
description: "Descarga la imagen oficial de Arch desde archlinux.org, comprueba su integridad con SHA-256 o BLAKE2b y valida, si quieres, la firma PGP con GnuPG o Kleopatra en Windows, Linux y macOS."
tags: ["arch-linux", "iso", "sha256", "blake2b", "pgp", "gpg"]
curso: "arch-linux"
modulo: "preparacion"
modulo_titulo: "Preparación"
submodulo: ""
submodulo_titulo: ""
numero: "1.2"
orden: 1
duracion: "5 min"
nivel: "principiante"
video: "svTbKlQrDYA"
capitulos:
  - {t: 0, titulo: "Introducción"}
  - {t: 24, titulo: "¿Qué es una ISO?"}
  - {t: 54, titulo: "Cómo descargar la ISO de forma segura"}
  - {t: 103, titulo: "Verificar el hash SHA-256"}
  - {t: 172, titulo: "Verificar la firma PGP"}
  - {t: 273, titulo: "Próxima lección"}
variante: "comun"
entorno: "ambos"
arranque: "ambos"
prerrequisitos: ["1.1"]
estado: "publicada"
date: 2026-11-19
---

# Descargar y verificar la ISO

Después de ver qué es Arch Linux, toca preparar el medio de instalación. Esta
lección cubre la descarga de la imagen oficial y las comprobaciones previas a
escribirla en un USB o arrancarla en una máquina virtual. Los mismos pasos
sirven para cualquier distribución GNU/Linux u otro sistema que publique hashes
y firmas OpenPGP.

- Entender qué es una imagen ISO, qué la diferencia de un `.img` y qué papel
  cumple `archiso`.
- Descargar la ISO solo desde la página oficial de Arch.
- Comprobar la integridad con SHA-256 o BLAKE2b en Windows, Linux y macOS.
- Entender la firma PGP, verificarla con la huella del firmante y hacerlo por
  terminal o con Kleopatra.

## Qué es una ISO

En la década de 1990 los sistemas operativos se instalaba con decenas de
disquetes y, a mediados de la de 2000, aún con varios CD o DVD. La comodidad de
transportar un solo archivo empujó la adopción de las **imágenes de disco**.

Una imagen de disco empaqueta el contenido un medio de instalación: archivos,
sistema de archivos y datos de arranque. No es un paquete comprimido como un
ZIP. El resultado es una copia del disco entero que puede escribirse tal cual en
un USB, grabarse en un DVD o cargarse en una máquina virtual.

Hay dos formatos que aparecen todo el tiempo:

- **`.iso`**: imagen de un disco óptico, normalmente con sistema de archivos ISO
  9660 o UDF e información de arranque. Las ISO modernas de Linux suelen ser
  **híbridas** y arrancan desde DVD o USB.
- **`.img`**: imagen cruda (*raw*) de un disco, una partición o un disquete. Es
  una copia exacta sin el formato de disco óptico y también se usa para discos
  virtuales.

La imagen oficial de Arch se llama, por ejemplo,
`archlinux-YYYY.MM.DD-x86_64.iso` y se construye con
[archiso](https://gitlab.archlinux.org/archlinux/archiso), el conjunto de
scripts que usa el proyecto para generar sus medios de instalación. Por eso es
común leer «archiso» para referirse tanto a la herramienta como al entorno que
arranca desde la imagen.

Cuando inicias la ISO de Arch no ejecutas el sistema que vas a instalar: arranca
un **entorno Linux temporal cargado en RAM**, con el kernel, las utilidades de
particionado, acceso a red y el instalador. Ese entorno te permite preparar el
disco y dejar Arch instalado en él.

### Por qué conviene verificarla

Arch publica tres datos para detectar descargas incompletas o imágenes
alteradas:

- un **hash** SHA-256 y BLAKE2b, para comprobar si el archivo es idéntico al
  publicado.
- una **firma PGP** en el archivo `.sig`, para comprobar quién firmó la imagen.
- la **huella** (*fingerprint*) de la llave pública del firmante, para confirmar
  que la llave usada es la auténtica.

El hash y la firma responden preguntas distintas: primero veremos el hash y
después la firma.

![Sección de hashes y firmas de archlinux.org/download](/cursos/arch-linux/arch-download-checksums.webp)

> *Sección **Checksums and signatures**. Toma siempre los valores vigentes en la
> página, no los de una captura antigua como esta.*

## Cómo descargar la ISO de forma segura

La página de descarga de Arch es una sola:

**[archlinux.org/download](https://archlinux.org/download/)**

No uses enlaces acortados, copias alojadas en sitios de terceros ni mirrors que
no aparezcan en esa página. Si un tutorial o un video enlaza una ISO, comprueba
que el enlace salga de la web oficial o de un mirror listado allí.

![Página oficial de descargas de Arch Linux](/cursos/arch-linux/arch-download-release.webp)

*Parte superior de la página oficial de descargas. Los valores de versión y
kernel de la captura son los que mostraba la página ese día y cambian con cada
publicación.*

En la página encontrarás estas secciones:

- **Release Info:** versión actual de la imagen, kernel incluido y tamaño del
  archivo.
- **BitTorrent Download:** enlace magnet y archivo `.torrent` para descargar por
  pares. Es el método que recomienda Arch y conviene dejar el cliente sembrando.
  El torrent no sustituye la verificación del hash ni de la firma.
- **Netboot:** imagen mínima que arranca por red. Requiere conexión cableada y
  no es la ISO completa.
- **Docker image, VM images y WSL images:** otras formas oficiales para
  contenedores, máquinas virtuales o WSL. En el curso usamos la ISO para
  grabarla en un USB o montarla en la máquina virtual.
- **HTTP Direct Downloads:** mirrors por país que sirven la misma imagen. Elige
  uno cercano para descargar más rápido, pero la velocidad no garantiza
  integridad.
- **Checksums and signatures:** enlace a la firma `.sig`, huella de la llave PGP
  del firmante, valores `SHA256` y `BLAKE2b` y archivos `sha256sums.txt` y
  `b2sums.txt`.

> **Aviso:** Los valores de la página cambian con cada publicación. El hash, el
> correo del firmante y la huella que veas hoy pueden no ser los de mañana. Toma
> siempre los datos que muestre la página al descargar y no reutilices los de
> una captura antigua.

Descarga dos archivos en la **misma carpeta**:

1. la ISO, por ejemplo `archlinux-YYYY.MM.DD-x86_64.iso`,
1. su firma, enlazada como **PGP signature**, con un nombre como
   `archlinux-YYYY.MM.DD-x86_64.iso.sig`.

Si quieres automatizar parte de la comprobación, descarga también
`sha256sums.txt` o `b2sums.txt` en esa misma carpeta.

## Verificar el hash SHA-256

| Sistema | Forma gráfica             | Terminal                                                                                   |
| ------- | ------------------------- | ------------------------------------------------------------------------------------------ |
| Windows | 7-Zip → CRC SHA → SHA-256 | `Get-FileHash .\archivo.iso -Algorithm SHA256` o `certutil -hashfile .\archivo.iso SHA256` |
| Linux   | —                         | `sha256sum archivo.iso`                                                                    |
| macOS   | —                         | `shasum -a 256 archivo.iso`                                                                |

Un **hash** (o suma de comprobación) es un resumen de longitud fija calculado a
partir del contenido de un archivo. SHA-256 ocupa 256 bits, que se escriben como
**64 caracteres hexadecimales**. Alterar un solo bit cambia todo el resumen. Si
los 64 caracteres coinciden con los de la página oficial, la ISO está íntegra.
Si no coinciden, la descarga está incompleta o alguien la modificó: bórrala y
descárgala de nuevo desde otro mirror oficial.

No hay coincidencia parcial que valga y no importan mayúsculas o minúsculas,
pero sí los ceros iniciales. Un hash no es un cifrado: no oculta el contenido
del archivo, solo permite detectar cambios.

### Windows

Con [7-Zip](https://www.7-zip.org/) instalado, haz clic derecho sobre la ISO y
entra en **7-Zip → CRC SHA → SHA-256**. En Windows 11, abre antes **Mostrar más
opciones**. Según la versión de 7-Zip, la opción puede aparecer como **7-Zip →
SHA-256**. Copia el valor completo y compáralo con el `SHA256` de la página
oficial.

Sin instalar nada, en PowerShell:

```powershell
Get-FileHash .\archlinux-YYYY.MM.DD-x86_64.iso -Algorithm SHA256
```

`Get-FileHash` calcula el hash de un archivo y `-Algorithm SHA256` selecciona el
algoritmo. La salida trae las columnas `Algorithm`, `Hash` y `Path`: copia
`Hash` y compáralo con la página. PowerShell suele mostrarlo en mayúsculas.

Windows incluye además `certutil`:

```powershell
certutil -hashfile .\archlinux-YYYY.MM.DD-x86_64.iso SHA256
```

`-hashfile` pide el hash de un archivo y `SHA256` es el algoritmo. La salida
imprime varias líneas: el hash es la línea de 64 caracteres hexadecimales.

### Linux

`sha256sum` viene instalado de serie en la mayoría de las distribuciones
GNU/Linux como parte de GNU coreutils:

```bash
sha256sum archlinux-YYYY.MM.DD-x86_64.iso
```

La salida es el hash, dos espacios y el nombre del archivo. Si la ISO está en
otra carpeta, pásale la ruta y compara los 64 caracteres con el `SHA256` de la
página oficial.

![Terminal Linux mostrando la salida de sha256sum](/cursos/arch-linux/terminal-sha256sum.webp)

*Captura ilustrativa con un archivo de prueba llamado como el marcador de la
lección. En tu terminal verás el hash y el nombre reales de tu ISO.*

Si descargaste también `sha256sums.txt` en la misma carpeta, puedes dejar que la
herramienta haga la comparación:

```bash
sha256sum -c --ignore-missing sha256sums.txt
```

`-c` (abreviatura de `--check`) lee las sumas del archivo y comprueba cada
archivo listado. `--ignore-missing` evita que el comando falle cuando el archivo
de sumas menciona archivos que no descargaste, como el tarball de bootstrap o
una ISO de otra fecha. Si todo va bien verás una línea terminada en `: OK`. Si
ves `FAILED`, la ISO no coincide y no debes usarla.

### macOS

macOS trae `shasum` de serie:

```bash
shasum -a 256 archlinux-YYYY.MM.DD-x86_64.iso
```

`-a` selecciona el algoritmo de hash y `256` pide SHA-256. Sin esta opción,
`shasum` usa SHA-1 por defecto y compararías el resultado con un hash SHA-256
que nunca coincidirá. La salida tiene el mismo formato que la de `sha256sum`: el
hash, un espacio y el nombre del archivo.

Creo que se entiende la idea, realmente **da igual la forma en que compruebes la
ISO, solo hazlo**.

### Alternativa BLAKE2b

Arch publica también un hash `BLAKE2b` de 512 bits, escrito como **128
caracteres hexadecimales**. BLAKE2b es más reciente que SHA-256 y suele ser más
rápido en software sobre procesadores de 64 bits.

| Aspecto              | SHA-256                                  | BLAKE2b (Arch)                                   |
| -------------------- | ---------------------------------------- | ------------------------------------------------ |
| Salida               | 256 bits (64 hex)                        | 512 bits (128 hex)                               |
| Herramienta habitual | `sha256sum`, `shasum`, PowerShell, 7-Zip | `b2sum` de GNU coreutils                         |
| En la página oficial | Línea `SHA256` y `sha256sums.txt`        | Línea `BLAKE2b` y `b2sums.txt`                   |
| Disponibilidad       | Windows, Linux y macOS                   | Linux de serie. En Windows y macOS requiere otra |
| Uso en el curso      | Recomendado por ser el más portable      | Alternativa opcional si ya usas `b2sum`          |

En Linux, `b2sum` calcula la variante de 512 bits que publica Arch. La página
muestra `b2sum -c b2sums.txt`. Aquí añadimos `--ignore-missing` por la misma
razón que en `sha256sum`:

```bash
b2sum archlinux-YYYY.MM.DD-x86_64.iso
```

`b2sum` calcula el hash BLAKE2b de la ISO. Los valores de un algoritmo nunca
deben compararse con los del otro. En Windows, la opción `BLAKE2sp` de 7-Zip es
una variante distinta y no coincide con el `BLAKE2b` de Arch. Si dudas, usa
SHA-256.

## Qué aporta una firma PGP

El hash responde si el archivo coincide con la página. La firma PGP añade la
comprobación de autoría. La sección **Download verification** de la página
oficial muestra comandos recomendados con GnuPG y con Sequoia (`sq`), otra
implementación de OpenPGP. En esta lección usamos GnuPG porque es la más
extendida en Windows, Linux y macOS.

PGP es el nombre original del sistema, OpenPGP el estándar abierto, GnuPG
(`gpg`) la implementación libre, Kleopatra su interfaz gráfica en Gpg4win y
Sequoia (`sq`) otra implementación.

![Sección Download verification de archlinux.org/download](/cursos/arch-linux/arch-download-verification.webp)

*La página oficial propone comandos con `b2sum`, Sequoia (`sq`) y GnuPG (`gpg`).
En esta lección seguiremos la ruta de GnuPG.*

### Qué añade la firma frente al hash

El hash solo compara el archivo con un valor publicado en la misma web que la
ISO. Si un mirror o la página se comprometen, podrían cambiar imagen y hash a la
vez. La firma PGP es un sello creado con la **llave privada del proyecto**, que
no está publicada en el servidor.

La firma tampoco resuelve por sí sola un compromiso total de la página: si
alguien pudiera cambiar la ISO, el hash, la firma y la huella publicados, quien
solo consulte esa página no notaría la diferencia. Por eso conviene contrastar
la huella con una fuente independiente o con la que ya conocías.

### Llaves, firma separada y huella

OpenPGP usa criptografía de llave pública. Cada firmante tiene un **par de
llaves**: la **privada** solo la guarda él para crear firmas, y la **pública**
se publica para verificar esas firmas sin permitir crearlas.

El archivo `.sig` es una **firma separada** (*detached signature*). No contiene
la ISO ni la cifra: es un sello criptográfico calculado sobre el contenido de la
imagen que incluye la identidad de la llave y la fecha de firma. Con la llave
pública correcta, GPG comprueba que la firma corresponde a esa ISO y fue creada
con la llave privada asociada. Si alguien modifica un solo byte de la imagen, la
verificación falla.

No basta con descargar «alguna llave pública» de un servidor: cualquiera puede
crear una llave con un nombre y un correo parecidos. Para distinguir la buena
está la **huella**, un resumen hexadecimal de la llave pública. En las llaves
OpenPGP habituales ocupa 40 caracteres hexadecimales.

La página de Arch suele mostrar un enlace corto del tipo `0xXXXXXXXX`, que son
los últimos ocho caracteres hexadecimales de la huella. Sirve para localizarla,
pero no basta por sí solo porque puede coincidir por casualidad con otra llave.
Obtén la huella completa con `gpg --fingerprint` y compárala carácter por
carácter con la de la página oficial, ignorando solo los espacios de formato.
Esa comparación es el ancla de confianza: si la huella no coincide, la llave no
es la que publica Arch y no debes verificar nada con ella.

### Confianza, web of trust y avisos de GPG

Importar una llave no la hace confiable. OpenPGP usa la *web of trust*, donde
cada usuario certifica manualmente las llaves que conoce. No asignes confianza
«ultimate» a una llave de terceros solo para silenciar un aviso: la confianza se
gana comparando la huella, no elevando privilegios.

<details>
<summary>¿Es obligatorio verificar la firma?</summary>

No es obligatorio completar la instalación. Para detectar una descarga
corrompida, el hash de la página oficial ya cubre ese riesgo. La firma añade
autoría y protege mejor frente a un mirror o un hash alterados. Es opcional,
pero sencilla, y ayuda a entender la cadena de confianza de muchas
distribuciones y proyectos open source. Si empiezas, haz primero el hash. Cuando
quieras cerrar el círculo, añade la firma y la huella.

</details>

<details>
<summary>¿Por qué aparece «not certified with a trusted signature»?</summary>

Es normal ver este aviso al importar una llave:

```text
WARNING: This key is not certified with a trusted signature!
```

Que aparezca no invalida la firma: solo indica que GPG no tiene una cadena de
certificaciones hasta esa llave en tu llavero. Si la salida dice
`Good signature` y la huella coincide con la de la página oficial, la firma
sirve.

</details>

| Comprobación      | Pregunta que responde                                | Cómo se valida                                   |
| ----------------- | ---------------------------------------------------- | ------------------------------------------------ |
| SHA-256 o BLAKE2b | ¿El archivo coincide bit a bit con el publicado?     | Página oficial y `sha256sums.txt` o `b2sums.txt` |
| Firma `.sig`      | ¿Lo firmó quien tiene la llave privada del proyecto? | `gpg --verify` con la llave pública del firmante |
| Huella            | ¿La llave pública importada es la auténtica?         | Huella completa comparada con la página de Arch  |

### Toma los datos de la página oficial

En [archlinux.org/download](https://archlinux.org/download/), dentro de
*Checksums and signatures*, localiza el enlace **PGP signature** (archivo
`.sig`), el **PGP fingerprint** (enlace corto `0xXXXXXXXX` que lleva a la huella
completa) y el **correo oficial del firmante** en *Download verification*.
Descarga la ISO y el `.sig` en la misma carpeta y anota la huella completa y el
correo tal como aparezcan ese día. Los marcadores `<CORREO_OFICIAL>` y
`<FINGERPRINT_OFICIAL>` se sustituyen siempre por los valores actuales de la
página.

## Instalar GnuPG

Puedes instalar solo la herramienta de consola o la suite con interfaz gráfica.
En Windows elige **una** de las dos opciones para no tener dos copias de `gpg`
sobrescribiéndose. Kleopatra se explica al final, en la verificación gráfica.

| Plataforma        | Comando                                                |
| ----------------- | ------------------------------------------------------ |
| Windows (consola) | `winget install --id GnuPG.GnuPG -e --source winget`   |
| Windows (Gpg4win) | `winget install --id GnuPG.Gpg4win -e --source winget` |
| Arch Linux        | `sudo pacman -S gnupg`                                 |
| Debian / Ubuntu   | `sudo apt install gnupg`                               |
| Fedora            | `sudo dnf install gnupg2`                              |
| macOS             | `brew install gnupg`                                   |

En macOS instala antes [Homebrew](https://brew.sh/). En la tabla, `install`
instala el paquete en `winget`, `apt` y `brew`, y `-S` sincroniza e instala en
`pacman`. `sudo` da permisos de administrador. En Windows, `--id` recibe el
identificador exacto del paquete (`GnuPG.GnuPG` o `GnuPG.Gpg4win`), `-e` es la
abreviatura de `--exact` y `--source winget` usa el catálogo oficial de WinGet.
El paquete `GnuPG.Gpg4win` incluye `gpg` y Kleopatra.

Un solo `gpg --version` sirve en cualquier plataforma para comprobar la
instalación. En Windows, si no lo encuentra, cierra y vuelve a abrir PowerShell
para que cargue el `PATH` nuevo:

```bash
gpg --version
```

`gpg` ejecuta GnuPG y `--version` muestra la versión instalada y confirma que el
binario está en el `PATH`. Si el comando no aparece, cierra la terminal,
reinicia la sesión o revisa que la instalación haya terminado. En Linux también
existen interfaces gráficas como Seahorse o GPA, y en macOS GPG Suite, pero para
esta lección la terminal es suficiente y los mismos comandos sirven en las tres
plataformas.

## Verificar la firma PGP

Estos pasos son los mismos en Windows (PowerShell), Linux y macOS. Lo único que
cambia es cómo instalaste `gpg`.

### Importa la llave pública del firmante

Hay dos métodos. La página de Arch recomienda el primero.

**Opción A: WKD (Web Key Directory)**

```bash
gpg --auto-key-locate clear,wkd -v --locate-external-key <CORREO_OFICIAL>
```

`--auto-key-locate clear,wkd` limpia los métodos de búsqueda previos y usa WKD,
que publica la llave en una ruta conocida del dominio del correo sobre HTTPS y
sin servidores de llaves. `-v` (`--verbose`) añade información y
`--locate-external-key` busca e importa la llave del correo. `<CORREO_OFICIAL>`
es el correo del firmante que muestra la página de Arch.

**Opción B: servidor de llaves con la huella completa**

```bash
gpg --keyserver hkps://keyserver.ubuntu.com --recv-keys <FINGERPRINT_OFICIAL>
```

`--keyserver` indica el servidor de llaves. `hkps://keyserver.ubuntu.com` usa
HTTP Keyserver Protocol sobre TLS. Puedes cambiarla por otro servidor de
confianza si ese no responde. `--recv-keys` descarga e importa la llave que
coincide con el identificador. `<FINGERPRINT_OFICIAL>` es la huella completa
publicada en la página de Arch, no un ID corto inventado.

Si un servidor de llaves falla, prueba con otro o vuelve a WKD. En ambos casos,
el paso siguiente es obligatorio: comprobar la huella.

### Confirma la huella

```bash
gpg --fingerprint <FINGERPRINT_OFICIAL>
```

`--fingerprint` muestra las llaves junto con su huella completa. La salida trae
un bloque `pub` con la huella agrupada en pares o cuartetos y un `uid` con el
nombre y el correo del firmante. Compara la huella completa con la de la página
oficial: los espacios son solo formato, los caracteres no.

Si importaste la llave por WKD y todavía no tienes la huella a mano, también
puedes listar la llave con:

```bash
gpg --fingerprint <CORREO_OFICIAL>
```

Si la huella no coincide con la oficial, detente y no confíes en esa llave.
Bórrala o vuelve a empezar con los datos correctos.

### Verifica la firma

```bash
gpg --verify archlinux-YYYY.MM.DD-x86_64.iso.sig archlinux-YYYY.MM.DD-x86_64.iso
```

`--verify` activa el modo de verificación de firmas. El **primer** argumento es
el archivo `.sig` y el **segundo** es la ISO firmada. El orden importa: primero
`.sig`, después `.iso`, separados por un espacio. Los dos archivos deben estar
en la misma carpeta o debes indicar sus rutas completas. En Windows puedes
añadir `.\` delante de cada nombre o arrastrar los archivos a la terminal
respetando ese orden.

![Terminal Linux mostrando la salida de gpg --verify](/cursos/arch-linux/terminal-gpg-verify.webp)

*Captura ilustrativa con una llave de ejemplo, no con la llave oficial de Arch.
En tu caso verás el firmante y la huella que correspondan a la página oficial.*

### Interpreta la salida

| Salida de `gpg --verify`                                       | Qué significa                                                         | Qué hacer                                                           |
| -------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `Good signature from "..."`                                    | La firma corresponde a la llave importada                             | Continúa si el firmante y la huella coinciden con la página oficial |
| `WARNING: This key is not certified with a trusted signature!` | La llave importada no está certificada en tu llavero local. Es normal | No invalida la firma. Comprueba la huella contra la página oficial  |
| `Can't check signature: No public key`                         | No importaste la llave pública del firmante                           | Repite el paso 2 y vuelve a verificar                               |
| `BAD signature`                                                | La firma no coincide con el archivo o el archivo fue alterado         | Borra la ISO y el `.sig` y descarga ambos desde un mirror oficial   |

Si ves un aviso de llave expirada o revocada, consulta la página oficial para
ver cuál es la vigente. En scripts, `gpg --verify` devuelve código de salida `0`
si la firma es válida y distinto de `0` si falla. El firmante y su huella pueden
cambiar entre publicaciones: valen los datos de la página el día de la descarga.

### Alternativa gráfica en Windows

Kleopatra viene en Gpg4win y comparte el llavero con `gpg`: lo que importes en
terminal aparece en Kleopatra y viceversa. Si instalaste Gpg4win, ya la tienes.

1. Abre **Kleopatra**. Si ya importaste la llave por terminal, aparecerá en
   **Mis certificados** (*My Certificates*) y puedes saltarte el paso siguiente.
1. Si no, usa **Archivo → Buscar en servidor…** (*Lookup on Server…*) y pega la
   huella completa o el correo oficial del firmante. Selecciona la llave y pulsa
   **Importar**.
1. Selecciona la llave en **Mis certificados**, abre sus detalles y compara la
   **huella** con la de la página oficial. Revisa también nombre y correo.
1. Coloca la ISO y el `.sig` en la misma carpeta. En Kleopatra abre **Archivo →
   Descifrar/Verificar…** (*Decrypt/Verify…*) y selecciona `.iso.sig`. Si
   pregunta por el archivo firmado, elige la ISO.
1. También puedes hacer clic derecho sobre el `.iso.sig` en el Explorador y usar
   **More GpgEX options → Verify** (en Windows 11, dentro de *Mostrar más
   opciones*).
1. Kleopatra mostrará si la firma es válida y el firmante. Comprueba que la
   huella coincida con la oficial.

Si Kleopatra informa de que la firma es válida, el archivo encaja con la llave
importada. Que esa llave sea la auténtica depende de la huella: **compárala
siempre** con la página de Arch. Si el resultado es inválido o el firmante no
coincide, no uses la ISO: borra ambos archivos y descarga de nuevo.

En Linux y macOS hay interfaces equivalentes (Seahorse, GPA, GPG Suite), pero
los comandos `gpg` son los mismos en las tres plataformas.

## Lista de comprobación final

Con la ISO en la mano, repasa la lista:

- Descargaste la ISO desde `archlinux.org/download`, por un mirror oficial o por
  torrent.
- El **SHA-256** (o el **BLAKE2b**) de tu archivo coincide con el publicado.
- (opcional recomendado) La firma `.sig` es `Good signature` y la **huella**
  coincide con la oficial.

![Terminal Linux mostrando el resultado OK de sha256sum -c](/cursos/arch-linux/terminal-sha256sum-check.webp)

*La línea terminada en `: OK` confirma que la ISO coincide con la suma del
archivo `sha256sums.txt`. Captura ilustrativa con un archivo de prueba.*

> **Aviso:** Ante cualquier discrepancia, detente: **no grabes el USB ni inicies
> la instalación**. Borra la ISO y el `.sig` y vuelve a descargarlos.

<details>
<summary>Repaso rápido</summary>

Si puedes responder estas preguntas con tus propias palabras, estás listo para
seguir:

1. ¿Qué es una imagen ISO y en qué se diferencia de un `.img` y de un archivo
   ZIP?
1. ¿Qué comprueba un hash SHA-256 y qué comprueba la firma `.sig`?
1. ¿Qué diferencia hay entre SHA-256 y BLAKE2b? ¿Por qué Arch publica ambos?
1. ¿Por qué no basta con confiar en el hash si alguien compromete la página
   oficial?
1. ¿Para qué sirve la huella y con qué lo comparas?
1. ¿Qué haces si `gpg --verify` devuelve `BAD signature`?

</details>

## Próxima lección

Con la imagen verificada ya tienes el ingrediente principal. El siguiente paso
depende de la ruta que elijas: si vas a instalar en hardware real, la **lección
1.3** (Crear el USB de instalación). Si vas por máquina virtual, la **lección
1.4** (Crear la máquina virtual).

## Apéndice: si winget falla en Windows

A veces `winget` se queda roto: no reconoce paquetes, se cuelga o el comando ni
siquiera existe. Antes de rendirte, se puede reparar. Empieza comprobando si
responde:

```powershell
winget --version
```

`winget --version` comprueba si el cliente de Windows Package Manager responde.

Si falla, abre **PowerShell como administrador** (botón derecho sobre PowerShell
→ *Ejecutar como administrador*) y sigue estos pasos:

1. Instala el módulo oficial de PowerShell para gestionar WinGet:

```powershell
Install-Module Microsoft.WinGet.Client -Force
```

`Install-Module` descarga e instala un módulo desde PowerShell Gallery,
`Microsoft.WinGet.Client` es el módulo oficial de Microsoft que contiene los
cmdlets para gestionar WinGet y `-Force` evita confirmaciones y sobrescribe
versiones anteriores. Si PowerShell pregunta si quieres instalar el proveedor
NuGet o si confías en PSGallery, acepta.

2. Repara el cliente de WinGet:

```powershell
Repair-WinGetPackageManager -AllUsers
```

`Repair-WinGetPackageManager` repara o reinstala el cliente de WinGet.
`-AllUsers` aplica la reparación a todos los usuarios del equipo, con `s` final,
y requiere permisos de administrador. Si solo quieres reparar tu usuario, quita
ese parámetro y no hace falta elevar permisos.

3. Comprueba otra vez con `winget --version` y reintenta la instalación de la
   tabla anterior.

Si el problema es que el cliente está anticuado, puedes probar:

```powershell
Repair-WinGetPackageManager -AllUsers -Latest -Force
```

`-Latest` pide instalar la versión más reciente disponible del cliente de WinGet
y `-Force`, al reparar, cierra la instancia en ejecución para poder actualizar
sus archivos.

Si aun así no funciona, tienes dos salidas sencillas: instalar **App Installer**
desde Microsoft Store, que es de donde sale `winget`, o descargar el instalador
de [Gpg4win](https://www.gpg4win.org/) desde su web oficial y continuar sin
`winget`.
