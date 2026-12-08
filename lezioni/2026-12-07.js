L({ data: "2026-12-07", n: 42, titolo: "Classi di funzioni integrabili, media integrale, teorema fondamentale del calcolo integrale, primitive e integrali indefiniti", voci: [

{ t: "prop", s: "omessa", titolo: R`Integrale di funzioni pari e dispari (simmetrie)`, testo: R`
Se $f:[-a,a]\to\mathbb R$, con $a>0$, è limitata e integrabile, allora:
- $f$ **pari** $\Longrightarrow$ $\displaystyle\int_{-a}^af(x)\,dx = 2\int_0^af(x)\,dx$;
- $f$ **dispari** $\Longrightarrow$ $\displaystyle\int_{-a}^af(x)\,dx = 0$.

**Dim.** Omessa, segue dalle proprietà dell'integrale.` },

{ t: "teo", s: "omessa", titolo: R`Classi di funzioni integrabili`, testo: R`
Sia $f:[a,b]\to\mathbb R$ limitata, $a,b\in\mathbb R$, $a<b$. Allora:
1. $f$ è **MONOTONA** su $[a,b]$ $\Longrightarrow$ $f$ è integrabile su $[a,b]$;
2. se esistono $a = x_0<x_1<x_2<\dots<x_{n-1}<x_n = b$ tali che $f\in\mathcal C^0\big((x_{i-1},x_i)\big)$ $\forall i = 1,\dots,n$, $n\in\mathbb N$, allora $f$ è integrabile su $[a,b]$.

   Una tale $f$ si dice **FUNZIONE CONTINUA A TRATTI** su $[a,b]$: ovvero $f$ ha un numero **finito** di discontinuità su $[a,b]$, tutte di tipo salto.

In particolare:

3. $f\in\mathcal C^0([a,b])$ $\Longrightarrow$ $f$ è integrabile su $[a,b]$.

**Dim.** Omessa.` },

{ t: "es", titolo: R`Una funzione continua a tratti`, testo: R`
Sia $f:[a,b]\to\mathbb R$ come in figura negli appunti: continua su $[a,b]$ tranne che in un punto $x_1\in(a,b)$, dove ha una **discontinuità eliminabile**.

Allora $f\in\mathcal C^0\big((a,x_1)\big)$ e $f\in\mathcal C^0\big((x_1,b)\big)$, quindi è continua a tratti
$$\Big(f\in\mathcal C^0\big((a,x_1)\cup(x_1,b)\big),\ \text{ovvero } f\in\mathcal C^0\big((a,b)\setminus\lbrace x_1\rbrace\big)\Big)$$
e dunque è integrabile su $[a,b]$.` },

{ t: "es", titolo: R`La funzione di Dirichlet NON è integrabile`, testo: R`
**Domanda:** esistono funzioni che **NON** sono integrabili secondo Riemann? **Sì!**

Ricordo che $f_D:[0,1]\to\lbrace0,1\rbrace$ è definita come
$$f_D(x) = \begin{cases}1 & \text{se } x\in\mathbb Q\\ 0 & \text{se } x\notin\mathbb Q.\end{cases}$$
Fisso $P = \lbrace0 = x_0<x_1<x_2<\dots<x_n = 1\rbrace$ una partizione di $[0,1]$ con $n\in\mathbb N$. Allora, per densità di $\mathbb Q$ (e di $\mathbb R\setminus\mathbb Q$) in $\mathbb R$, ogni intervallino $[x_{i-1},x_i]$ contiene sia razionali che irrazionali, quindi $\inf_{[x_{i-1},x_i]}f_D = 0$ e $\sup_{[x_{i-1},x_i]}f_D = 1$:
- $\displaystyle L(f_D,P) = \sum_{i=1}^n\underbrace{\inf_{[x_{i-1},x_i]}f_D}_{=0}\cdot(x_i-x_{i-1}) = 0$;
- $\displaystyle U(f_D,P) = \sum_{i=1}^n\underbrace{\sup_{[x_{i-1},x_i]}f_D}_{=1}\cdot(x_i-x_{i-1}) = \sum_{i=1}^n(x_i-x_{i-1})\ \overset{\text{somma telescopica}}{=}\ x_n-x_0 = 1-0 = 1.$

Pertanto $L(f_D) = 0\neq1 = U(f_D)$ e quindi $f_D$ **non** è integrabile secondo Riemann su $[0,1]$.` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Teorema della media integrale`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, e $f:[a,b]\to\mathbb R$ limitata e integrabile. Poniamo
$$m = \inf_{[a,b]}f\in\mathbb R\qquad\text{e}\qquad M = \sup_{[a,b]}f\in\mathbb R.$$
Allora
$$m(b-a)\ \le\ \int_a^bf(x)\,dx\ \le\ M(b-a).$$
Inoltre, se $f\in\mathcal C^0([a,b])$, allora esiste $c\in[a,b]$ tale che
$$\boxed{\ f(c) = \frac{\int_a^bf(x)\,dx}{b-a}\ }\qquad\text{(MEDIA INTEGRALE)},$$
cioè $f(c)(b-a) = \int_a^bf(x)\,dx$: il rettangolo di base $[a,b]$ e altezza $f(c)$ ha la stessa area sottesa dal grafico.`, dim: R`
Per definizione di inf e sup
$$m\le f(x)\le M\qquad\forall x\in[a,b].$$
Ma allora per monotonia (dell'integrale):
- $\displaystyle\int_a^bf(x)\,dx\ \ge\ \int_a^bm\,dx = m(b-a)$ (integrale di funzione costante);
- $\displaystyle\int_a^bf(x)\,dx\ \le\ \int_a^bM\,dx = M(b-a)$.

Quindi
$$m(b-a)\le\int_a^bf(x)\,dx\le M(b-a).$$
In particolare
$$m\ \le\ \frac{\int_a^bf(x)\,dx}{b-a}\ \le\ M.\qquad(*)$$
Ora se $f\in\mathcal C^0([a,b])$, allora $f([a,b]) = [m,M]$ per i teoremi di Weierstrass e dei valori intermedi. Quindi $y = \frac{\int_a^bf(x)\,dx}{b-a}\in[m,M]$ per la $(*)$, e pertanto deve esistere $c\in[a,b]$ tale che $f(c) = y$ per il teorema dei valori intermedi. $\blacksquare$` },

{ t: "teo", s: "dim", diff: 3, titolo: R`Teorema fondamentale del calcolo integrale (TFCI)`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, e $f:[a,b]\to\mathbb R$ limitata e integrabile su $[a,b]$. Definiamo $F:[a,b]\to\mathbb R$ ponendo
$$F(x) = \int_a^xf(t)\,dt\qquad\forall x\in[a,b].$$
Se $f$ è continua in $x_0\in(a,b)$, allora $F$ è derivabile in $x_0$ e vale
$$\boxed{\ F'(x_0) = f(x_0).\ }$$`, dim: R`
Osservo che $F$ è ben definita $\forall x\in[a,b]$ perché $f$ è integrabile su $[a,b]$ e quindi integrabile su $[a,x]$ per ogni $x\in[a,b]$ (con $F(a) = 0$ e $F(b) = \int_a^bf(t)\,dt$). Devo calcolare
$$\lim_{x\to x_0}\frac{F(x)-F(x_0)}{x-x_0} = f(x_0)\in\mathbb R.\qquad(\heartsuit)$$
Quindi, per definizione di limite, devo dimostrare che $\forall\varepsilon>0$ $\exists\delta>0$ tale che
$$\frac{F(x)-F(x_0)}{x-x_0}\in\big(f(x_0)-\varepsilon,\ f(x_0)+\varepsilon\big)\qquad\forall x\in(x_0-\delta,x_0+\delta)\setminus\lbrace x_0\rbrace$$
(pur di prendere $\delta>0$ piccolo in modo che $(x_0-\delta,x_0+\delta)\subseteq(a,b)$, dato che $x_0\in(a,b)$).

Sia $x\in(a,b)$ tale che $x\neq x_0$. Allora calcolo
$$\frac{F(x)-F(x_0)}{x-x_0} = \frac{\int_a^xf(t)\,dt-\int_a^{x_0}f(t)\,dt}{x-x_0}\ \overset{\text{prop. dell'integrale}}{=}\ \frac{\int_a^{x_0}f(t)\,dt+\int_{x_0}^xf(t)\,dt-\int_a^{x_0}f(t)\,dt}{x-x_0} = \frac1{x-x_0}\int_{x_0}^xf(t)\,dt,$$
che è la **media integrale** di $f$ tra $x_0$ e $x$.

Ora, siccome $f$ è continua in $x_0$, vale
$$\lim_{t\to x_0}f(t) = f(x_0).\qquad(*)$$
Fisso $\varepsilon>0$. Allora per $(*)$ esiste $\delta>0$ tale che
$$f(t)\in\big(f(x_0)-\varepsilon,\ f(x_0)+\varepsilon\big)\qquad\forall t\in(x_0-\delta,x_0+\delta)$$
per la caratterizzazione $\varepsilon$-$\delta$ di continuità (e posso assumere che $(x_0-\delta,x_0+\delta)\subseteq(a,b)$ con $\delta>0$ piccolo). Ma allora
$$f(x_0)-\varepsilon\le f(t)\le f(x_0)+\varepsilon\qquad\forall t\in(x_0-\delta,x_0+\delta)$$
e quindi per ogni $x\in(x_0-\delta,x_0+\delta)$ abbiamo (per monotonia dell'integrale):
- $\displaystyle\int_{x_0}^xf(t)\,dt\ \ge\ \int_{x_0}^x\big(f(x_0)-\varepsilon\big)\,dt = \big(f(x_0)-\varepsilon\big)(x-x_0)$;
- $\displaystyle\int_{x_0}^xf(t)\,dt\ \le\ \int_{x_0}^x\big(f(x_0)+\varepsilon\big)\,dt = \big(f(x_0)+\varepsilon\big)(x-x_0)$.

Quindi abbiamo che, per $x\in(x_0-\delta,x_0+\delta)\setminus\lbrace x_0\rbrace$:
- $x>x_0$ $\Longrightarrow$ $\displaystyle f(x_0)-\varepsilon\le\frac{F(x)-F(x_0)}{x-x_0}\le f(x_0)+\varepsilon$;
- $x<x_0$ $\Longrightarrow$ di nuovo $\displaystyle f(x_0)-\varepsilon\le\frac{F(x)-F(x_0)}{x-x_0}\le f(x_0)+\varepsilon$.

(Per $x<x_0$ le due disuguaglianze sopra vanno lette su $[x,x_0]$, cioè $\big(f(x_0)-\varepsilon\big)(x_0-x)\le\int_x^{x_0}f(t)\,dt\le\big(f(x_0)+\varepsilon\big)(x_0-x)$, e dividendo per $x_0-x>0$ si ottiene la stessa conclusione. Negli appunti questo caso è scritto con i versi $\ge$: **precisazione aggiunta**, non presente negli appunti.)

Ma allora
$$\left|\frac{F(x)-F(x_0)}{x-x_0}-f(x_0)\right|<\varepsilon\qquad\forall x\in(x_0-\delta,x_0+\delta)\setminus\lbrace x_0\rbrace$$
e questo dimostra la $(\heartsuit)$. $\blacksquare$` },

{ t: "cor", s: "dim", diff: 1, titolo: R`Corollario del TFCI`, testo: R`
Se $f\in\mathcal C^0([a,b])$ allora $F:[a,b]\to\mathbb R$, definita come sopra da $F(x) = \int_a^xf(t)\,dt$ $\forall x\in[a,b]$, è tale che:
1. $F\in\mathcal C^1\big((a,b)\big)$;
2. $\displaystyle\int_a^cf(t)\,dt = F(c)-F(a)$ $\forall c\in[a,b]$.

La funzione $F$ è **una** primitiva di $f$!`, dim: R`
Infatti per il TFCI si ha che $F'(x) = f(x)$ per ogni $x\in(a,b)$ e quindi $F$ è derivabile su $(a,b)$ con derivata continua su $(a,b)$, cioè $F\in\mathcal C^1\big((a,b)\big)$. Inoltre, se $c\in[a,b]$, allora
$$F(c)-F(a) = \int_a^cf(t)\,dt-\underbrace{\int_a^af(t)\,dt}_{=0} = \int_a^cf(t)\,dt.\ \blacksquare$$` },

{ t: "def", titolo: R`Primitiva`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo e $f:I\to\mathbb R$. Una **PRIMITIVA** di $f$ su $I$ è una funzione $F:I\to\mathbb R$ tale che
$$F'(x) = f(x)\qquad\forall x\in I.$$` },

{ t: "es", titolo: R`Le primitive $F+k$`, testo: R`
Se $f\in\mathcal C^0([a,b])$ allora per il TFCI la funzione
$$F(x) = \int_a^xf(t)\,dt,\qquad x\in[a,b],$$
è **UNA** primitiva di $f$ su $(a,b)$. Osservo che anche $G:[a,b]\to\mathbb R$ data da
$$G(x) = F(x)+k\qquad\forall x\in[a,b]$$
con $k\in\mathbb R$ è **una** primitiva di $f$ su $(a,b)$, dato che $G'(x) = F'(x)+0 = f(x)$ $\forall x\in(a,b)$.` },

{ t: "teo", s: "dim", diff: 1, titolo: R`Due primitive differiscono per una costante`, testo: R`
Se $F$ e $G$ sono due primitive di $f$ su un **intervallo** $I$, allora esiste $k\in\mathbb R$ tale che
$$G(x) = F(x)+k\qquad\forall x\in I.$$`, dim: R`
Sia $H = G-F$ su $I$. Allora:
- $H$ è derivabile su $I$ (e quindi continua su $I$);
- $H'(x) = G'(x)-F'(x) = f(x)-f(x) = 0$ $\forall x\in I$ (perché $F$ e $G$ sono primitive).

Ma allora $H$ è costante su $I$, cioè esiste $k\in\mathbb R$ tale che $H(x) = G(x)-F(x) = k$ $\forall x\in I$. $\blacksquare$` },

{ t: "def", titolo: R`Integrale indefinito`, testo: R`
Chiamiamo **INTEGRALE INDEFINITO** di $f$ l'insieme di **tutte** e sole le primitive di $f$ e lo indichiamo ponendo
$$\boxed{\ \int f(x)\,dx = \lbrace F:\ F' = f\rbrace.\ }$$` },

{ t: "es", titolo: R`Primi integrali indefiniti`, testo: R`
- $\displaystyle\int k\,dx = \lbrace kx+c:\ c\in\mathbb R\rbrace$ $\forall k\in\mathbb R$;
- $\displaystyle\int x\,dx = \left\lbrace\frac{x^2}2+c:\ c\in\mathbb R\right\rbrace$;
- $\displaystyle\int\cos(x)\,dx = \lbrace\sin(x)+c:\ c\in\mathbb R\rbrace$;
- $\displaystyle\int\sin(x)\,dx = \lbrace-\cos(x)+c:\ c\in\mathbb R\rbrace$;
- $\displaystyle\int e^x\,dx = \lbrace e^x+c:\ c\in\mathbb R\rbrace$.` },

{ t: "oss", titolo: R`Modo per calcolare gli integrali`, testo: R`
Data $f$ integranda, cerco **una** primitiva $F$ di $f$ (cioè $F' = f$) e applico il TFCI:
$$\boxed{\ \int_a^bf(x)\,dx = F(b)-F(a).\ }$$
Il risultato è lo stesso **per ogni** primitiva: se $G$ è un'altra primitiva di $f$, allora $\exists k\in\mathbb R$ tale che $G = F+k$ e quindi
$$G(b)-G(a) = F(b)+k-F(a)-k = \int_a^bf(x)\,dx.$$` },

{ t: "oss", titolo: R`Grosso problema: trovare una primitiva`, testo: R`
**GROSSO PROBLEMA:** è **molto** difficile trovare una primitiva di una $f$ assegnata! $\Rightarrow$ servono delle strategie per calcolare primitive!

Esempi:
- $\displaystyle\int x^\alpha\,dx = \frac{x^{\alpha+1}}{\alpha+1}+c$ per $\alpha+1\neq0$;
- $\displaystyle\int\frac1x\,dx = \log(x)+c$;
- $\displaystyle\int\tan(x)\,dx = \ ?$
- $\displaystyle\int\frac1{1+x^2}\,dx = \arctan(x)+c$;
- $\displaystyle\int\frac1{\sqrt{1-x^2}}\,dx = \arcsin(x)+c$.` },

{ t: "att", titolo: R`Esempio pericoloso: $\int\frac1x\,dx$ e l'intervallo`, testo: R`
$$\frac d{dx}\log(|x|) = \frac1{|x|}\cdot\mathrm{sgn}(x) = \frac1x\qquad\forall x\neq0$$
$$\Longrightarrow\quad\int\frac1x\,dx = \log(|x|)+c$$
ma attenzione all'**intervallo** che si sta considerando per applicare il TFCI:
$$[a,b]\subseteq(0,+\infty)\qquad\text{oppure}\qquad[a,b]\subseteq(-\infty,0).$$
In particolare, **NON** è vero che
$$\int_{-1}^1\frac1x\,dx = \log(|1|)-\log(|-1|) = \log(1)-\log(1) = 0:$$
questo **NON è il TFCI**, perché $\frac1x$ **NON è limitata** su $[-1,1]$.` },

]});
