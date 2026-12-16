# Heads I, V & VI Cram Sheet: Maths, Statistics, Computers, Science & English

> **Combined Weightage:** **~50–53 questions (~130 marks!)** across English (20 Q) + Science & Computers (15–18 Q) + Maths, Statistics & Reasoning (15 Q). These are the high-accuracy, predictable "score stabilizers."

---

## 1. Head VI: Elementary Mathematics, Statistics & Mental Ability (15 Qs)

### A. APFC Statistics & Probability Formula Vault (Repeated in 2016, 2023 & 2025!)
1. **Mean, Median, Mode:**
   - **Empirical Relation (Moderately skewed):** $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$
   - **Combined Mean (`2016 Q75`):** $\bar{X}_{12} = \dfrac{n_1 \bar{X}_1 + n_2 \bar{X}_2}{n_1 + n_2}$
   - **Median:** Sort ascending! Odd $n$: $\left(\frac{n+1}{2}\right)^{\text{th}}$ term; Even $n$: avg of $\left(\frac{n}{2}\right)^{\text{th}}$ & $\left(\frac{n}{2}+1\right)^{\text{th}}$ terms (`2025 Q79`!).
   - **AM ≥ GM ≥ HM**, and for two numbers: $\text{GM}^2 = \text{AM} \times \text{HM}$.
2. **Measures of Dispersion (`2016 Q75, Q107`):**
   - **Absolute Measures:** Range ($L - S$), Quartile Deviation ($\frac{Q_3 - Q_1}{2}$), Mean Deviation, **Standard Deviation ($\sigma$)**, Variance ($\sigma^2$).
   - **Relative Measures (Unit-free!):** Coefficient of Range, Coefficient of QD, **Coefficient of Variation ($\text{CV} = \frac{\sigma}{\bar{X}} \times 100\%$)**. *TRAP (`2016 Q107`): CV is a RELATIVE measure, NOT absolute!*
   - **Combined Standard Deviation (`2016 Q75`):**
     $$\sigma_{12} = \sqrt{\frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}}, \quad d_1 = \bar{X}_1 - \bar{X}_{12},\; d_2 = \bar{X}_2 - \bar{X}_{12}$$
   - **Change of Origin & Scale Trap:**
     - Adding/subtracting constant $c$ to all observations shifts Mean/Median/Mode by $c$, **DOES NOT change Variance, SD, Range, QD!**
     - Multiplying/dividing all observations by $k$ scales SD by $|k|$ and Variance by $k^2$.
3. **Correlation & Regression:**
   - Correlation coefficient $r \in [-1, +1]$ (independent of origin and scale!).
   - Regression coefficients: $b_{yx} \cdot b_{xy} = r^2$ (both have same sign as $r$); AM of $b_{yx}, b_{xy} \ge |r|$.
4. **Probability & Combinatorics:**
   - Two dice (`2025 Q80`, `2023 EO/AO Q40`): Total outcomes = 36. Sums: 7 (6 ways), 10 (3 ways), etc.
   - Number of handshakes / round-robin matches among $n$ teams (`2016 Q90`): $\binom{n}{2} = \frac{n(n-1)}{2}$.
   - **Digits in $a^b$ (`2025 Q69`):** $\text{Digits} = \lfloor b \log_{10} a \rfloor + 1$. *(Memorize: $\log_{10} 2 = 0.3010,\; \log_{10} 3 = 0.4771,\; \log_{10} 5 = 0.6990,\; \log_{10} 7 = 0.8451$)*.

