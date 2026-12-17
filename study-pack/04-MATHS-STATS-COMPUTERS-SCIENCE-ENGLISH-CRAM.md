# Module 04: Maths, Statistics, Computers, Science & English (Zero-to-Exam Guide)

> **How to use this guide:** Covers **~50–53 questions (~130 marks)**. Every formula, computer concept, science law, and English grammar trap is explained simply with step-by-step examples.

---

## 1. Statistics & Probability (Easy Marks Unique to APFC!)

### A. Mean, Median & Mode (Central Tendency)
- **Arithmetic Mean ($\bar{X}$):** Sum of all values ÷ Count of values.
- **Median:** Sort numbers from smallest to largest first!
  - If odd count ($n$): middle number at position $\frac{n+1}{2}$.
  - If even count ($n$): average of the two middle numbers ($\frac{n}{2}$ and $\frac{n}{2}+1$).
- **Mode:** Most frequently occurring number.
- **Empirical Formula (when a question gives two of them):**
  $$\text{Mode} = 3 \times \text{Median} - 2 \times \text{Mean}$$
  *Example:* Mean = 40, Mode = 46 → `46 = 3(Median) - 80 → 126 = 3(Median) → Median = 42`.
- **Combined Mean (merging two groups):**
  $$\bar{X}_{12} = \frac{n_1 \bar{X}_1 + n_2 \bar{X}_2}{n_1 + n_2}$$

### B. Standard Deviation, Variance & Coefficient of Variation (Dispersion)
- **Standard Deviation ($\sigma$)** measures how spread out the numbers are from the mean. **Variance = $\sigma^2$**.
- **Coefficient of Variation (CV):** Used to compare spread across different units:
  $$\text{CV} = \frac{\sigma}{\bar{X}} \times 100\%$$
  *Exam Trap (2016 APFC Q107):* Range, Quartile Deviation, Mean Deviation, Variance, and Standard Deviation are **Absolute** measures. **Coefficient of Variation is a RELATIVE measure** (unit-free percentage)!
- **Combined Standard Deviation (2016 APFC Q75):**
  $$\sigma_{12} = \sqrt{\frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}}, \quad\text{where } d_1 = \bar{X}_1 - \bar{X}_{12},\; d_2 = \bar{X}_2 - \bar{X}_{12}$$
- **Origin vs. Scale Trap:**
  - If you **add or subtract** the same number $c$ to every observation: Mean, Median, Mode all shift by $+c$, **but Variance and Standard Deviation DO NOT CHANGE!**
  - If you **multiply** every observation by $k$: Standard Deviation becomes $|k|\sigma$, Variance becomes $k^2\sigma^2$.
- **Correlation ($r$):** Always between **$-1$ and $+1$**. Regression coefficients: $b_{yx} \times b_{xy} = r^2$.

### C. Probability & Log Digits (Repeated in 2023 & 2025!)
- **Two Dice:** Total outcomes = $36$. Just count pairs carefully!
- **Round-Robin Matches / Handshakes among $n$ people:** $\frac{n(n-1)}{2}$.
- **Number of Digits in $a^b$ (2025 Q69):**
  $$\text{Digits} = \lfloor b \times \log_{10} a \rfloor + 1$$
  *(Memorize: $\log_{10} 2 = 0.3010$, $\log_{10} 3 = 0.4771$, $\log_{10} 5 = 0.6990$).*
  *Example:* Digits in $6^{25}$ = $\lfloor 25 \times (\log 2 + \log 3) \rfloor + 1 = \lfloor 25 \times 0.7781 \rfloor + 1 = \lfloor 19.45 \rfloor + 1 = 20$.

---

## 2. Elementary Maths & Reasoning Shortcuts

1. **Divisibility Rules:**
   - **By 8:** Last 3 digits divisible by 8.
   - **By 9:** Sum of all digits divisible by 9.
   - **By 11:** `(Sum of odd-position digits − Sum of even-position digits)` is `0` or multiple of `11`.
   - **By 88:** Must be divisible by **both 8 and 11**!
