L({ data: "2026-12-03", n: 40, titolo: "Calcolo integrale: partizioni, somme inferiori e superiori, integrale di Riemann", voci: [

{ t: "oss", titolo: R`Idea del calcolo integrale`, testo: R`
**Idea:** vogliamo avere un modo **rigoroso** per definire e (se possibile) calcolare l'area sottesa dal grafico di una funzione. Le parti del grafico sopra l'asse $x$ danno **area positiva**, quelle sotto danno **area negativa**.

L'idea è di usare un processo di approssimazione tramite somme finite di aree di rettangoli, costruiti su una **partizione** $a = x_0<x_1<\dots<x_n = b$ di $[a,b]$: l'**area per eccesso** (rettangoli rossi, che contengono il grafico) e l'**area per difetto** (rettangoli blu, contenuti sotto il grafico).

Osservo che
$$\text{AREA BLU (difetto)}\ \le\ \text{AREA ROSSA (eccesso)}.$$
Inoltre mi aspetto che, se infittisco la partizione, allora le due approssimazioni si avvicinano all'area cercata.` },

{ t: "def", titolo: R`Partizione`, testo: R`
Dati $a,b\in\mathbb R$, $a<b$, una **PARTIZIONE** di $[a,b]$ è un insieme
$$P = \lbrace x_0,x_1,x_2,x_3,\dots,x_n\rbrace$$
di punti di $[a,b]$, per un qualche $n\in\mathbb N$, tali che
$$a = x_0<x_1<x_2<x_3<\dots<x_{n-1}<x_n = b.$$` },

{ t: "def", titolo: R`Ampiezza di una partizione`, testo: R`
Data una partizione $P = \lbrace x_0,x_1,\dots,x_n\rbrace$ di $[a,b]$, si dice **AMPIEZZA** della partizione $P$ la quantità
$$\mathrm{amp}(P) = \max\lbrace x_i-x_{i-1}:\ i = 1,2,\dots,n\rbrace,$$
cioè la lunghezza del più lungo dei sottointervalli $[x_{i-1},x_i]$.

(Negli appunti partizione e ampiezza sono nella stessa definizione.)` },

{ t: "def", titolo: R`Somma inferiore e somma superiore`, testo: R`
Data $f:[a,b]\to\mathbb R$, $a,b\in\mathbb R$, $a<b$, **LIMITATA su $[a,b]$**, e data una partizione $P = \lbrace x_0,x_1,\dots,x_n\rbrace$ di $[a,b]$, definiamo:
- **SOMMA INFERIORE** (lower), "per difetto":
$$\boxed{\ L(f,P) = \sum_{i=1}^n\ \underbrace{\inf_{[x_{i-1},x_i]}f}_{\text{altezze}}\ \cdot\ \underbrace{(x_i-x_{i-1})}_{\text{base}}\ }$$
- **SOMMA SUPERIORE** (upper), "per eccesso":
$$\boxed{\ U(f,P) = \sum_{i=1}^n\ \underbrace{\sup_{[x_{i-1},x_i]}f}_{\text{altezze}}\ \cdot\ \underbrace{(x_i-x_{i-1})}_{\text{base}}\ }$$` },

{ t: "oss", titolo: R`$L(f,P)\le U(f,P)$`, testo: R`
Siccome $\displaystyle\inf_{[x_{i-1},x_i]}f\le\sup_{[x_{i-1},x_i]}f$, abbiamo
$$L(f,P)\le U(f,P)\qquad\forall P\text{ partizione}.$$` },

{ t: "prop", s: "dim", diff: 1, titolo: R`Somma inferiore ≤ somma superiore, anche per partizioni diverse`, testo: R`
Sia $f:[a,b]\to\mathbb R$ limitata. Se $P_1$ e $P_2$ sono due partizioni di $[a,b]$, allora
$$L(f,P_1)\le U(f,P_2).$$`, dim: R`
Scelgo una terza partizione $P$ che contiene sia $P_1$ che $P_2$, cioè $P_1\subseteq P$ e $P_2\subseteq P$. Allora
$$L(f,P_1)\ \le\ L(f,P)\ \le\ U(f,P)\ \le\ U(f,P_2),$$
dove nel primo e nell'ultimo passaggio: ho più punti in $P$ $\Rightarrow$ migliora l'approssimazione. Infatti la somma inferiore **cresce** verso l'area e la somma superiore **decresce** verso l'area all'aumentare di punti nella partizione. $\blacksquare$` },

{ t: "def", titolo: R`Integrale inferiore e integrale superiore`, testo: R`
Sia $f:[a,b]\to\mathbb R$ limitata. Definiamo:
- **INTEGRALE INFERIORE** (lower):
$$L(f) = \sup\lbrace L(f,P):\ P\text{ partizione di } [a,b]\rbrace;$$
- **INTEGRALE SUPERIORE** (upper):
$$U(f) = \inf\lbrace U(f,P):\ P\text{ partizione di } [a,b]\rbrace.$$

**Oss.** Siccome $L(f,P)\le U(f,P)$ $\forall P$ partizione, abbiamo che
$$\boxed{\ L(f)\le U(f).\ }$$` },

{ t: "def", titolo: R`Funzione integrabile secondo Riemann`, testo: R`
Una funzione $f:[a,b]\to\mathbb R$ **limitata** si dice **INTEGRABILE** (secondo Riemann) se
$$L(f) = U(f).$$
In tal caso, tale valore comune si dice **INTEGRALE** (secondo Riemann) di $f$ da $a$ a $b$ (o su $[a,b]$) e si indica con il simbolo
$$\boxed{\ \int_a^bf(x)\,dx = L(f) = U(f)\in\mathbb R.\ }$$` },

{ t: "oss", titolo: R`Nota storica sul simbolo $\int f(x)\,dx$`, testo: R`
- $\displaystyle\int_a^b$: il simbolo $\int$ è una "**S** di **SOMMA**".
- $f(x)\,dx$: $f(x)$ è l'altezza e $dx$ la base "infinitesima" del "**rettangolo infinitesimo**"; $dx$ è l'**incremento infinitesimo**.
- $\displaystyle\int_a^bf(x)\,dx = \int_a^bf(y)\,dy = \int_a^bf(u)\,du = \dots$: la variabile è **MUTA** (è lo stesso $dx$ che compare in $\frac{df}{dx}$).` },

{ t: "es", titolo: R`Integrabilità delle funzioni costanti`, testo: R`
Sia $k\in\mathbb R$, $f(x) = k$ $\forall x\in[a,b]$. Vogliamo dimostrare che vale
$$\boxed{\ \int_a^bk\,dx = k\cdot(b-a).\ }$$
Sia $P = \lbrace x_0,x_1,\dots,x_n\rbrace$ una partizione di $[a,b]$. Allora:
- $\displaystyle L(f,P) = \sum_{i=1}^n\inf_{[x_{i-1},x_i]}k\cdot(x_i-x_{i-1}) = \sum_{i=1}^nk\cdot(x_i-x_{i-1}) = k\cdot\underbrace{\sum_{i=1}^n(x_i-x_{i-1})}_{\text{somma telescopica}} = k(x_n-x_0) = k(b-a)$;
- $U(f,P) = k(b-a)$, dato che $\sup_{[x_{i-1},x_i]}k = k$.

Ma allora:
- $L(f) = \sup\lbrace k(b-a):\ P\text{ partizione}\rbrace = k(b-a)$;
- $U(f) = \inf\lbrace k(b-a):\ P\text{ partizione}\rbrace = k(b-a)$.

Quindi $f(x) = k$ è integrabile con $\displaystyle\int_a^bk\,dx = k(b-a)$.` },

{ t: "oss", titolo: R`Notazione: integrale di $0$ ed estremi scambiati`, testo: R`
- $\displaystyle\int_a^b0\,dx = 0$ (da prima con $k = 0$);
- $\displaystyle\int_b^af(x)\,dx = -\int_a^bf(x)\,dx$ (cambio segno alle basi).` },

{ t: "teo", s: "omessa", titolo: R`Caratterizzazione dell'integrabilità`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, $f:[a,b]\to\mathbb R$ **limitata**. Le seguenti affermazioni sono equivalenti:
1. $f$ è integrabile su $[a,b]$;
2. $\exists!\,c\in\mathbb R$ tale che
$$L(f,P)\le c\le U(f,P)\qquad\forall P\text{ partizione di } [a,b];$$
3. $\forall\varepsilon>0$ $\exists P_\varepsilon$ partizione di $[a,b]$ tale che
$$(0\le)\ U(f,P_\varepsilon)-L(f,P_\varepsilon)<\varepsilon;$$
4. $\exists(P_n)_{n\in\mathbb N}$ successione di partizioni di $[a,b]$ tale che
$$\lim_{n\to+\infty}\big(U(f,P_n)-L(f,P_n)\big) = 0;$$
5. $\exists!\,c\in\mathbb R$ tale che $\forall\varepsilon>0$ $\exists\delta>0$ tale che
$$\mathrm{amp}(P)<\delta\ \Longrightarrow\ \begin{cases}L(f,P)>c-\varepsilon\\ U(f,P)<c+\varepsilon.\end{cases}$$

In tutti i casi $c = \displaystyle\int_a^bf(x)\,dx$, incluso anche (4) con
$$c = \lim_{n\to+\infty}L(f,P_n) = \lim_{n\to+\infty}U(f,P_n).$$

**Dim.** Omessa.` },

{ t: "es", titolo: R`Integrabilità delle funzioni lineari: $\int_0^1kx\,dx = \frac k2$`, testo: R`
Calcoliamo $\displaystyle\int kx\,dx$ con $k\in\mathbb R$ (il prof lo fa su $[0,1]$). Se $k = 0$, allora $\int_0^10x\,dx = 0$. Se $k<0$, allora basta cambiare segno: ci basta fare il caso $k>0$.

Usiamo il teorema sopra nel caso (4). Per ogni $n\in\mathbb N$ definiamo $P_n$ come
$$P_n = \left\lbrace\underset{x_0}{0 = \tfrac0n},\ \frac1n,\ \frac2n,\ \frac3n,\ \frac4n,\ \dots,\ \frac{n-1}n,\ \underset{x_n}{\tfrac nn = 1}\right\rbrace.$$
Calcoliamo (con $k>0$ la funzione $kx$ è crescente, quindi l'inf sta a sinistra e il sup a destra di ogni intervallino):
- $\displaystyle L(f,P_n) = \sum_{i=1}^n\inf_{\frac{i-1}n\le x\le\frac in}kx\cdot\left(\frac in-\frac{i-1}n\right) = \sum_{i=1}^nk\cdot\frac{i-1}n\cdot\frac1n = \frac k{n^2}\sum_{i=1}^n(i-1)$
$$\overset{\text{CDV } j = i-1}= \frac k{n^2}\sum_{j=0}^{n-1}j = \frac k{n^2}\sum_{j=1}^{n-1}j\ \overset{\text{Gauss}}= \ \frac k{n^2}\cdot\frac{(n-1)\big((n-1)+1\big)}2 = \frac k2\cdot\frac{n-1}n;$$
- $\displaystyle U(f,P_n) = \sum_{i=1}^n\sup_{\frac{i-1}n\le x\le\frac in}kx\cdot\left(\frac in-\frac{i-1}n\right) = \sum_{i=1}^nk\cdot\frac in\cdot\frac1n = \frac k{n^2}\sum_{i=1}^ni\ \overset{\text{Gauss}}= \ \frac k{n^2}\cdot\frac{n(n+1)}2 = \frac k2\cdot\frac{n+1}n.$

Dunque:
- $L(f,P_n) = \dfrac k2\cdot\dfrac{n-1}n\xrightarrow[n\to+\infty]{}\dfrac k2$;
- $U(f,P_n) = \dfrac k2\cdot\dfrac{n+1}n\xrightarrow[n\to+\infty]{}\dfrac k2$.

Ma allora $kx$ è integrabile su $[0,1]$ e vale
$$\boxed{\ \int_0^1kx\,dx = \frac k2\qquad\forall k\in\mathbb R.\ }$$` },

{ t: "teo", s: "omessa", titolo: R`Proprietà dell'integrale`, testo: R`
Date $f,g:[a,b]\to\mathbb R$ **limitate** e integrabili su $[a,b]$, si ha che:
1. $\alpha f+\beta g:[a,b]\to\mathbb R$ è integrabile su $[a,b]$ $\forall\alpha,\beta\in\mathbb R$ e vale la **LINEARITÀ dell'integrale**:
$$\int_a^b(\alpha f+\beta g)(x)\,dx = \alpha\int_a^bf(x)\,dx+\beta\int_a^bg(x)\,dx;$$
2. $f\cdot g:[a,b]\to\mathbb R$ è integrabile su $[a,b]$ (ma **NON** c'è una formula per il suo integrale!);
3. se $c\in[a,b]$, allora $f$ è integrabile su $[a,c]$ e $[c,b]$ e vale
$$\int_a^bf(x)\,dx = \int_a^cf(x)\,dx+\int_c^bf(x)\,dx;$$
4. se $f(x)\le g(x)$ $\forall x\in[a,b]$, allora (**MONOTONIA DELL'INTEGRALE**)
$$\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx;$$
5. $|f|:[a,b]\to\mathbb R$ è integrabile su $[a,b]$ e vale la **DISUGUAGLIANZA TRIANGOLARE**
$$\int_a^b|f(x)|\,dx\ \ge\ \left|\int_a^bf(x)\,dx\right|.$$

**Dim.** Omessa.` },

]});