### B. High-Frequency Quant & Reasoning Patterns (All 6 Papers)
- **Modular Arithmetic & Unit Digits (`2017 Q110`, `2020 Q22`, `2023 EO/AO Q73`):** Use Fermat/Euler/cyclicity ($2^n$ unit digits cycle 2, 4, 8, 6; $3^n \to 3,9,7,1$; $7^n \to 7,9,3,1$). Divisibility by **88 = 8 & 11** (`2023 EO/AO Q71`), **72 = 8 & 9**.
- **3D Melting / Scaling (`2016 Q68`, `2017 Q115`, `2020 Q117`, `2023 APFC Q72, 103`, `2023 EO/AO Q102`):** Volume $\propto r^3$ (sphere/hemisphere), $\pi r^2 h$ (cylinder/disc). If radius becomes $k\times$, area becomes $k^2\times$ and volume becomes $k^3\times$.
- **Successive Discounts / Compound % (`2025 Q75`):** Net discount of $a\%$ and $b\%$ = $a + b - \frac{ab}{100}$ (always **less** than $a+b\%$).
- **Partnership (`2025 Q70`):** $\text{Profit} \propto \text{Capital} \times \text{Time} \implies T_1 : T_2 : T_3 = \frac{P_1}{C_1} : \frac{P_2}{C_2} : \frac{P_3}{C_3}$.
- **Work-Men-Days (`2025 Q71`):** $\frac{M_1 D_1 H_1}{W_1} = \frac{M_2 D_2 H_2}{W_2}$.
- **Trains & Races (`2025 Q73`, `2020 Q82`, `2016 Q103-104`):** If A starts earlier, calculate distance A already covered before B starts; relative speed = $v_1 + v_2$ (opposite) or $|v_1 - v_2|$ (same).
- **Calendar (`2025 Q72`):** Ordinary year = +1 odd day; **Leap year (crossing 29 Feb!) = +2 odd days**. Same date goes back 2 days if 29 Feb lies between them!
- **Clock:** Angle between hands at $H:M$ = $|30H - 5.5M|^\circ$. Hands coincide 11 times in 12 hrs (22/day), opposite 11 times in 12 hrs, right angle 22 times in 12 hrs (44/day).

---

## 2. Head V-A: Basic Knowledge of Computer Applications (5–10 Qs)

> **100% High-Yield:** Small syllabus, ultra-predictable PYQ topics!

1. **Number Systems & Conversions (`2020 Q26`, `2023 APFC Q50, 84`, `2023 EO/AO Q83`):**
   - **Binary ↔ Octal:** Group **3 bits** from binary point (`4=100, 7=111, 3=011 → 473_8 = 100111011_2`).
   - **Hex ↔ Decimal:** Group **4 bits** (`A=10, B=11, C=12, D=13, E=14, F=15`). `5A6D = 5×4096 + 10×256 + 6×16 + 13 = 23149`.
   - **Binary Fraction (`2023 EO/AO Q83`):** $(.1101)_2 = \frac{1}{2} + \frac{1}{4} + \frac{0}{8} + \frac{1}{16} = 0.8125$.
   - **Storage Units:** 1 Nibble = 4 bits; 1 Byte = 8 bits; 1 KB = 1024 B; MB → GB → TB → PB → EB → ZB.
2. **CPU Registers & Memory Hierarchy (`2020 Q28, 68`, `2023 APFC Q86`, `2025 Q62, 63`):**
   - **PC (Program Counter):** Holds address of **next instruction** to be fetched/executed.
   - **MAR (Memory Address Register):** Holds address of **memory location** currently being accessed/read/written.
   - **MBR / MDR:** Holds data transferred to/from memory. **IR (Instruction Register):** Holds instruction currently being decoded/executed. **Accumulator:** Holds intermediate ALU results.
   - **Speed order (fastest → slowest):** Registers → Cache (SRAM) → Main Memory RAM (DRAM) → SSD (flash, **no moving/spinning parts**, faster & lower power than HDD, can serve as virtual memory swap!) → HDD (magnetic) → Optical (CD/DVD).
   - **Volatile:** RAM, Cache, Registers. **Non-volatile:** ROM, PROM, EPROM, EEPROM, Flash/SSD, HDD.
3. **Operating System, Software & Commands:**
   - **OS Types:** Batch, Time-Sharing, **Real-Time OS (RTOS)** (responds within strict predetermined deadline — `2023 APFC Q49`), Embedded, Distributed.
   - **Language Translators:** Compiler (whole HLL → machine code), Interpreter (line-by-line), Assembler (Assembly → machine). **Linker** combines object files + libraries (`2020 Q66`, `2023 EO/AO Q85` — NOT a translator!). **Device Driver** interfaces OS with hardware (`2020 Q67`).
   - **Key DOS/Windows Commands:** `CHKDSK` (checks disk errors — `2023 APFC Q85`), `IPCONFIG` (IP details), `PING` (reachability), `TRACERT` (route hops), `DIR`, `CLS`, `ATTRIB`.
