L({ data: "2026-11-30", n: 37, titolo: "Massimi e minimi, Fermat, Rolle, Lagrange e applicazioni", voci: [

{ t: "def", titolo: R`Massimi e minimi globali e locali`, testo: R`
Sia $I$ intervallo, $f:I\to\mathbb R$, $x_0\in I$. Diciamo che:
- $x_0$ è **massimo globale** (o **assoluto**) per $f$ se $f(x_0)\ge f(x)$ $\forall x\in I$;
- $x_0$ è **minimo globale** (o **assoluto**) per $f$ se $f(x_0)\le f(x)$ $\forall x\in I$;
- $x_0$ è **massimo locale** (o **relativo**) per $f$ se esiste $\delta>0$ tale che
$$f(x_0)\ge f(x)\qquad\forall x\in I\cap(x_0-\delta,x_0+\delta);$$
- $x_0$ è **minimo locale** (o **relativo**) per $f$ se esiste $\delta>0$ tale che
$$f(x_0)\le f(x)\qquad\forall x\in I\cap(x_0-\delta,x_0+\delta).$$

Un massimo o minimo globale o locale $x_0$ si dice **STRETTO** se le disuguaglianze sopra sono strette per $x\neq x_0$.` },

{ t: "def", titolo: R`Punto stazionario`, testo: R`
Sia $I$ intervallo, $f:I\to\mathbb R$. Diciamo che $x_0\in I$ è un **PUNTO STAZIONARIO** per $f$ se $f$ è derivabile in $x_0$ e vale $f'(x_0) = 0$.` },

{ t: "att", titolo: R`Stazionario non vuol dire estremante`, testo: R`
Un punto stazionario **non** è necessariamente un estremante (max o min) relativo per $f$. Ad esempio $f(x) = x^3$ $\forall x\in\mathbb R$: $f'(0) = 0$, quindi $x_0 = 0$ è stazionario, **MA NON** è né max, né min.` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Teorema di Fermat`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, $f:(a,b)\to\mathbb R$. Se $\boxed{x_0\in(a,b)}$ è un minimo o massimo relativo per $f$ **e** $f$ è **derivabile** in $x_0$, allora $x_0$ è stazionario per $f$, cioè $f'(x_0) = 0$.

**Attenzione!** Per $f(x) = |x|$ $\forall x\in\mathbb R$, $x_0 = 0$ è minimo globale, ma $\nexists f'(0)$!`, dim: R`
Siccome $f$ è derivabile in $x_0$, deve essere
$$\exists f'(x_0) = f'_+(x_0) = f'_-(x_0)\in\mathbb R.$$
Assumiamo che $x_0$ sia max **locale** (il caso del minimo è analogo). Allora $\exists\delta>0$ t.c.
$$f(x_0)\ge f(x)\qquad\forall x\in(a,b)\cap(x_0-\delta,x_0+\delta).$$
Ma allora:
$$f'_+(x_0) = \lim_{x\to x_0^+}\frac{\overbrace{f(x)-f(x_0)}^{\le0}}{\underbrace{x-x_0}_{>0}}\le0,\qquad f'_-(x_0) = \lim_{x\to x_0^-}\frac{\overbrace{f(x)-f(x_0)}^{\le0}}{\underbrace{x-x_0}_{<0}}\ge0,$$
da cui
$$0\le f'_-(x_0) = f'(x_0) = f'_+(x_0)\le0,$$
cioè $f'(x_0) = 0$. $\blacksquare$` },

{ t: "att", titolo: R`Fermat: $x_0$ deve essere INTERNO`, testo: R`
È fondamentale che $x_0$ sia un punto **INTERNO** all'intervallo!

Esempio: $f:[0,1]\to\mathbb R$, $f(x) = x$ $\forall x\in[0,1]$. Allora $0$ è **MIN GLOBALE** ma $f'_+(0) = 1\neq0$, e $1$ è **MAX GLOBALE** ma $f'_-(1) = 1\neq0$.` },

{ t: "oss", titolo: R`Strategia per trovare max/min locali`, testo: R`
Grazie al teorema di Fermat, i punti di max/min locali (e quindi globali, da controllare poi) vanno cercati tra:
1. **punti stazionari** ($f' = 0$, dove posso derivare!);
2. **punti di non derivabilità** ($\nexists f'$);
3. **punti agli estremi del dominio** di $f$.` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Teorema di Rolle`, testo: R`
(Teoremi del calcolo differenziale.) Siano $a,b\in\mathbb R$, $a<b$, $f\in\mathcal C^0([a,b])$ e derivabile su $(a,b)$ tale che $f(a) = f(b)$. Allora esiste $x_0\in(a,b)$ tale che $f'(x_0) = 0$.`, dim: R`
Siccome $f\in\mathcal C^0([a,b])$, per il teorema di Weierstrass esistono $x_{\mathrm{MIN}},x_{\mathrm{MAX}}\in[a,b]$ punti di min e max globali:
$$(\ast)\qquad f(x_{\mathrm{MIN}})\le f(x)\le f(x_{\mathrm{MAX}})\qquad\forall x\in[a,b].$$
Distinguo due casi:
1. $x_{\mathrm{MIN}}\in(a,b)$ oppure $x_{\mathrm{MAX}}\in(a,b)$. In questo caso posso applicare il teorema di Fermat e trovo che $f'(x_{\mathrm{MIN}}) = 0$ oppure $f'(x_{\mathrm{MAX}}) = 0$. Quindi $x_0 = x_{\mathrm{MIN}}$ oppure $x_0 = x_{\mathrm{MAX}}$.
2. $x_{\mathrm{MIN}},x_{\mathrm{MAX}}\in\lbrace a,b\rbrace$. In tal caso $x_{\mathrm{MIN}} = a$ e $x_{\mathrm{MAX}} = b$, oppure $x_{\mathrm{MIN}} = b$ e $x_{\mathrm{MAX}} = a$. Però $f(a) = f(b)$, quindi deve essere che $f(x_{\mathrm{MIN}}) = f(x_{\mathrm{MAX}})$. Dalla $(\ast)$ segue che $f$ è costante, quindi $f'(x) = 0$ $\forall x\in(a,b)$. $\blacksquare$` },

{ t: "att", titolo: R`Rolle: TUTTE le ipotesi sono importanti`, testo: R`
- **NON continua** (salto in $a$, poi segmento crescente fino a $b$ con $f(a) = f(b)$): $\nexists x_0\in(a,b)$ t.c. $f'(x_0) = 0$;
- **NON derivabile in un punto interno** (una "V" come $|x|$ con $f(a) = f(b)$): $\nexists f'(0)$ e altrove $f'\neq0$;
- **$f(a)\neq f(b)$** (un segmento crescente): $f'\neq0$ ovunque.` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Teorema di Lagrange`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, $f\in\mathcal C^0([a,b])$ e derivabile su $(a,b)$. Allora esiste $x_0\in(a,b)$ tale che
$$f'(x_0) = \frac{f(b)-f(a)}{b-a}.$$

**Oss.** Se $f(a) = f(b)$, allora il teorema di Lagrange dà $f'(x_0) = 0$, cioè il teorema di Rolle.`, dim: R`
Applico il teorema di Rolle a $g:[a,b]\to\mathbb R$ data da, per ogni $x\in[a,b]$,
$$g(x) = f(x)-\left(f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\right).$$
Infatti:
- $g\in\mathcal C^0([a,b])$ perché somma di funzioni continue;
- $g$ è derivabile perché somma di funzioni derivabili su $(a,b)$, con
$$g'(x) = f'(x)-\left(0+\frac{f(b)-f(a)}{b-a}\cdot1\right) = f'(x)-\frac{f(b)-f(a)}{b-a}\qquad\forall x\in(a,b);$$
- $g(a) = f(a)-\left(f(a)+\frac{f(b)-f(a)}{b-a}\underbrace{(a-a)}_{=0}\right) = f(a)-f(a) = 0$;
- $g(b) = f(b)-\left(f(a)+\frac{f(b)-f(a)}{b-a}(b-a)\right) = f(b)-\big(f(a)+f(b)-f(a)\big) = 0$.

Per il teorema di Rolle applicato a $g$ trovo $x_0\in(a,b)$ tale che
$$0 = g'(x_0) = f'(x_0)-\frac{f(b)-f(a)}{b-a},$$
da cui ricaviamo $f'(x_0) = \dfrac{f(b)-f(a)}{b-a}$. $\blacksquare$` },

{ t: "es", titolo: R`$f' = 0$ non basta per avere $f$ costante (se il dominio non è un intervallo)`, testo: R`
(Applicazioni del teorema di Lagrange: caratterizzazione delle funzioni costanti.) Sappiamo già che
$$f\text{ costante }(f(x) = c\ \forall x\in I)\ \Longrightarrow\ f'(x) = 0\ \forall x\in I.$$
Cosa posso dire del viceversa? È **FALSO**! Sia
$$f(x) = \begin{cases}1 & x\in[0,1]\\ 0 & x\in[2,3].\end{cases}$$
Si ha $f' = 0$ su entrambi i pezzi, ma $f$ **NON** è costante!

**Attenzione:** il dominio **NON** è un intervallo.` },

{ t: "prop", s: "dim", diff: 1, titolo: R`Caratterizzazione delle funzioni costanti`, testo: R`
Se $f\in\mathcal C^0([a,b])$ e derivabile in $(a,b)$, con $a,b\in\mathbb R$, $a<b$, e $f'(x) = 0$ $\forall x\in(a,b)$, allora $f$ è costante su $[a,b]$.`, dim: R`
Voglio dimostrare che $f$ è costante, quindi mi basta dimostrare che
$$f(x_1) = f(x_2)\qquad\forall x_1,x_2\in(a,b).$$
Quindi fisso $x_1,x_2\in(a,b)$, con $x_1<x_2$. Sappiamo che $f\in\mathcal C^0([x_1,x_2])$ e derivabile su $(x_1,x_2)$ per ipotesi. Allora, per il teorema di Lagrange, esiste $x_0\in(x_1,x_2)$ tale che
$$f'(x_0) = \frac{f(x_2)-f(x_1)}{x_2-x_1}.$$
Ma $f'(x_0) = 0$ per ipotesi, quindi deve essere $f(x_2)-f(x_1) = 0$, cioè $f(x_1) = f(x_2)$. $\blacksquare$

(Nota, non negli appunti: così $f$ è costante su $(a,b)$, e per continuità vale lo stesso valore anche in $a$ e $b$; in alternativa si possono prendere direttamente $x_1,x_2\in[a,b]$.)` },

{ t: "prop", s: "dim", diff: 2, titolo: R`Legame tra derivate destre/sinistre e limiti di derivate`, testo: R`
Sia $f\in\mathcal C^0([a,b])$ e derivabile su $(a,b)$, con $a,b\in\mathbb R$, $a<b$. **Se** esiste finito
$$\exists\lim_{x\to a^+}f'(x) = \ell\in\mathbb R,$$
allora esiste $f'_+(a)$ e vale $f'_+(a) = \ell$.

**Oss.** Vale lo stesso per l'estremo destro:
$$\exists\lim_{x\to b^-}f'(x) = \ell\in\mathbb R\ \Longrightarrow\ \exists f'_-(b) = \ell.$$`, dim: R`
Per ogni $x\in(a,b)$ posso applicare il teorema di Lagrange sull'intervallo $[a,x]$: $f\in\mathcal C^0([a,x])$ e derivabile su $(a,x)$. Allora esiste $\xi(x)\in(a,x)$ tale che
$$(\ast)\qquad f'(\xi(x)) = \frac{f(x)-f(a)}{x-a}\qquad\forall x\in(a,b).$$
Siccome $a<\xi(x)<x$ $\forall x\in(a,b)$, deve essere
$$\lim_{x\to a^+}\xi(x) = a$$
per il teorema dei due carabinieri, e quindi passando al limite in $(\ast)$ trovo
$$\ell = \lim_{x\to a^+}f'(x) = \lim_{x\to a^+}f'(\xi(x))\overset{(\ast)}= \lim_{x\to a^+}\frac{f(x)-f(a)}{x-a} = f'_+(a),$$
da cui segue che $\exists f'_+(a) = \ell$. $\blacksquare$` },

{ t: "att", titolo: R`NON vale il viceversa: $x^2\sin\frac1x$`, testo: R`
Sia $f:[-1,1]\to\mathbb R$, $f(x) = \begin{cases}x^2\sin\left(\frac1x\right) & x\neq0\\ 0 & x = 0.\end{cases}$ Abbiamo che:
- $f'(x) = 2x\cdot\sin\left(\frac1x\right)+x^2\cos\left(\frac1x\right)\cdot\left(-\frac1{x^2}\right) = 2x\sin\left(\frac1x\right)-\cos\left(\frac1x\right)$ $\forall x\in(-1,1)$, $x\neq0$;
- $f'(0) = \lim_{x\to0}\frac{f(x)-f(0)}{x-0} = \lim_{x\to0}x\sin\left(\frac1x\right) = 0$.

Tuttavia
$$\nexists\lim_{x\to0^+}f'(x)\qquad\text{e}\qquad\nexists\lim_{x\to0^-}f'(x).$$
Quindi la derivata può esistere anche se il limite della derivata non esiste.` },

{ t: "es", titolo: R`$\arctan(x)+\arctan\left(\frac1x\right) = \frac\pi2$ per $x>0$`, testo: R`
**Esercizio.** Determinare la funzione $f:(0,+\infty)\to\mathbb R$ data da
$$f(x) = \arctan(x)+\arctan\left(\frac1x\right)\qquad\forall x>0.$$
Osservo che $f\in\mathcal C^0((0,+\infty))$ perché composizione/somma di funzioni continue. Inoltre $f$ è derivabile su $(0,+\infty)$ perché somma/composizione di funzioni derivabili su $(0,+\infty)$. Calcolo la derivata:
$$f'(x) = \frac1{1+x^2}+\frac1{1+\left(\frac1x\right)^2}\cdot\left(-\frac1{x^2}\right) = \frac1{1+x^2}-\frac{x^2}{x^2+1}\cdot\frac1{x^2} = \frac1{1+x^2}-\frac1{x^2+1} = 0$$
per ogni $x>0$. Per il teorema di Lagrange (caratterizzazione delle costanti) $f$ deve essere costante su $I = (0,+\infty)$. Quindi
$$f(x) = f(1) = \arctan(1)+\arctan(1) = 2\cdot\frac\pi4 = \frac\pi2\qquad\forall x>0,$$
cioè
$$\boxed{\ \arctan(x)+\arctan\left(\frac1x\right) = \frac\pi2\qquad\forall x>0.\ }$$` },

]});