2. **3D Melting & Scaling:** When metal spheres/discs are melted into a new shape, **Total Volume stays equal**!
   - Sphere volume $\propto r^3$, Surface Area $\propto r^2$. Cylinder/Disc volume = $\pi r^2 h$.
3. **Successive Discounts:** Two discounts of $a\%$ and $b\%$ give net discount = $a + b - \frac{ab}{100}$ (always **less** than a single flat discount of $(a+b)\%$!).
4. **Partnership:** $\text{Profit} \propto \text{Capital} \times \text{Time}$. So $\text{Capital ratio} = \frac{P_1}{T_1} : \frac{P_2}{T_2} : \frac{P_3}{T_3}$.
5. **Calendar (Leap Year Trap):** Moving forward 1 ordinary year = `+1` day of week; moving across **29 February** of a leap year = `+2` days!
6. **Clock Angle at $H:M$:** $\text{Angle} = |30H - 5.5M|^\circ$.

---

## 3. Basic Knowledge of Computer Applications (5–10 Easy Questions!)

### A. Number Systems (Convert Anything in 30 Seconds!)
- **Binary (Base 2) ↔ Decimal (Base 10):** Multiply each bit by powers of 2 ($..., 8, 4, 2, 1$ and after decimal point: $0.5, 0.25, 0.125, 0.0625$).
  *Example:* $(0.1011)_2 = 0.5 + 0 + 0.125 + 0.0625 = 0.6875$.
- **Octal (Base 8) → Binary:** Replace each octal digit with **3 binary bits** (`4=100, 7=111, 3=011 → 473₈ = 100111011₂`).
- **Hexadecimal (Base 16, digits `0–9, A=10, B=11, C=12, D=13, E=14, F=15`) → Decimal:** Multiply by $16^0=1, 16^1=16, 16^2=256, 16^3=4096$.
- **Storage Units:** 1 Nibble = 4 bits; 1 Byte = 8 bits; `1 KB = 1024 B`; `1 MB = 1024 KB`; `1 GB = 1024 MB`; `1 TB = 1024 GB`.

### B. CPU Registers & Memory Hierarchy
- **Program Counter (PC):** Holds address of the **next instruction** to be executed.
- **Memory Address Register (MAR):** Holds address of the **memory location** currently being accessed for data.
- **Memory Buffer Register (MBR):** Holds the actual data moving to/from memory.
- **Instruction Register (IR):** Holds the instruction currently being decoded.
- **Speed Order (Fastest → Slowest):** Registers → Cache (SRAM) → Main Memory RAM (DRAM, *volatile*) → **Solid State Drive (SSD)** (*non-volatile flash, **zero spinning parts**, uses less power than Hard Disk Drive (HDD), can act as virtual memory!*) → HDD → CD/DVD.

### C. Operating Systems, Software, Networking & AI
- **Real-Time Operating System (RTOS):** Guarantees response within a **strict predetermined time** (used in aircraft, medical devices, robotics).
- **Language Translators:** Compiler, Interpreter, Assembler convert code. **Linker** joins compiled object modules + libraries into an executable (**NOT a translator!**).
- **Commands:** `CHKDSK` checks disk errors; `PING` tests network reachability.
- **OSI 7 Layers (Bottom → Top):** 1. Physical (cables/hub) → 2. Data Link (**MAC address**, switch) → 3. Network (**IP address**, router) → 4. Transport (**TCP/UDP**, segments) → 5. **Session** (manages/synchronizes communication sessions) → 6. Presentation (encryption/compression) → 7. Application (HTTP, SMTP, FTP, DNS).
- **IPv4 Address:** 4 numbers separated by dots, each **strictly `0` to `255`** (e.g., `102.45.221.710` is INVALID!).
- **Mesh Topology:** Total direct links among $n$ computers = $\frac{n(n-1)}{2}$ (`n=6 → 15`, `n=7 → 21`).
- **Protocols:** **SSL/TLS** = encrypts banking/HTTPS websites. **MIME** = formats non-ASCII email attachments (*NOT a security protocol!*). **SMPS** = Switch Mode Power Supply. **USB** = Universal Serial Bus.
- **AI & Programming:** ChatGPT is a **Large Language Model (LLM)**; **Graphics Processing Units (GPUs)** are preferred over CPUs for AI training because of massive parallel matrix math. **C / FORTRAN / Pascal** = procedural (top-down); **Java / C++** = Object-Oriented. In C, the **Dot operator (`.`)** accesses a structure member.