4. **Networking, OSI 7 Layers, Topology & Cyber Security (`2023 APFC Q82, 83`, `2023 EO/AO Q50, 81`, `2025 Q61`):**
   - **OSI Layers (Bottom → Top: *Please Do Not Throw Sausage Pizza Away*):**
     1. Physical (bits, cables, hubs, repeaters)
     2. Data Link (frames, **MAC** address, switch, bridge)
     3. Network (packets, **IP** address, routers, ICMP)
     4. Transport (segments, **TCP/UDP** ports, end-to-end reliability)
     5. **Session** (manages/synchronizes communication dialogs — `2023 EO/AO Q50`)
     6. Presentation (encryption, compression, JPEG/ASCII)
     7. Application (HTTP/HTTPS, SMTP, FTP, DNS, POP3/IMAP, **MIME** — email attachment format, NOT security protocol!).
   - **IPv4 Address:** 4 octets (`32 bits`), each **0 to 255** (`102.45.221.710` invalid — `2023 APFC Q82`!). **IPv6:** `128 bits` (hex). **MAC:** `48 bits`.
   - **Mesh Topology Links:** $\frac{n(n-1)}{2}$ (`n=6 → 15 links` — `2023 APFC Q83`!). **Half Duplex** = both ways, one at a time (`2016 Q86`).
   - **Protocols & Acronyms:** **SSL/TLS** (Secure Socket Layer / Transport Layer Security — banking HTTPS port 443), **SMPS** (Switch Mode Power Supply), **USB**, **WAP**, **SPOOL** (Simultaneous Peripheral Operation On-Line), **HTML:** `<!-- -->` comment, `mailto:` email link, `name`/`id` for internal anchor linking.
5. **AI, Cloud & Modern IT (`2025 Q59, 60`, `2023 EO/AO Q116`):**
   - **ChatGPT / Generative AI:** Based on **LLM (Large Language Model)** / Transformer architecture; **GPU** (Graphics Processing Unit) preferred for parallel matrix training over CPU!
   - **Programming Languages:** **C / FORTRAN / Pascal** = Procedural (top-down); **Java / C++ / Python** = Object-Oriented (bottom-up design support — `2023 APFC Q47`!). C structure member access = **Dot operator (`.`)** (`2023 APFC Q46`).

---

## 3. Head V-B: General Science & Environment (~10–13 Qs)

### A. Physics High-Hit Checkpoints
- **Optics:** Lens power $P = \frac{1}{f(\text{m})}$ dioptres; Combined power $P = P_1 + P_2$ (`+` Convex, `−` Concave — `2023 APFC Q51`). Concave mirror at $\infty \to$ **real, inverted, point image at F** (`2023 APFC Q54`). Concave mirror = headlights/shaving/dentist; Convex mirror = rear-view (always virtual, erect, diminished).
- **Mechanics & Collisions:** **Elastic collision** → both Momentum & KE conserved. **Inelastic collision** → **Momentum conserved, KE NOT conserved** (`2023 APFC Q52`). Uniform acceleration: $v = u + at,\; s = ut + \frac{1}{2}at^2,\; v^2 = u^2 + 2as$. Archimedes buoyancy: weight of displaced fluid = object weight (`2020 Q120`).
- **Electricity:** $R = \rho \frac{L}{A}$; $P = V I = I^2 R = \frac{V^2}{R}$ (constant rated device: $R = V_{\text{rated}}^2 / P_{\text{rated}}$; doubling supply voltage quadruples power — `2023 EO/AO Q86`!).
- **Waves, Defence & Space Tech (`2025 Q51–53`):** EM spectrum (Gamma < X-ray < UV < Visible < IR < Microwave < Radio). **GPS** uses **Trilateration** (`≥4` satellites); **AWACS** = Airborne Warning and Control System; **Drone jamming** = Microwave / RF bands; **Scramjet** = supersonic combustion ramjet.

