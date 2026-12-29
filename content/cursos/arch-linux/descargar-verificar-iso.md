---
title: "Descargar y verificar la ISO"
description: "Descarga la imagen oficial de Arch Linux desde archlinux.org y verifícala en Windows con certutil o Get-FileHash y, si quieres, con la firma PGP usando gpg o Kleopatra."
tags: ["arch-linux", "iso", "sha256", "gpg", "windows"]
curso: "arch-linux"
modulo: "preparacion"
modulo_titulo: "Preparación"
submodulo: ""
submodulo_titulo: ""
numero: "1.2"
orden: 1
duracion: "10 min"
nivel: "principiante"
video: "svTbKlQrDYA"
capitulos:
  - {t: 0, titulo: "Introducción"}
  - {t: 24, titulo: "Qué es una ISO"}
  - {t: 54, titulo: "Cómo descargar la ISO de forma segura"}
  - {t: 103, titulo: "Criptografía básica: hashes"}
  - {t: 150, titulo: "Qué aporta una firma PGP"}
  - {t: 200, titulo: "Instalar GnuPG en Windows"}
  - {t: 230, titulo: "Verificar hashes en Windows"}
  - {t: 280, titulo: "Verificar la firma PGP con gpg"}
  - {t: 340, titulo: "Kleopatra (opcional)"}
  - {t: 390, titulo: "Comprobación final y errores comunes"}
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
escribirla en un USB o arrancarla en una máquina virtual. El ejemplo usa
Windows, que es el punto de partida más habitual antes de instalar Arch.

- Entender qué es una imagen ISO y qué papel cumple `archiso`.
- Descargar la ISO solo desde la página oficial de Arch.
- Comprobar la integridad con SHA-256 en Windows usando `certutil` o
  `Get-FileHash`.
- Entender qué aporta una firma PGP y verificarla con `gpg` o, de forma
  opcional, con Kleopatra.

## Qué es una ISO

En la década de 1990 los sistemas operativos se instalaban con decenas de
disquetes y, a mediados de los 2000, aún con varios CD o DVD. La comodidad de
transportar un solo archivo empujó la adopción de las **imágenes de disco**.

Una imagen de disco empaqueta el contenido de un medio de instalación: archivos,
sistema de archivos y datos de arranque. No es un paquete comprimido como un
ZIP. Es una copia del disco entero que puede escribirse tal cual en un USB,
grabarse en un DVD o cargarse en una máquina virtual.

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

Cuando inicias la ISO de Arch no ejecutas un sistema instalado. Arrancas un
**entorno Linux temporal cargado en la memoria RAM**, con el kernel, las
utilidades de particionado, acceso a red y las herramientas de instalación. Ese
entorno te permite preparar el disco y dejar Arch instalado en él.

### Por qué conviene verificarla

Estás cargando un sistema operativo en tu equipo. Si la imagen viene dañada o
alterada, el problema aparece antes de instalar. Por eso el equipo de Arch
publica tres datos para detectar descargas incompletas o imágenes modificadas:

- Un **hash** SHA-256 y BLAKE2b, para comprobar si el archivo es idéntico al
  publicado.
- Una **firma PGP** en el archivo `.sig`, para comprobar quién firmó la imagen.
- La **huella** (*fingerprint*) de la llave pública del firmante, para confirmar
  que la llave usada es la auténtica.

El hash y la firma responden preguntas distintas. Primero veremos el hash y
después la firma.

![Sección de hashes y firmas de archlinux.org/download](/cursos/arch-linux/arch-download-checksums.webp)

## Cómo descargar una ISO de forma segura

Aunque este tutorial usa Arch como ejemplo, el proceso es muy parecido en otros
sistemas operativos. El punto de partida es siempre **la página oficial**.

