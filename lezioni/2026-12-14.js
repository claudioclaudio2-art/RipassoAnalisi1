L({ data: "2026-12-14", n: 44, titolo: "Tecniche di integrazione (per parti, per sostituzione, funzioni razionali), integrali generalizzati, assoluta integrabilità", voci: [

{ t: "oss", titolo: R`Integrazione per parti`, testo: R`
**QUALCHE TECNICA PER L'INTEGRAZIONE**

Ricordo che
$$(f\cdot g)' = f'\cdot g+f\cdot g'$$
e quindi
$$\int f'\cdot g\,dx = \int(f\cdot g)'-f\cdot g'\,dx = f\cdot g-\int f\cdot g'\,dx,$$
da cui
$$\boxed{\ \int f'\cdot g\,dx = f\cdot g-\int f\cdot g'\,dx\ }$$
Di conseguenza:
$$\boxed{\ \int_a^bf'\cdot g\,dx = (f\cdot g)\Big|_a^b-\int_a^bf\cdot g'\,dx\ }$$
dove $(f\cdot g)\Big|_a^b = (f\cdot g)(b)-(f\cdot g)(a)$, oppure si scrive $[f\cdot g]_a^b$.` },

{ t: "es", titolo: R`$\int\log(x)\,dx$ per parti`, testo: R`
Con $f'(x) = 1$, $g(x) = \log(x)$ (quindi $f(x) = x$):
$$\int\log(x)\,dx = \int1\cdot\log(x)\,dx = x\log(x)-\int x\cdot\frac1x\,dx = x\log(x)-x+c,\qquad c\in\mathbb R.$$` },

{ t: "oss", titolo: R`Integrazione per sostituzione`, testo: R`
Sia $f$ data, sia $\varphi$ data e sappiamo che $F' = f$. Allora per la catena:
$$\frac d{dx}F\big(\varphi(x)\big) = F'\big(\varphi(x)\big)\cdot\varphi'(x) = f\big(\varphi(x)\big)\cdot\varphi'(x)$$
e quindi
$$\boxed{\ \int f\big(\varphi(x)\big)\cdot\varphi'(x)\,dx = F\big(\varphi(x)\big)+c\ }$$
**Regola per l'integrale definito:**
$$\boxed{\ \int_{\varphi^{-1}(a)}^{\varphi^{-1}(b)}f\big(\underbrace{\varphi(x)}_{t}\big)\cdot\underbrace{\varphi'(x)\,dx}_{dt} = \int_a^bf(t)\,dt\ }$$
con $\varphi(x) = t$, $x = \varphi^{-1}(t)$, e
$$\frac{dt}{dx} = \frac{d\varphi(x)}{dx} = \varphi'(x)\quad\Longleftrightarrow\quad dt = \varphi'(x)\,dx.$$` },

{ t: "es", titolo: R`Esempi di sostituzione: $\int\frac{\log(x)}x\,dx$ e $\int\frac{\varphi'(x)}{\varphi(x)}\,dx$`, testo: R`
- Con $\varphi(x) = \log(x)$, $\varphi'(x) = \frac1x$ e $f = \mathrm{id}$ ($f(t) = t$, $F(t) = \frac{t^2}2$):
$$\int\frac{\log(x)}x\,dx = \int\log(x)\cdot\frac1x\,dx = \int\varphi(x)\cdot\varphi'(x)\,dx = \int\left(\frac{\varphi(x)^2}2\right)'dx = \frac{\varphi(x)^2}2+c = \frac{\big(\log(x)\big)^2}2+c.$$
- Con $t = \varphi(x)$, $dt = \varphi'(x)\,dx$:
$$\int\frac{\varphi'(x)}{\varphi(x)}\,dx = \int\big(\varphi(x)\big)^{-1}\cdot\varphi'(x)\,dx = \int t^{-1}\,dt = \int\frac1t\,dt = \log|t|+c\ \overset{t = \varphi(x)}{=}\ \log|\varphi(x)|+c.$$` },

{ t: "oss", titolo: R`Integrazione di funzioni razionali: steps 0 e 1`, testo: R`
**Obiettivo:**
$$\int\frac{P(x)}{Q(x)}\,dx\qquad\text{con } P,Q\text{ polinomi}.$$
**Step 0:** $\mathrm{grado}(P)<\mathrm{grado}(Q)$.

Infatti, se $\mathrm{grado}(P)\ge\mathrm{grado}(Q)$, allora faccio la divisione tra polinomi:
$$P(x) = Q(x)\cdot N(x)+R(x)\qquad(*)$$
dove $\mathrm{grado}(R)<\mathrm{grado}(Q)$. Quindi:
$$\int\frac{P(x)}{Q(x)}\,dx\ \overset{(*)}=\ \underbrace{\int N(x)\,dx}_{\text{è nota}}+\underbrace{\int\frac{R(x)}{Q(x)}\,dx}_{\mathrm{grado}(R)<\mathrm{grado}(Q)}.$$
**Step 1:** $\mathrm{grado}(Q) = 1$ $\Rightarrow$ $\mathrm{grado}(P) = 0$:
$$\boxed{\ \int\frac k{ax+b}\,dx = \frac ka\log|ax+b|+c\ }$$` },

{ t: "oss", titolo: R`Integrazione di funzioni razionali: step 2, $\mathrm{grado}(Q) = 2$`, testo: R`
**Step 2:** $\mathrm{grado}(Q) = 2$ $\Rightarrow$ $\mathrm{grado}(P) = 0,1$. Devo controllare se $Q(x) = 0$ ha soluzioni.

**(1) Due soluzioni $x_1,x_2\in\mathbb R$, $x_1\neq x_2$.** Allora cerco $A,B\in\mathbb R$ tali che
$$\frac{mx+q}{(x-x_1)(x-x_2)} = \frac A{x-x_1}+\frac B{x-x_2}.$$
Ma
$$\frac A{x-x_1}+\frac B{x-x_2} = \frac{A(x-x_2)+B(x-x_1)}{(x-x_1)(x-x_2)} = \frac{(A+B)x-Ax_2-Bx_1}{(x-x_1)(x-x_2)}$$
e quindi
$$\begin{cases}A+B = m\\ -Ax_2-Bx_1 = q.\end{cases}$$
Risolvo il sistema e trovo $A$ e $B$. Quindi, per lo step 1,
$$\boxed{\ \int\frac{mx+q}{(x-x_1)(x-x_2)}\,dx = A\log|x-x_1|+B\log|x-x_2|+c\ }$$

**(2) Una soluzione con molteplicità 2, $x_0\in\mathbb R$.** Allora cerco $A,B\in\mathbb R$ tali che
$$\frac{mx+q}{(x-x_0)^2} = \frac A{x-x_0}+\frac B{(x-x_0)^2}.$$
Ma
$$\frac A{x-x_0}+\frac B{(x-x_0)^2} = \frac{A(x-x_0)+B}{(x-x_0)^2} = \frac{Ax+B-Ax_0}{(x-x_0)^2}$$
e quindi
$$\begin{cases}A = m\\ B-Ax_0 = q.\end{cases}$$
Trovati $A$ e $B$, ho che
$$\boxed{\ \int\frac{mx+q}{(x-x_0)^2}\,dx = A\log|x-x_0|-\frac B{x-x_0}+c\ }$$
Infatti
$$\frac d{dx}\left(\frac B{x-x_0}\right) = \frac d{dx}B(x-x_0)^{-1} = -B(x-x_0)^{-2}\cdot1 = -\frac B{(x-x_0)^2}.$$
In realtà questo funziona in generale:
$$\frac{P(x)}{(x-x_0)^n} = \frac{A_1}{x-x_0}+\frac{A_2}{(x-x_0)^2}+\frac{A_3}{(x-x_0)^3}+\dots+\frac{A_n}{(x-x_0)^n}.$$

**(3) Nessuna soluzione.** Allora cerco $A,B\in\mathbb R$ tali che
$$\boxed{\ Q(x) = (x+A)^2+B\ }$$
(e necessariamente $B>0$). In tal caso
$$\frac{mx+q}{(x+A)^2+B} = m\underbrace{\frac x{(x+A)^2+B}}_{\text{(II)}}+\underbrace{\frac q{(x+A)^2+B}}_{\text{(I)}}.$$
Per (I) ho che
$$\boxed{\ \int\frac q{(x+A)^2+B}\,dx = \frac q{\sqrt B}\arctan\left(\frac{x+A}{\sqrt B}\right)+c\ }$$
Per (II) osservo che, con $\varphi(x) = (x+A)^2+B$,
$$\int\frac{2(x+A)}{(x+A)^2+B}\,dx = \int\frac{\varphi'(x)}{\varphi(x)}\,dx = \log|\varphi(x)|+c = \log|(x+A)^2+B|+c.$$
Quindi, scrivendo $x = \frac12\cdot2(x+A)-A$,
$$\int\frac x{(x+A)^2+B}\,dx = \frac12\log|(x+A)^2+B|-\underbrace{\int\frac A{(x+A)^2+B}\,dx}_{\text{già noto (come in (I))}}.$$
(**Precisazione aggiunta**, non presente negli appunti: negli appunti l'ultimo integrale è scritto con $2A$ al numeratore; il conto corretto dà $A$, oppure $\frac12\int\frac{2A}{(x+A)^2+B}\,dx$.)` },

{ t: "def", titolo: R`Integrale generalizzato (improprio)`, testo: R`
**INTEGRALI GENERALIZZATI.** Sappiamo fare integrali di funzioni **LIMITATE** su intervalli **LIMITATI** (se possibile). Vogliamo rimuovere queste due limitazioni.

1. Siano $a\in\mathbb R\cup\lbrace-\infty\rbrace$, $b\in\mathbb R$, $f:(a,b]\to\mathbb R$ integrabile su $[c,b]$ per ogni $c\in(a,b]$. Diciamo che $f$ è **integrabile in senso generalizzato** (o **improprio**) su $(a,b]$ se
$$\exists\lim_{c\to a^+}\int_c^bf(x)\,dx\in\mathbb R\cup\lbrace\pm\infty\rbrace$$
e in tal caso scriviamo
$$\int_a^bf(x)\,dx = \lim_{c\to a^+}\int_c^bf(x)\,dx.\qquad(*)$$
2. Analogamente, definiamo
$$\int_a^bf(x)\,dx = \lim_{c\to b^-}\int_a^cf(x)\,dx\qquad(**)$$
se $a\in\mathbb R$ e $b\in\mathbb R\cup\lbrace+\infty\rbrace$ e $f:[a,b)\to\mathbb R$.

Se i limiti $(*)$ e $(**)$ sono finiti allora l'integrale generalizzato **converge**. In caso contrario, l'integrale **diverge** a $+\infty$ o $-\infty$.` },

{ t: "es", titolo: R`$\int_0^1\frac1{x^\alpha}\,dx$ converge $\Leftrightarrow\alpha<1$`, testo: R`
Per $\alpha\in\mathbb R$, calcolare $\displaystyle\int_0^1\frac1{x^\alpha}\,dx$.

Osservo che $1/x^\alpha\in\mathcal C^0([0,1])$ per $\alpha\le0$, quindi l'integrabilità è nel senso di Riemann. Se $\alpha>0$, allora $1/x^\alpha$ **NON** è limitata, quindi devo usare l'integrale generalizzato: per $c\in(0,1)$, per il TFCI,
$$\int_c^1\frac1{x^\alpha}\,dx = \begin{cases}\displaystyle\int_c^1\frac1x\,dx = \underbrace{\log(1)}_{=0}-\log(c) & \alpha = 1\\[2ex] \displaystyle\left.\frac{x^{1-\alpha}}{1-\alpha}\right|_c^1 = \frac{1-c^{1-\alpha}}{1-\alpha} & \alpha\neq1.\end{cases}$$
Osservo che:
- $\displaystyle\lim_{c\to0^+}\int_c^1\frac1x\,dx = \lim_{c\to0^+}\big(-\log(c)\big) = +\infty$ ($\alpha = 1$);
- $\displaystyle\lim_{c\to0^+}\frac{1-c^{1-\alpha}}{1-\alpha} = \begin{cases}\frac1{1-\alpha} & 1-\alpha>0\\ +\infty & 1-\alpha<0.\end{cases}$

Quindi
$$\boxed{\ \int_0^1\frac1{x^\alpha}\,dx\ \text{converge}\iff\alpha<1.\ }$$
Analogamente si trova che (**per esercizio**)
$$\boxed{\ \int_1^{+\infty}\frac1{x^\alpha}\,dx\ \text{converge}\iff\alpha>1.\ }$$` },

{ t: "prop", s: "omessa", titolo: R`Proprietà degli integrali generalizzati`, testo: R`
1. Se $f:[a,b]\to\mathbb R$ è integrabile secondo Riemann, allora è integrabile in senso generalizzato:
$$\int_a^bf(x)\,dx = \lim_{c\to a^+}\int_c^bf(x)\,dx = \lim_{c\to b^-}\int_a^cf(x)\,dx.$$
2. Se $f,g$ sono integrabili in senso generalizzato e i due integrali convergono, allora $\alpha f+\beta g$ è integrabile in senso generalizzato $\forall\alpha,\beta\in\mathbb R$ e vale
$$\int_a^b(\alpha f+\beta g)(x)\,dx = \alpha\int_a^bf(x)\,dx+\beta\int_a^bg(x)\,dx.$$

**Dim.** Omessa.` },

{ t: "def", titolo: R`Integrale generalizzato su $(a,b)$ (entrambi gli estremi)`, testo: R`
Siano $a\in\mathbb R\cup\lbrace-\infty\rbrace$ e $b\in\mathbb R\cup\lbrace+\infty\rbrace$, $a<b$. Sia $f:(a,b)\to\mathbb R$ integrabile su $[c,d]\subseteq(a,b)$ per ogni $c,d\in\mathbb R$ con $a<c<d<b$. Diciamo che $f$ è **integrabile in senso generalizzato** (o improprio) su $(a,b)$ se $f$ è integrabile su $(a,c]$ e $[c,b)$ in senso generalizzato per ogni $c\in(a,b)$. In tal caso poniamo
$$\int_a^bf(x)\,dx = \underbrace{\int_a^cf(x)\,dx}_{\text{è un limite!}}+\underbrace{\int_c^bf(x)\,dx}_{\text{è un limite!}} = \lim_{t\to a^+}\int_t^cf(x)\,dx+\lim_{t\to b^-}\int_c^tf(x)\,dx.$$` },

{ t: "def", titolo: R`Funzione assolutamente integrabile`, testo: R`
**ASSOLUTA INTEGRABILITÀ.** Sia $f:(a,b)\to\mathbb R$, con $a\in\mathbb R\cup\lbrace-\infty\rbrace$, $b\in\mathbb R\cup\lbrace+\infty\rbrace$. Diciamo che $f$ è **assolutamente integrabile** su $(a,b)$ se $|f|:(a,b)\to[0,+\infty)$ è integrabile su $(a,b)$ in senso generalizzato.

In tal caso diciamo che $\displaystyle\int_a^bf(x)\,dx$ **converge assolutamente**.` },

{ t: "teo", s: "omessa", titolo: R`Criterio della convergenza assoluta (integrali)`, testo: R`
Sia $f:(a,b)\to\mathbb R$. Allora
$$\int_a^b|f(x)|\,dx\ \text{converge}\ \Longrightarrow\ \int_a^bf(x)\,dx\ \text{converge}$$
e vale
$$\left|\int_a^bf(x)\,dx\right|\le\int_a^b|f(x)|\,dx.$$

**Dim.** Omessa.` },

]});