### B. Chemistry & Environment High-Hit Checkpoints
- **Daily Chemistry (`2025 Q55–58, 65`, `2023 APFC Q87–88`):**
  - **Phenol** = Carbolic acid; **Fatty acids** = Carboxyl (`-COOH`) at one end + Methyl (`-CH3`) at other; **Amines** = Medicines & fibres; **Soaps** = Na/K salts of long-chain fatty acids (`Sodium stearate/palmate/oleate`; **NOT Sodium benzoate** [preservative]!); **Hardness of Water** = **$Ca^{2+}$ and $Mg^{2+}$** ions!
  - **Natural Acids:** Tamarind/Grapes = Tartaric; Vinegar = Acetic; Lemon/Orange = Citric; Curd = Lactic; Ant sting = Formic/Methanoic; Tomato/Spinach = Oxalic.
  - **Pollutants:** **Photochemical smog** = **$NO_x$ + Unburnt Hydrocarbons (VOCs)** + sunlight (forms $O_3$, PAN); **Acid Rain** = $SO_2 + NO_x$; **Ocean Acidification** = **$CO_2$** absorption; **Permafrost thawing** = **$CH_4$ + $CO_2$** release (`2025 Q64`).
  - **pH & Redox:** Neutral salts like NaCl don't alter pH of water. Loss of e⁻ / increase in oxidation state = Oxidation; gain of e⁻ = Reduction.

### C. Biology & Public Health High-Hit Checkpoints
- **Human Anatomy:** **Eyeball layers (outer → inner):** **Sclera → Choroid → Retina** (`2023 APFC Q89`). **Pleural cavity** (between lungs & chest wall) filled with **pleural fluid (liquid)** (`2025 Q54`). **DNA** in nucleus + mitochondria + chloroplast (**NOT ribosomes**).
- **Plant Biology:** **Bryophytes** = Amphibians of plant kingdom; **Banyan hanging roots** = Prop roots (`2023 APFC Q91`); **Epiphytic roots** = Velamen tissue (`2023 EO/AO Q52`); **Euglena** = plant + animal mixotroph.
- **Diseases & WHO 2025–26:** Viral (Dengue, Chikungunya, Polio, Measles, Rabies, HIV, Hepatitis); Bacterial (TB, Cholera, Typhoid, Leprosy, **Trachoma** [*Chlamydia trachomatis* — India WHO-validated eliminated!]); Protozoan (Malaria, **Kala-azar** [*Leishmania donovani* via sandfly — India achieved elimination target!]).

---

## 4. Head I: General English Playbook (Fixed Q1–Q20, Target 16+/20 in 12 Mins)

- **Pattern of 2025 & 2023 APFC:**
  1. **Reading Comprehension (5 Qs):** Strict *"based on passage alone"* — reject outside GK even if true! Watch **"exacerbating / agroecological / figure of speech (Personification vs Metaphor vs Irony)"** questions.
  2. **Para-Jumbles `PQRS` / `S1–S6` (5 Qs):** Match Subject → Verb → Object + Pronoun antecedents (`he/this/it`) + Connector transitions (`notwithstanding/given that`).
  3. **Synonyms / Antonyms / One-Word Substitution in Context (5 Qs):** Read sentence tone (`derelict`, `serendipitous`, `complacency`, `platitude`, `parochial`, `ineffable`, `incendiary`, `apostate`, `egregious`, `corporeity`).
  4. **Prepositions / Phrasal Verbs / Modals (5 Qs — 2025 New Format!):** Coded `1, 2 and 3`! Memorize high-trap prepositions:
     - *different **from*** (NOT *than*), *difference **between*** (NOT *of*), *reach **on/in** time* (NOT *about time*), *underneath vs below vs beneath*, *put **in** at port*, *put **out** advt*, *put **off** (postpone)*, *take **after** (resemble)*, *take **on** responsibility* (NOT *take in*), *take **up** a matter* (NOT *take out*).
     - **Adjective order (OSASCOMP):** Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose (`beautiful, soul-quenching and red` — `2025 Q6`!).