La página de descarga de Arch es una sola:
**[archlinux.org/download](https://archlinux.org/download/)**

![Página oficial de descargas de Arch Linux](/cursos/arch-linux/arch-download-release.webp)

En la página encontrarás estas secciones:

- **Release Info:** versión actual de la imagen, kernel incluido y tamaño del
  archivo.
- **BitTorrent Download:** enlace magnet y archivo `.torrent` para descargar
  entre pares. Es el método que recomienda Arch y, si quieres contribuir, puedes
  dejar el cliente sembrando después de terminar.
- **HTTP Direct Downloads:** mirrors por país que sirven la misma imagen. Elige
  uno cercano para asegurar una descarga más rápida.
- **Checksums and signatures:** enlace a la firma `.sig`, huella de la llave PGP
  del firmante, valores `SHA256`, `BLAKE2b` y sus archivos correspondientes.

> **Aviso:** Los valores de la página cambian con cada publicación. El hash, el
> correo del firmante y la huella que veas hoy pueden no ser los de mañana.

Descarga dos archivos en la **misma carpeta**:

1. La ISO, por ejemplo `archlinux-YYYY.MM.DD-x86_64.iso`.
1. Su firma, enlazada como **PGP signature**, con un nombre como
   `archlinux-YYYY.MM.DD-x86_64.iso.sig`.

Si quieres, también puedes descargar el archivo de sumas SHA-256 publicado en la
página en esa misma carpeta. Son los mismos valores que aparecen en la web,
guardados en un archivo de texto.

## Criptografía básica

Hay muchas herramientas para comprobar un hash. En esta lección nos quedamos con
herramientas disponibles en Windows: `certutil` (utilidad nativa de Windows),
`Get-FileHash` de PowerShell y `gpg`/Kleopatra para firmas. La idea es entender
qué estás comprobando, no depender de un programa concreto.

Por ejemplo, en la sección **Download verification** de la página oficial
encontrarás comandos recomendados con GnuPG y con Sequoia (`sq`). En esta
lección usamos GnuPG (`gpg`) y, como opción gráfica, Kleopatra.

![Sección Download verification de archlinux.org/download](/cursos/arch-linux/arch-download-verification.webp)

Y como siempre, antes de lanzar comandos, debes tener claro las bases de lo que
haremos el día de hoy:

### Hashes

Un **hash** (o suma de comprobación) es un **código de longitud fija calculado a
partir del contenido de un archivo gracias a una función matemática**. En otras
palabras: le aplicas un cálculo al archivo y obtienes un resultado.

Para esta lección, puedes leer *checksum* como un hash publicado por una fuente
oficial para comparar. Existen varios algoritmos (por ejemplo MD5, SHA-256 o
BLAKE2b). Sirven para el mismo objetivo, pero no son intercambiables entre sí.

En este caso, Arch publica dos checksums: **SHA-256** y **BLAKE2b**.

Ejemplo de hash en SHA-256:
`f8afaefe7db7f33017f6b510526f565867b4482977c68e8b2d3b6471f274f468`

Si se altera un solo bit del archivo, el hash cambia por completo. Si los 64
caracteres que calculas coinciden con los de la página oficial, la ISO
descargada es idéntica a la publicada.

## Qué aporta una firma PGP

Si estás dando tus primeros pasos, PGP seguro te sonará a chino porque no es
común hablar de él al principio. Sin embargo, si piensas entrar al mundo de la
ciberseguridad, estos conceptos son
[oro puro](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnK0eOromK4szs8rV6tZeH_MOAqtv2h-7a_tBGSuYkTg&s)
y te van a servir más adelante. Ya sabes que el hash responde si el archivo
coincide con el valor publicado, mientras que la firma PGP añade una
**comprobación de autoría**. En pocas palabras, sirve para responder al «¿quién
carajos publicó esto?».

Para no mezclar términos, conviene aclarar qué significa cada sigla y qué papel
cumple:

- **PGP** (*Pretty Good Privacy*): el nombre original del sistema creado en los
  90\.
- **OpenPGP** (*Open* + *PGP*): el estándar abierto que define los formatos y
  reglas para que distintas herramientas sean compatibles entre sí.
- **GnuPG** (*GNU Privacy Guard*, `gpg`): la implementación libre de ese
  estándar, es decir, el programa que ejecuta las operaciones.
- **Kleopatra**: una interfaz gráfica libre incluida en Gpg4win para gestionar
  llaves y firmas sin depender solo de la terminal.

La diferencia práctica aparece cuando algo falla en el canal de distribución. Si
alguien compromete la página o un mirror, puede cambiar la ISO y también el hash
publicado. La firma PGP evita ese truco porque se genera con la **llave privada
del proyecto**, que no vive en el servidor.

Igual conviene no bajar la guardia. En ciberseguridad pasan cosas fuera de lo
común y depender solo de una web suele ser arriesgado, por eso `gpg` suma
confianza local. Tampoco es magia ante un compromiso total de la página si
alguien logra sustituir ISO, hash, firma y huella a la vez, por eso toca
contrastar la huella con una fuente independiente o con un dato que ya conocías.
Suena extremo, pero pasa, como en el
[ataque al sitio de Linux Mint](https://www.muyseguridad.net/2016/02/22/sitio-web-distribucion-linux-mint-atacada/).

> **Nota:** PGP y OpenPGP dan para mucho más (modelos de confianza, cifrado,
> firmado de commits, rotación y revocación de llaves, etc.). Quizás más
> adelante haya un video dedicado solo a criptografía práctica. Por ahora,
> quédate con lo mínimo para verificar esta ISO: importar la llave correcta,
> comparar la huella y revisar la firma.

#### Llaves, firma separada y huella

Lo más básico de tener que tiene OpenPGP es que usa una criptografía de llave
pública. O sea: cada firmante tiene un **par de llaves**:

- La **llave privada** la guarda el firmante y sirve para crear firmas.
- La **llave pública** se comparte para verificar esas firmas.

El archivo `.sig` es una **firma separada** (*detached signature*). No contiene
la ISO ni la cifra, es un sello criptográfico calculado sobre el contenido de la
imagen. Con la llave pública correcta, `gpg` comprueba que la firma corresponde
a esa ISO y que fue creada con la llave privada asociada. Si alguien modifica un
solo byte de la imagen, la verificación falla.

No basta con descargar cualquier llave pública de un servidor. Cualquiera puede
crear una llave con un nombre o correo parecidos. Para distinguir la llave
correcta se usa la **huella** (*fingerprint*), un identificador hexadecimal de
la llave pública. En llaves OpenPGP habituales ocupa 40 caracteres
hexadecimales.

La página de Arch suele mostrar un enlace corto del tipo `0xXXXXXXXX`. Ese valor
sirve para localizar la llave, pero no basta por sí solo. Debes obtener la
huella completa y compararla carácter por carácter con la publicada en la página
oficial. Los espacios son solo formato.

![Huella de la llave PGP del firmante en la página oficial o en el llavero](/cursos/arch-linux/arch-pgp-fingerprint.webp)

#### Confianza y avisos de GPG

Como te comenté, GPG usa un modelo de confianza local: solo considera confiables
las llaves que tú validaste o que tienen una cadena de confianza en tu llavero.

Por eso puede aparecer un aviso aunque la firma sea correcta. Lo importante es
confirmar dos cosas: que la firma sea buena (`Good signature`) y que la huella
de la llave coincida con la oficial.

## Instalar GnuPG en Windows

Necesitas GnuPG para verificar la firma. Elige **una sola** opción para evitar
conflictos entre instalaciones:

- **Solo consola (`gpg`):** `winget install --id GnuPG.GnuPG -e --source winget`
- **Consola + GUI (Kleopatra):**
  `winget install --id GnuPG.Gpg4win -e --source winget`

En ambos comandos, `--id` fija el paquete, `-e` exige coincidencia exacta y
`--source winget` tira del catálogo oficial.

Al terminar, reinicia PowerShell para cargar el nuevo `PATH` y confirma con:

```powershell
gpg --version
```

Si el comando no aparece, revisa los errores comunes al final de la lección.

## Verificar hashes en Windows

Abre PowerShell en la carpeta donde descargaste la ISO. Un atajo cómodo es abrir
la carpeta en el Explorador de archivos, escribir `powershell` en la barra de
dirección y pulsar Enter.

### Opción A: certutil (nativo de Windows)

`certutil` es una utilidad nativa de Windows. No necesitas instalar nada
adicional:

```powershell
certutil -hashfile .\archlinux-YYYY.MM.DD-x86_64.iso SHA256
```

`-hashfile` pide el hash de un archivo y `SHA256` selecciona el algoritmo. La
salida imprime varias líneas: el hash es la línea de 64 caracteres
hexadecimales. Compárala con el valor `SHA256` publicado en la página oficial.

![Salida de certutil -hashfile mostrando el SHA-256 de la ISO](/cursos/arch-linux/arch-certutil-sha256.webp)

### Opción B: Get-FileHash (PowerShell)

PowerShell también incluye `Get-FileHash`:

```powershell
Get-FileHash .\archlinux-YYYY.MM.DD-x86_64.iso -Algorithm SHA256
```

`Get-FileHash` calcula el hash de un archivo y `-Algorithm SHA256` selecciona el
algoritmo. La salida trae las columnas `Algorithm`, `Hash` y `Path`. Copia el
valor de `Hash` y compáralo con el publicado en la página.

Si el hash coincide con el de la página oficial, la descarga es íntegra. Si no
coincide, no uses la ISO: bórrala y descárgala de nuevo desde un mirror oficial.

## Verificar la firma PGP (gpg)

La verificación con firma usa dos archivos en la misma carpeta: la ISO y su
firma `.sig`.

### 1. Toma los datos de la página oficial

En [archlinux.org/download](https://archlinux.org/download/), dentro de
*Checksums and signatures*, localiza:

- El enlace **PGP signature** (archivo `.sig`).
- El **PGP fingerprint** del firmante.
- El correo oficial del firmante en *Download verification*.

Anota la huella completa y el correo tal como aparezcan ese día. En los comandos
de abajo, reemplaza estos marcadores por los valores reales:

- `<CORREO_OFICIAL>`
- `<FINGERPRINT_OFICIAL>`

> **Nota:** Los comandos usan marcadores para que no copies valores viejos. Toma
> siempre los datos vigentes desde la página oficial. Como referencia, este fue
> un ejemplo real publicado en `archlinux.org/download`

```text
Current Release: 2026.12.01
Included Kernel: 7.3.6

Checksums and signatures (ISO):
  PGP signature
  PGP fingerprint: 0x54449A5C
  SHA256: f8afaefe7db7f33017f6b510526f565867b4482977c68e8b2d3b6471f274f468
  BLAKE2b: e6a394656e3dcbaa848b27200f4f57e5ce68e34bc734e1942bdc9102c6cc113ffdd7a90edcf8e5f9bda484bca369116aa2afdf17d980f93a34d13bbf2b0fc1b4

Firmante:
  Correo: pierre@archlinux.org
  Huella completa: 3E80CA1A8B89F69CBA57D98A76A5EF9054449A5C
```

### 2. Importa la llave pública del firmante

Hay dos métodos. La página de Arch recomienda el primero.

**Opción A: WKD (Web Key Directory)**

```powershell
gpg --auto-key-locate clear,wkd -v --locate-external-key <CORREO_OFICIAL>
```

- `--auto-key-locate clear,wkd` usa WKD, que publica la llave en una ruta
  conocida del dominio del correo.
- `-v` muestra información adicional
- `--locate-external-key` busca e importa la llave asociada al correo.

**Opción B: servidor de llaves con la huella completa**

```powershell
gpg --keyserver hkps://keyserver.ubuntu.com --recv-keys <FINGERPRINT_OFICIAL>
```

- `--keyserver` indica el servidor de llaves.
- `hkps://` usa HKP sobre TLS.
- `--recv-keys` descarga e importa la llave que coincide con la huella indicada.

Usa la huella completa publicada en la página oficial, no un identificador
corto.

Si un servidor no responde, prueba con otro de confianza o vuelve al método WKD.

### 3. Confirma la huella

```powershell
gpg --fingerprint <FINGERPRINT_OFICIAL>
```

`--fingerprint` muestra la huella completa de la llave importada. Compara esa
huella con la publicada en la página oficial. Los espacios no importan, los
caracteres sí.

Si la huella no coincide, detente. No confíes en esa llave. Bórrala y vuelve a
importarla usando los datos correctos.

### 4. Verifica la firma

```powershell
gpg --verify .\archlinux-YYYY.MM.DD-x86_64.iso.sig .\archlinux-YYYY.MM.DD-x86_64.iso
```

`--verify` comprueba una firma. El **primer** argumento es el archivo `.sig` y
el **segundo** es la ISO. El orden importa: primero la firma, después la imagen.

![Salida de gpg --verify en PowerShell mostrando una firma válida](/cursos/arch-linux/arch-gpg-verify-powershell.webp)

### Opcional: interfaz gráfica (Kleopatra)

Kleopatra viene con Gpg4win y comparte el llavero con `gpg`. Lo que importes en
terminal aparece en Kleopatra y viceversa.

1. Abre **Kleopatra**.

1. Si ya importaste la llave por terminal, aparecerá en tus certificados. Si no,
   usa la opción para buscar en servidor y pega el correo oficial o la huella
   completa del firmante.

   ![Importación de la llave de Pierre en Kleopatra](/cursos/arch-linux/arch-kleopatra-import-key.webp)

1. Abre los detalles de la llave y compara la **huella completa** con la de la
   página oficial.

1. Coloca la ISO y el `.sig` en la misma carpeta.

1. Usa **Descifrar/Verificar** y selecciona el archivo `.sig`. Si pregunta por
   el archivo firmado, elige la ISO.

1. Revisa el resultado y confirma que la huella del firmante coincide con la
   oficial.

![Resultado de verificación en Kleopatra con firma válida y aviso de confianza](/cursos/arch-linux/arch-kleopatra-good-signature.webp)

Si Kleopatra informa de que la firma es válida, el archivo coincide con la llave
importada. Que esa llave sea la auténtica depende de la huella: compárala
siempre con la página de Arch.

Si te aparece el aviso de confianza, podés certificar la llave en Kleopatra para
quitarlo. Ese proceso da para otro video; por ahora basta con que la firma sea
válida y la huella coincida con la oficial.

![Ejemplo de certificación de llave en Kleopatra](/cursos/arch-linux/arch-kleopatra-certify-key.webp)

## Lista de comprobación final

Antes de crear el USB o montar la ISO en una máquina virtual, confirma esto:

- Descargaste la ISO desde `archlinux.org/download`, por un mirror oficial o por
  torrent.
- El **SHA-256** de tu archivo coincide con el publicado en la página.
- Si verificaste la firma: `gpg --verify` devolvió `Good signature`.
- Si verificaste la firma: la **huella** de la llave coincide con la oficial.

> **Aviso:** Ante cualquier discrepancia, detente. No grabes el USB ni inicies
> la instalación. Borra la ISO y el `.sig` y vuelve a descargarlos desde una
> fuente oficial.

## Preguntas frecuentes

### ¿Es obligatorio verificar la firma?

No es obligatorio para completar una instalación, pero sí es una buena práctica.
Para detectar una descarga incompleta o dañada, el hash publicado en la página
oficial ya cubre el caso más común. La firma añade autoría y protege mejor
frente a un mirror o un hash alterados.

Si estás empezando, haz primero el hash. Cuando ese paso te salga cómodo, añade
la verificación con firma.

### Repaso rápido

Si puedes responder estas preguntas con tus propias palabras, estás listo para
seguir:

1. ¿Qué es una imagen ISO y en qué se diferencia de un `.img`?
1. ¿Qué comprueba un hash SHA-256 y qué no comprueba?
1. ¿Qué añade la firma `.sig` frente al hash?
1. ¿Para qué sirve la huella y con qué la comparas?
1. ¿Qué haces si `gpg --verify` devuelve `BAD signature`?

## Próxima lección

Con la imagen verificada ya tienes el ingrediente principal. El siguiente paso
depende de la ruta que elijas:

- Si vas a instalar en hardware real, sigue con **lección 1.3: Crear el USB de
  instalación**.
- Si vas por máquina virtual, sigue con **lección 1.4: Crear la máquina
  virtual**.

## Errores comunes

### Interpreta la salida

| Salida de `gpg --verify`                                       | Qué significa                             | Qué hacer                                                  |
| -------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------- |
| `Good signature from "..."`                                    | La firma corresponde a la llave importada | Continúa si la huella coincide con la página oficial       |
| `WARNING: This key is not certified with a trusted signature!` | GPG no tiene confianza local en esa llave | No invalida la firma. Comprueba la huella contra la página |
| `Can't check signature: No public key`                         | No tienes la llave pública del firmante   | Importa la llave y vuelve a verificar                      |
| `BAD signature`                                                | La firma no coincide con el archivo       | Borra la ISO y el `.sig` y descárgalos de nuevo            |

**`winget` no reconoce el paquete o no responde**

Comprueba si WinGet está disponible:

```powershell
winget --version
```

Si falla, abre PowerShell como administrador y repara WinGet:

```powershell
Install-Module Microsoft.WinGet.Client -Force
Repair-WinGetPackageManager -AllUsers
```

`Install-Module` instala el módulo oficial desde PowerShell Gallery.
`Repair-WinGetPackageManager -AllUsers` repara el cliente de WinGet para todos
los usuarios del equipo. Si PowerShell pregunta por NuGet o PSGallery, acepta.

Después cierra PowerShell, ábrelo de nuevo y prueba otra vez:

```powershell
winget --version
```

Si sigue sin funcionar, instala **App Installer** desde Microsoft Store o
descarga Gpg4win desde su web oficial y continúa sin `winget`.

**`gpg` no se reconoce como comando**

La instalación terminó, pero PowerShell todavía no ve el `PATH` nuevo. Cierra la
ventana de PowerShell, abre otra y ejecuta:

```powershell
gpg --version
```

Si sigue sin aparecer, revisa que la instalación haya terminado correctamente.

**`gpg` no encuentra la llave o el servidor no responde**

Si usaste WKD y falló, prueba con el servidor de llaves y la huella completa. Si
usaste un servidor de llaves y falló, prueba con otro servidor de confianza o
vuelve a WKD:

```powershell
gpg --auto-key-locate clear,wkd -v --locate-external-key <CORREO_OFICIAL>
```