---

## 4. General Science & Environment (~10–13 Qs)

- **Physics:**
  - **Lens Power:** $P = \frac{1}{f\text{ (in metres)}}$ dioptres; combined $P = P_1 + P_2$ (`+` Convex, `−` Concave). Concave mirror for object at infinity forms **real, inverted image at Focus**.
  - **Collisions:** Elastic = Momentum + Kinetic Energy both conserved. **Inelastic** = **Momentum conserved, Kinetic Energy NOT conserved**.
  - **Electricity:** Power $P = \frac{V^2}{R}$ (constant resistance). Halving voltage cuts power to **1/4th**; doubling voltage makes power **4×**!
  - **Tech Acronyms:** **AWACS** = Airborne Warning and Control System; **GPS** works via **Trilateration** (measuring distances from satellites); **Drone Jamming** uses **Microwave** frequencies.
- **Chemistry & Environment:**
  - **Phenol** = Carbolic acid; **Fatty acids** = Carboxyl group (`-COOH`) at one end + Methyl (`-CH3`) at other; **Amines** = used in medicines & fibres; **Soaps** = Sodium/Potassium salts of fatty acids (**Sodium benzoate is a preservative, NOT a soap!**).
  - **Natural Acids:** Tamarind = Tartaric; Ant sting = Formic/Methanoic; Vinegar = Acetic; Lemon = Citric; Curd = Lactic; Spinach/Tomato = Oxalic.
  - **Water Hardness:** Temporary = Bicarbonates of $Ca^{2+}, Mg^{2+}$; Permanent = Chlorides/Sulphates of $Ca^{2+}, Mg^{2+}$.
  - **Pollutants:** **Photochemical smog** = **$NO_x$ + Unburnt Hydrocarbons**; **Ocean acidification** = **$CO_2$**; **Acid rain** = $SO_2 + NO_x$; **Permafrost thawing** = releases **Methane ($CH_4$) + $CO_2$**.
- **Biology:**
  - **Human Eye (Outer → Inner):** **Sclera → Choroid → Retina**.
  - **Pleural Cavity** (around lungs): Filled with **Liquid** (pleural fluid).
  - **DNA:** Found in Nucleus, Mitochondria, Chloroplasts (**NOT in Ribosomes**).
  - **Roots:** Banyan hanging roots = **Prop roots**; Orchid/epiphytic spongy tissue = **Velamen**. **Bryophytes** = Amphibians of plant kingdom. **Euglena** = both plant & animal traits.

---

## 5. General English (Fixed Q1–Q20 — Target 16+/20 in 12 Minutes!)

1. **Reading Comprehension (Q1–Q5):** Answer **strictly from what the passage says**, never outside knowledge.
2. **Preposition & Phrasal Verb Traps (2025 `1, 2, 3` Multi-Sentence Style!):**
   - `different FROM` (never *different than*) | `difference BETWEEN A and B` (never *difference of*) | `reach IN/ON time` (never *about time*).
   - `put off` = postpone | `put out` = extinguish / circulate | `put in at` = (ship) enter port | `call off` = cancel.
   - `take after` = resemble | `take on` = accept responsibility (NOT *take in*) | `take up` = address a matter (NOT *take out*).
   - `comply WITH` (never *comply to*) | `among` (3+ items) vs `between` (2 items, or distinct pairs) | `beside` (next to) vs `besides` (in addition to).
3. **Adjective Order (`OSASCOMP`):** Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose (e.g., *beautiful, soul-quenching and red*).
4. **High-Frequency UPSC Vocab:** *Platitude* (unoriginal remark), *Derelict* (neglected/broken), *Serendipitous* (lucky chance), *Complacency* (smug self-satisfaction), *Parochial* (narrow/local), *Ineffable* (beyond words), *Incendiary* (provoking passion), *Apostate* (abandons held beliefs), *Egregious* (shockingly bad), *Impugned* (challenged), *Convivial* (friendly/cordial).
