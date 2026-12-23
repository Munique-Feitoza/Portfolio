'use strict';

/* ────────────────────────────────────────────────────────────────────────
 *  MUNUX KERNEL LOGS — Full Article Translations (pt / en / de / es / ja)
 * ──────────────────────────────────────────────────────────────────────── */

window.MUNUX_DISPATCH_CONTENT = {
  'dispatch-000': {
    pt: `
### O Problema: Regressão de Canal Copy Engine em GPUs NVIDIA Pre-Kepler

Em GPUs NVIDIA pré-Kepler (famílias Tesla, Fermi e NVC0 iniciais) rodando sob o driver open-source **nouveau** do kernel Linux, um refatoramento no gerenciamento de canais assumiu que todas as placas suportavam alocação privilegiada de canal Copy Engine (CE). Em placas mais antigas, essa suposição fazia a inicialização do canal falhar com \`-EINVAL\`.

---

### Análise de Causa Raiz (NVKM / DRM)

Ao rastrear o caminho de criação de canal no subsistema \`nvkm\` e na interface DRM do nouveau, o bug ficava isolado na seleção da classe de canal:

\`\`\`c
/* GPUs pré-Kepler não expõem o canal CE privilegiado */
if (device->card_type >= NV_E0) {
    /* Caminho Kepler+ */
} else {
    /* Preserva o caminho compatível pré-Kepler */
}
\`\`\`

---

### Correção Upstream & Backports para \`-stable\`

O patch ([a2b7b707d75e](https://linux.googlesource.com/linux/kernel/git/torvalds/linux/+/a2b7b707d75e605d31fb3d85a6b27f8bb2a01413)) foi revisado por **Dave Airlie**, integrado no **mainline do Linux (v7.4-rc2+)** e selecionado para as branches **\`-stable\` 6.6, 6.12, 6.18 e 7.3**.

O artigo técnico completo está publicado no **Zenodo (CERN)** sob o DOI \`10.5281/zenodo.24641037\`.
`,
    de: `
### Das Problem: Copy-Engine-Regression auf Pre-Kepler-NVIDIA-GPUs

Auf älteren NVIDIA-GPUs vor Kepler (Tesla, Fermi und frühe NVC0-Familien) unter dem Open-Source-Treiber **nouveau** im Linux-Kernel führte eine Umstellung der Kanalverwaltung dazu, dass für alle Karten ein privilegierter Copy-Engine-(CE)-Kanal angefordert wurde. Bei älterer Hardware schlug die Kanal-Initialisierung mit \`-EINVAL\` fehl.

---

### Ursachenanalyse (NVKM / DRM)

Beim Tracing der Kanalerstellung im \`nvkm\`-Subsystem und der DRM-Schicht zeigte sich der Fehler bei der Auswahl der Kanalklasse:

\`\`\`c
/* Pre-Kepler-GPUs besitzen keinen privilegierten CE-Kanal */
if (device->card_type >= NV_E0) {
    /* Kepler+-Pfad */
} else {
    /* Kompatiblen Pre-Kepler-Pfad beibehalten */
}
\`\`\`

---

### Upstream-Fix & \`-stable\`-Backports

Der Patch ([a2b7b707d75e](https://linux.googlesource.com/linux/kernel/git/torvalds/linux/+/a2b7b707d75e605d31fb3d85a6b27f8bb2a01413)) wurde von **Dave Airlie** begutachtet, in den **Linux-Mainline (v7.4-rc2+)** gemergt und für die **\`-stable\`-Branches 6.6, 6.12, 6.18 und 7.3** übernommen.

Das vollständige Forschungspapier ist auf **Zenodo (CERN)** unter der DOI \`10.5281/zenodo.24641037\` veröffentlicht.
`,
    es: `
### El Problema: Regresión del Canal Copy Engine en GPUs NVIDIA Pre-Kepler

En GPUs NVIDIA anteriores a Kepler (familias Tesla, Fermi y primeras NVC0) ejecutando el controlador libre **nouveau** del kernel Linux, una refactorización asumió que todas las tarjetas soportaban asignación privilegiada de canal Copy Engine (CE). En hardware antiguo, la inicialización fallaba con \`-EINVAL\`.

---

### Análisis de Causa Raíz (NVKM / DRM)

Al rastrear la ruta de creación de canales en el subsistema \`nvkm\` y la capa DRM, el fallo se localizó en la selección de la clase de canal:

\`\`\`c
/* Las GPUs pre-Kepler no exponen el canal CE privilegiado */
if (device->card_type >= NV_E0) {
    /* Ruta Kepler+ */
} else {
    /* Preservar ruta compatible pre-Kepler */
}
\`\`\`

---

### Corrección Upstream y Backports \`-stable\`

El parche ([a2b7b707d75e](https://linux.googlesource.com/linux/kernel/git/torvalds/linux/+/a2b7b707d75e605d31fb3d85a6b27f8bb2a01413)) fue revisado por **Dave Airlie**, integrado en **Linux mainline (v7.4-rc2+)** y seleccionado para las ramas **\`-stable\` 6.6, 6.12, 6.18 y 7.3**.

El artículo completo está publicado en **Zenodo (CERN)** con el DOI \`10.5281/zenodo.24641037\`.
`,
    ja: `
### 問題: Pre-Kepler NVIDIA GPU における Copy Engine チャンネル回帰

Linux カーネルのオープンソース **nouveau** ドライバ上で動作する Kepler 以前の NVIDIA GPU（Tesla、Fermi、初期 NVC0 ファミリ）において、チャンネル管理のリファクタリングにより全 GPU が特権 Copy Engine (CE) チャンネルをサポートしていると仮定され、古い GPU で \`-EINVAL\` エラーが発生していました。

---

### 根本原因の解析 (NVKM / DRM)

\`nvkm\` サブシステムおよび DRM 層でのチャンネル生成経路を追跡した結果、チャンネルクラス選択処理に問題があることを特定しました：

\`\`\`c
/* Pre-Kepler GPU は特権 CE チャンネルを公開しない */
if (device->card_type >= NV_E0) {
    /* Kepler 以降のパス */
} else {
    /* Pre-Kepler 互換パスを維持 */
}
\`\`\`

---

### Upstream 修正と \`-stable\` バックポート

このパッチ（[a2b7b707d75e](https://linux.googlesource.com/linux/kernel/git/torvalds/linux/+/a2b7b707d75e605d31fb3d85a6b27f8bb2a01413)）は **Dave Airlie** によりレビューされ、**Linux メインライン (v7.4-rc2+)** にマージ、さらに **\`-stable\` 6.6 / 6.12 / 6.18 / 7.3** ブランチへバックポートされました。

論文全文は **Zenodo (CERN)** にて DOI \`10.5281/zenodo.24641037\` で公開されています。
`
  },

  'dispatch-001': {
    en: `
### The Elephant in the Global Banking Room

In modern tech circles, it is common to hear: *"Why don't banks just rewrite everything in Go, Rust, or cloud microservices?"*

Anyone asking that question has rarely dealt with transactions where losing a single byte or recording a debit out of order isn't just a bug — it violates international regulations, halts clearinghouses, and causes billions in losses.

**IBM Z** hardware and **z/OS** were engineered with one core mandate: **real-time transaction processing with strict integrity and continuous availability (the legendary 99.999% uptime)**.

---

### 1. Silicon-Level Numeric Precision: EBCDIC & COMP-3

In x86 environments and modern languages, decimal numbers often suffer from IEEE 754 floating-point rounding errors:

\`\`\`javascript
// Standard JavaScript or Python:
0.1 + 0.2 === 0.3; // Returns FALSE! Evaluates to 0.30000000000000004
\`\`\`

In Mainframe and **COBOL**, that margin of error does not exist. **Packed Decimal (COMP-3)** encodes two decimal digits per byte (4 bits per digit), reserving the final nibble for the sign (\`C\` positive, \`D\` negative):

\`\`\`cobol
01  SALDO-CORRENTE    PIC S9(11)V99 COMP-3.
01  TAXA-TRANSACAO    PIC 9(03)V999 COMP-3.
\`\`\`

**z/Architecture** CPU instructions execute decimal arithmetic directly in silicon, guaranteeing exact precision down to every cent.

---

### 2. JCL: The Definitive Batch Workload Orchestrator

On z/OS, **JCL (Job Control Language)** declares the exact datasets, libraries, and resources a program requires before it is even loaded into memory:

\`\`\`jcl
//PROCESSA JOB (ACCT),'MUNIQUE',CLASS=A,MSGCLASS=X
//STEP01   EXEC PGM=FINBATCH
//STEPLIB  DD   DSN=SYS2.COBOL.LOADLIB,DISP=SHR
//ENTRADA  DD   DSN=PROD.TRANS.DIARIA,DISP=SHR
//SAIDA    DD   DSN=PROD.SALDOS.CONSOL,
//              DISP=(NEW,CATLG,DELETE),
//              SPACE=(CYL,(50,10),RLSE)
//SYSOUT   DD   SYSOUT=*
\`\`\`

If an input dataset is missing or locked by another critical job, z/OS never even allocates memory for the binary — concurrency is enforced directly by the I/O subsystem.

---

### 3. The Zowe & VS Code Revolution

Through my **IBM certifications (IBM Z Xplore All-Star, Advanced & Enterprise COBOL with VSCode)**, the most exciting shift is modern mainframe tooling: **Zowe CLI**, **Ansible for z/OS**, and **VS Code** let us submit JCL, inspect JES spoolers, and version COBOL with standard Git workflows.

> **Conclusion:** The Mainframe is not the past. It is the invisible backbone of mission-critical engineering — and understanding it makes you a far more rigorous engineer in every stack.
`,
    de: `
### Der Elefant im Raum des globalen Bankwesens

In modernen Tech-Kreisen hört man oft: *"Warum schreiben Banken nicht einfach alles in Go, Rust oder Cloud-Microservices neu?"*

Wer diese Frage stellt, hatte selten mit Transaktionen zu tun, bei denen der Verlust eines einzigen Bytes oder eine falsche Buchungsreihenfolge nicht nur ein Bug ist — sondern gegen internationale Vorschriften verstößt, Clearingstellen lahmlegt und Milliardenverluste verursacht.

**IBM Z**-Hardware und **z/OS** wurden für ein zentrales Ziel entwickelt: **Echtzeit-Transaktionsverarbeitung mit strikter Integrität und kontinuierlicher Verfügbarkeit (99,999 % Uptime)**.

---

### 1. Numerische Präzision im Silizium: EBCDIC & COMP-3

Auf x86-Systemen und in modernen Sprachen leiden Dezimalzahlen unter IEEE-754-Gleitkomma-Ungenauigkeiten:

\`\`\`javascript
// Standard-JavaScript oder Python:
0.1 + 0.2 === 0.3; // Ergibt FALSE! 0.30000000000000004
\`\`\`

Auf Mainframes und in **COBOL** existiert diese Fehlerquelle nicht. **Packed Decimal (COMP-3)** kodiert zwei Dezimalziffern pro Byte (4 Bit pro Ziffer) und reserviert das letzte Nibble für das Vorzeichen (\`C\` positiv, \`D\` negativ):

\`\`\`cobol
01  SALDO-CORRENTE    PIC S9(11)V99 COMP-3.
01  TAXA-TRANSACAO    PIC 9(03)V999 COMP-3.
\`\`\`

Die CPU-Instruktionen der **z/Architecture** führen Dezimalarithmetik direkt in der Hardware aus und garantieren absolute Präzision auf jeden Cent.

---

### 2. JCL: Der ultimative Batch-Orchestrator

Auf z/OS definiert **JCL (Job Control Language)** präzise alle benötigten Datasets und Ressourcen, noch bevor ein Programm in den Speicher geladen wird:

\`\`\`jcl
//PROCESSA JOB (ACCT),'MUNIQUE',CLASS=A,MSGCLASS=X
//STEP01   EXEC PGM=FINBATCH
//STEPLIB  DD   DSN=SYS2.COBOL.LOADLIB,DISP=SHR
//ENTRADA  DD   DSN=PROD.TRANS.DIARIA,DISP=SHR
//SAIDA    DD   DSN=PROD.SALDOS.CONSOL,
//              DISP=(NEW,CATLG,DELETE),
//              SPACE=(CYL,(50,10),RLSE)
//SYSOUT   DD   SYSOUT=*
\`\`\`

Fehlt eine Eingabedatei oder ist sie exklusiv gesperrt, belegt das Binary gar nicht erst Arbeitsspeicher — Parallelität wird direkt vom I/O-Subsystem gesteuert.

---

### 3. Die Zowe- & VS-Code-Revolution

Bei meinen **IBM-Zertifizierungen (IBM Z Xplore All-Star, Advanced & Enterprise COBOL with VSCode)** hat mich besonders das moderne Tooling fasziniert: Mit **Zowe CLI**, **Ansible for z/OS** und **VS Code** lassen sich JCL-Jobs absenden, JES-Spools prüfen und COBOL-Code direkt in modernen Git-Workflows versionieren.

> **Fazit:** Der Mainframe ist nicht die Vergangenheit. Er ist das unsichtbare Rückgrat geschäftskritischer Systeme — und ihn zu verstehen macht jeden Entwickler in jeder Stack deutlich präziser.
`,
    es: `
### El elefante en la habitación de la banca mundial

En el ecosistema tecnológico moderno es habitual escuchar: *"¿Por qué los bancos no reescriben todo en Go, Rust o microservicios en la nube?"*

Quien hace esa pregunta rara vez ha trabajado con transacciones donde perder un solo byte o registrar un débito fuera de orden viola regulaciones internacionales y paraliza cámaras de compensación.

El hardware **IBM Z** y **z/OS** fueron diseñados para un objetivo fundamental: **procesamiento transaccional en tiempo real con integridad estricta y disponibilidad continua (99.999% de uptime)**.

---

### 1. Precisión numérica en silicio: EBCDIC y COMP-3

En arquitecturas x86 y lenguajes modernos, los decimales sufren imprecisiones de punto flotante IEEE 754:

\`\`\`javascript
// En JavaScript o Python convencional:
0.1 + 0.2 === 0.3; // Devuelve FALSE: 0.30000000000000004
\`\`\`

En Mainframe y **COBOL**, ese margen de error no existe. **Packed Decimal (COMP-3)** codifica dos dígitos por byte (4 bits por dígito) y reserva el último nibble para el signo (\`C\` positivo, \`D\` negativo):

\`\`\`cobol
01  SALDO-CORRENTE    PIC S9(11)V99 COMP-3.
01  TAXA-TRANSACAO    PIC 9(03)V999 COMP-3.
\`\`\`

Las instrucciones de **z/Architecture** ejecutan la aritmética decimal directamente en el silicio, garantizando exactitud matemática absoluta.

---

### 2. JCL: El orquestador definitivo de cargas batch

En z/OS, **JCL (Job Control Language)** declara los datasets y recursos exactos antes de cargar el programa en memoria:

\`\`\`jcl
//PROCESSA JOB (ACCT),'MUNIQUE',CLASS=A,MSGCLASS=X
//STEP01   EXEC PGM=FINBATCH
//STEPLIB  DD   DSN=SYS2.COBOL.LOADLIB,DISP=SHR
//ENTRADA  DD   DSN=PROD.TRANS.DIARIA,DISP=SHR
//SAIDA    DD   DSN=PROD.SALDOS.CONSOL,
//              DISP=(NEW,CATLG,DELETE),
//              SPACE=(CYL,(50,10),RLSE)
//SYSOUT   DD   SYSOUT=*
\`\`\`

---

### 3. La revolución de Zowe y VS Code

Con **Zowe CLI**, **Ansible para z/OS** y **VS Code**, hoy enviamos JCLs, inspeccionamos spoolers JES y versionamos COBOL con el mismo flujo ágil de Git.

> **Conclusión:** El Mainframe no es el pasado; es la columna vertebral invisible de la ingeniería de misión crítica.
`,
    ja: `
### 世界の銀行システムにおける「巨大な前提」

現代の開発界隈ではよくこう言われます：*「なぜ銀行は Go や Rust、クラウドのマイクロサービスにすべて書き換えないのか？」*

1バイトの欠損や引き落とし順序の誤りが単なるバグではなく、国際規制違反や決済網の停止につながる領域では、**IBM Z** と **z/OS** が持つ **厳格な整合性と連続稼働（99.999% の稼働率）** に代わるものがありません。

---

### 1. シリコンレベルでの数値精度：EBCDIC と COMP-3

x86 環境や現代的な言語では IEEE 754 浮動小数点数の誤差が避けられません：

\`\`\`javascript
// JavaScript や Python では:
0.1 + 0.2 === 0.3; // FALSE (0.30000000000000004)
\`\`\`

メインフレームと **COBOL** では **Packed Decimal (COMP-3)** により 1 バイトに 2 桁（各 4 ビット）を格納し、最後のニブルで符号（\`C\` 正、\`D\` 負）を表します：

\`\`\`cobol
01  SALDO-CORRENTE    PIC S9(11)V99 COMP-3.
01  TAXA-TRANSACAO    PIC 9(03)V999 COMP-3.
\`\`\`

**z/Architecture** の CPU 命令がハードウェア上で直接 10 進演算を実行するため、1 セントの誤差も許されない取引で完全な精度が保証されます。

---

### 2. JCL：バッチ処理の究極のオーケストレータ

z/OS の **JCL (Job Control Language)** はプログラムをメモリにロードする前に必要なデータセットやリソースを厳密に宣言します：

\`\`\`jcl
//PROCESSA JOB (ACCT),'MUNIQUE',CLASS=A,MSGCLASS=X
//STEP01   EXEC PGM=FINBATCH
//STEPLIB  DD   DSN=SYS2.COBOL.LOADLIB,DISP=SHR
//ENTRADA  DD   DSN=PROD.TRANS.DIARIA,DISP=SHR
//SAIDA    DD   DSN=PROD.SALDOS.CONSOL,
//              DISP=(NEW,CATLG,DELETE),
//              SPACE=(CYL,(50,10),RLSE)
//SYSOUT   DD   SYSOUT=*
\`\`\`

---

### 3. Zowe と VS Code による刷新

**Zowe CLI**、**Ansible for z/OS**、**VS Code** により、JCL の投入や JES スプールの確認、COBOL コードの Git バージョン管理までモダンな開発体験が実現しています。

> **結論：** メインフレームは過去のものではなく、ミッションクリティカル工学の不可欠な基盤です。
`
  },

  'dispatch-002': {
    en: `
### The Silence Before the First Clock Cycle

When you power on a machine, the CPU has no concept of windows, files, or virtual memory. It wakes up in **16-bit Real Mode**, behaving like an Intel 8086 from 1978 with 1 MB of addressable RAM and zero memory protection.

I built **MUNUX** to demystify this black box from the first instruction up.

---

### 1. The 512-Byte Bootloader

The BIOS reads the first disk sector, checks for the \`0x55AA\` magic signature, copies those 512 bytes to \`0x7C00\`, and jumps there. In NASM Assembly, we initialize segment registers and enable the **A20 line** to access memory beyond 1 MB:

\`\`\`nasm
[BITS 16]
[ORG 0x7C00]

start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov ss, ax
    mov sp, 0x7C00
    sti

    in al, 0x92
    or al, 2
    out 0x92, al
\`\`\`

---

### 2. Jumping to 32-bit Protected Mode

We load the **GDT (Global Descriptor Table)** and set the PE bit in \`CR0\`, followed by a far jump to flush the instruction pipeline:

\`\`\`nasm
    lgdt [gdt_descriptor]
    mov eax, cr0
    or eax, 0x1
    mov cr0, eax
    jmp 0x08:init_pm

[BITS 32]
init_pm:
    mov ax, 0x10
    mov ds, ax
    mov ss, ax
    mov es, ax
    mov esp, 0x90000
    call kernel_main
\`\`\`

---

### 3. Rust \`no_std\` Inside the Kernel

In MUNUX, low-level setup and IDT interrupts live in C/Assembly, while memory-critical queues and buffers run in **Rust \`no_std\`** without heap allocation:

\`\`\`rust
#![no_std]
use core::panic::PanicInfo;

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    let vga = 0xB8000 as *mut u16;
    unsafe { *vga = 0x4F50; }
    loop {}
}
\`\`\`

Building an OS from scratch fundamentally changes how you view software: every interrupt, context switch, and cache line becomes tangible.
`,
    de: `
### Die Stille vor dem ersten Taktzyklus

Beim Einschalten kennt die CPU weder Fenster noch Dateien oder virtuellen Speicher. Sie startet im **16-Bit-Real-Mode** wie ein Intel 8086 von 1978 — mit 1 MB RAM und ohne Speicherschutz.

Um diese Blackbox zu entmystifizieren, habe ich **MUNUX** von Grund auf entwickelt.

---

### 1. Der 512-Byte-Bootloader

Das BIOS prüft den ersten Sektor auf die Signatur \`0x55AA\`, lädt ihn an Adresse \`0x7C00\` und springt dorthin. In NASM-Assembly initialisieren wir die Segmente und aktivieren die **A20-Leitung**:

\`\`\`nasm
[BITS 16]
[ORG 0x7C00]

start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov ss, ax
    mov sp, 0x7C00
    sti

    in al, 0x92
    or al, 2
    out 0x92, al
\`\`\`

---

### 2. Sprung in den 32-Bit-Protected-Mode

Wir laden die **GDT (Global Descriptor Table)**, setzen das PE-Bit in \`CR0\` und führen einen Far-Jump aus, um die Pipeline zu leeren:

\`\`\`nasm
    lgdt [gdt_descriptor]
    mov eax, cr0
    or eax, 0x1
    mov cr0, eax
    jmp 0x08:init_pm

[BITS 32]
init_pm:
    mov ax, 0x10
    mov ds, ax
    mov ss, ax
    mov es, ax
    mov esp, 0x90000
    call kernel_main
\`\`\`

---

### 3. Rust \`no_std\` im Kernel

Im MUNUX-Kernel laufen Low-Level-Interrupts (IDT) in C/Assembly, während speicherkritische Puffer in **Rust \`no_std\`** ohne Standardbibliothek laufen:

\`\`\`rust
#![no_std]
use core::panic::PanicInfo;

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    let vga = 0xB8000 as *mut u16;
    unsafe { *vga = 0x4F50; }
    loop {}
}
\`\`\`

Ein eigenes Betriebssystem zu bauen verändert den Blick auf jede CPU-Instruktion, jeden Kontextwechsel und jede Cache-Line dauerhaft.
`,
    es: `
### El silencio antes del primer ciclo de reloj

Al encender la computadora, la CPU despierta en **Real Mode de 16 bits**, con apenas 1 MB de RAM y sin protección de memoria. Creé **MUNUX** para desmitificar todo ese arranque desde cero.

---

### 1. El Bootloader de 512 bytes

La BIOS busca la firma \`0x55AA\` en el primer sector, lo copia a \`0x7C00\` y salta allí. En Assembly NASM configuramos los segmentos y habilitamos la línea **A20**:

\`\`\`nasm
[BITS 16]
[ORG 0x7C00]

start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov ss, ax
    mov sp, 0x7C00
    sti

    in al, 0x92
    or al, 2
    out 0x92, al
\`\`\`

---

### 2. Saltando al Modo Protegido de 32 bits

Cargamos la **GDT (Global Descriptor Table)** y activamos el bit PE en \`CR0\`:

\`\`\`nasm
    lgdt [gdt_descriptor]
    mov eax, cr0
    or eax, 0x1
    mov cr0, eax
    jmp 0x08:init_pm

[BITS 32]
init_pm:
    mov ax, 0x10
    mov ds, ax
    mov ss, ax
    mov es, ax
    mov esp, 0x90000
    call kernel_main
\`\`\`

---

### 3. Rust \`no_std\` en el Kernel

\`\`\`rust
#![no_std]
use core::panic::PanicInfo;

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    let vga = 0xB8000 as *mut u16;
    unsafe { *vga = 0x4F50; }
    loop {}
}
\`\`\`
`,
    ja: `
### 最初のクロックサイクル前の静寂

電源投入直後の CPU は 1978 年の Intel 8086 と同じ **16 ビットリアルモード** で起動し、メモリ保護も仮想メモリも存在しません。このブラックボックスを解明するため **MUNUX** をゼロから構築しました。

---

### 1. 512 バイトのブートローダ

BIOS は \`0x55AA\` シグネチャを検証して \`0x7C00\` にロードします。NASM アセンブリでセグメントレジスタを初期化し **A20 ライン** を有効化します：

\`\`\`nasm
[BITS 16]
[ORG 0x7C00]

start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov ss, ax
    mov sp, 0x7C00
    sti

    in al, 0x92
    or al, 2
    out 0x92, al
\`\`\`

---

### 2. 32 ビットプロテクトモードへの移行

**GDT** をロードし \`CR0\` の PE ビットを立ててファージャンプを行います：

\`\`\`nasm
    lgdt [gdt_descriptor]
    mov eax, cr0
    or eax, 0x1
    mov cr0, eax
    jmp 0x08:init_pm

[BITS 32]
init_pm:
    mov ax, 0x10
    mov ds, ax
    mov ss, ax
    mov es, ax
    mov esp, 0x90000
    call kernel_main
\`\`\`

---

### 3. カーネル内の Rust \`no_std\`

\`\`\`rust
#![no_std]
use core::panic::PanicInfo;

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    let vga = 0xB8000 as *mut u16;
    unsafe { *vga = 0x4F50; }
    loop {}
}
\`\`\`
`
  },

  'dispatch-003': {
    en: `
### Defensive Code Comes From Understanding the Attack

In compiled native languages (C, C++, Assembly, and FFI with Rust), the biggest risks lie in **memory management, stack frame layout, and how the compiler emits instructions inside an ELF binary**.

Reaching **#2 Nationally with 100% completion on HackerSec CTF** and earning **HCP v2** wasn't about running automated scanners — it was about disassembling binaries down to Assembly.

---

### 1. Anatomy of a Classic Stack Buffer Overflow

\`\`\`c
void process_packet(const char *input) {
    char buffer[64];
    /* DANGER: strcpy does not check bounds! */
    strcpy(buffer, input);
}
\`\`\`

On \`x86_64\`, an oversized input overwrites \`RBP\` and the **Return Address (\`RIP\`)**, allowing control-flow hijacking via **ROP (Return-Oriented Programming)** chains.

---

### 2. What Offensive Work Teaches a Systems Builder

* **Rust Ownership & Slices:** Eliminates entire classes of use-after-free and buffer overflows at compile time.
* **Seccomp Syscall Filtering:** Restricts Linux daemons so even compromised processes cannot invoke \`execve\`.
* **Least Privilege:** Bare-metal telemetry daemons drop privileges and use minimal Linux capabilities (\`CAP_SYS_RAWIO\`) only when strictly required.

> **Conclusion:** Offensive security and SRE share the exact same goal: finding where systems break under adversarial stress before production does.
`,
    de: `
### Defensiver Code entsteht durch das Verständnis des Angriffs

In nativen Sprachen (C, C++, Assembly und Rust-FFI) liegen die größten Risiken im **Speichermanagement, Stack-Frame-Layout und der Struktur von ELF-Binaries**.

**Platz 2 im nationalen HackerSec-CTF (100 % gelöst)** und das **HCP-v2-Zertifikat** bedeuteten, Binaries bis auf Assembly-Ebene zu zerlegen.

---

### 1. Anatomie eines klassischen Stack Buffer Overflows

\`\`\`c
void process_packet(const char *input) {
    char buffer[64];
    /* GEFAHR: strcpy prüft keine Grenzen! */
    strcpy(buffer, input);
}
\`\`\`

Auf \`x86_64\` überschreibt eine zu lange Eingabe \`RBP\` und die **Rücksprungadresse (\`RIP\`)**, wodurch Angreifer den Kontrollfluss über **ROP-Chains (Return-Oriented Programming)** übernehmen können.

---

### 2. Was offensive Sicherheit Systementwicklern lehrt

* **Rust Ownership & Slices:** Verhindert Use-after-Free und Buffer Overflows bereits zur Compile-Zeit.
* **Seccomp-Syscall-Filter:** Beschränkt Linux-Daemons so, dass selbst kompromittierte Prozesse kein \`execve\` ausführen können.
* **Least Privilege:** Bare-Metal-Telemetrie-Daemons laufen mit minimalen Linux-Capabilities statt als \`root\`.

> **Fazit:** Offensive Security und SRE verfolgen dasselbe Ziel: Bruchstellen unter Extrembedingungen zu finden, bevor es die Produktion tut.
`,
    es: `
### El código defensivo nace de conocer el ataque

En lenguajes nativos (C, C++, Assembly y FFI con Rust), los mayores riesgos están en la **gestión de memoria, el stack frame y la estructura de los binarios ELF**.

Alcanzar el **Top 2 Nacional (100% resuelto) en HackerSec CTF** y obtener **HCP v2** consistió en desmontar binarios hasta el nivel de Assembly.

---

### 1. Anatomía de un Stack Buffer Overflow

\`\`\`c
void process_packet(const char *input) {
    char buffer[64];
    /* PELIGRO: strcpy no verifica límites */
    strcpy(buffer, input);
}
\`\`\`

En \`x86_64\`, una entrada mayor desborda hacia \`RBP\` y la **dirección de retorno (\`RIP\`)**, permitiendo cadenas **ROP (Return-Oriented Programming)**.

---

### 2. Lecciones para la ingeniería defensiva

* **Ownership en Rust:** Elimina use-after-free y buffer overflows en compilación.
* **Filtros Seccomp:** Limitan las syscalls permitidas en daemons Linux.
* **Mínimo Privilegio:** Daemons bare-metal con capabilities mínimas en lugar de \`root\`.
`,
    ja: `
### 防御的コードは攻撃の理解から生まれる

C、C++、Assembly、Rust FFI などのネイティブ言語では、最大の脅威は **メモリ管理、スタックフレーム配置、ELF バイナリ構造** に潜んでいます。

**HackerSec CTF 全国2位（全問制覇）** および **HCP v2** の取得は、バイナリをアセンブリレベルまで逆アセンブルして解析した結果です。

---

### 1. 古典的なスタックバッファオーバーフローの構造

\`\`\`c
void process_packet(const char *input) {
    char buffer[64];
    /* 危険: strcpy は境界チェックを行わない */
    strcpy(buffer, input);
}
\`\`\`

\`x86_64\` では境界を超えた入力が \`RBP\` と **リターンアドレス (\`RIP\`)** を上書きし、**ROP (Return-Oriented Programming)** による制御奪取が可能になります。

---

### 2. システム構築に活かされる攻撃的思考

* **Rust の所有権とスライス：** コンパイル時に use-after-free やバッファオーバーフローを排除。
* **Seccomp フィルタ：** Linux デーモンの許可システムコールを制限し \`execve\` 実行を防止。
* **最小権限の原則：** ベアメタル監視デーモンも \`root\` ではなく最小限の Linux capability のみで動作させます。
`
  }
};
