L({ data: "2026-12-01", n: 38, titolo: "Cauchy, derivata e monotonia, De l'Hôpital, convessità", voci: [

{ t: "teo", s: "casa", diff: 1, titolo: R`Teorema di Cauchy`, testo: R`
(Teoremi del calcolo differenziale, continua.) Siano $f,g\in\mathcal C^0([a,b])$ e derivabili su $(a,b)$, con $a,b\in\mathbb R$, $a<b$. Allora esiste $x_0\in(a,b)$ tale che
$$\big(f(b)-f(a)\big)\,g'(x_0) = \big(g(b)-g(a)\big)\,f'(x_0).$$
In particolare, se $g'(x_0)\neq0$ e $g(a)\neq g(b)$, allora
$$\frac{f'(x_0)}{g'(x_0)} = \frac{f(b)-f(a)}{g(b)-g(a)}.$$

**Oss.** Se $g(x) = x$ $\forall x\in[a,b]$, allora trovo $f'(x_0) = \frac{f'(x_0)}1 = \frac{f(b)-f(a)}{b-a}$, che è il teorema di Lagrange.

**Dim.** Per esercizio: basta applicare il teorema di Rolle a $h:[a,b]\to\mathbb R$ data da
$$h(x) = \big(f(b)-f(a)\big)\,g(x)-\big(g(b)-g(a)\big)\,f(x)\qquad\forall x\in[a,b].$$`, dim: R`
(Svolgimento aggiunto, non negli appunti.) $h\in\mathcal C^0([a,b])$ e derivabile su $(a,b)$ perché combinazione lineare di $f$ e $g$, con
$$h'(x) = \big(f(b)-f(a)\big)g'(x)-\big(g(b)-g(a)\big)f'(x).$$
Inoltre
$$h(a) = f(b)g(a)-f(a)g(a)-g(b)f(a)+g(a)f(a) = f(b)g(a)-g(b)f(a),$$
$$h(b) = f(b)g(b)-f(a)g(b)-g(b)f(b)+g(a)f(b) = g(a)f(b)-f(a)g(b),$$
quindi $h(a) = h(b)$. Per il teorema di Rolle esiste $x_0\in(a,b)$ con $h'(x_0) = 0$, cioè $\big(f(b)-f(a)\big)g'(x_0) = \big(g(b)-g(a)\big)f'(x_0)$. $\blacksquare$` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Relazione tra derivata e monotonia`, testo: R`
Siano $a,b\in\mathbb R$, $a<b$, $f\in\mathcal C^0([a,b])$ e derivabile su $(a,b)$. Valgono le seguenti affermazioni:
1. $f$ è **CRESCENTE** (decrescente) su $[a,b]$ $\iff f'(x)\ge0$ ($\le0$) $\forall x\in(a,b)$;
2. $f$ è **STRETTAMENTE CRESCENTE** (decrescente) su $[a,b]$
$$\iff\begin{cases}f'(x)\ge0\ (\le0)\quad\forall x\in(a,b)\\ \nexists\text{ un intervallo } (c,d)\subseteq(a,b)\text{ (con } c<d)\text{ tale che } f'(x) = 0\ \forall x\in(c,d).\end{cases}$$

**Esempio:** $f(x) = x^3$ $\forall x\in[-1,1]$ è strettamente crescente e vale $f'(x) = 3x^2>0$ $\forall x\in[-1,1]\setminus\lbrace0\rbrace$, ma $f'(0) = 0$. Quindi: la condizione $f'(x)>0$ $\forall x\in I$ è **più forte** della stretta monotonia!`, dim: R`
Dimostro (1) e (2) separatamente.

**(1) $(\Rightarrow)$** Fisso $x_0\in(a,b)$. Allora
$$\frac{f(x)-f(x_0)}{x-x_0}\ \begin{cases}\ge0 & x>x_0\\ \ge0 & x<x_0\end{cases}\qquad\text{perché } f\text{ è crescente.}$$
Quindi $f'(x_0) = \lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}\ge0$.

**$(\Leftarrow)$** Fisso $x_1<x_2$, $x_1,x_2\in(a,b)$. Applico il teorema di Lagrange su $[x_1,x_2]$: esiste $x_0\in(x_1,x_2)$ tale che
$$0\ \underset{\text{per ipotesi}}\le\ f'(x_0) = \frac{f(x_2)-f(x_1)}{\underbrace{x_2-x_1}_{>0\text{ perché } x_1<x_2}}.$$
Quindi $f(x_2)\ge f(x_1)$. Siccome $x_1<x_2$ sono arbitrari, segue che $f$ è crescente su $[a,b]$.

**(2)** Osservo che $f$ è strettamente crescente $\iff$ $f$ è crescente e **non esiste un intervallo in cui $f$ è costante** $\overset{(\ast)}\iff$ $f$ è crescente e **non esiste un intervallo in cui $f' = 0$**, dove $(\ast)$ segue dalla caratterizzazione delle funzioni costanti come conseguenza del teorema di Lagrange. $\blacksquare$` },

{ t: "oss", titolo: R`Applicazione allo studio di funzione: monotonia`, testo: R`
Per studiare la monotonia di $f$:
1. cercare gli intervalli di monotonia di $f$ studiando il **segno di $f'$**;
2. determinare la natura dei punti di passaggio tra un intervallo e il successivo utilizzando l'analisi vista prima: $f' = 0$ (stazionario) / $\nexists f'$ (es. il modulo in $x_0 = 0$) / estremi.

**Tipologie/casistica** (segno di $f'$ a sinistra e a destra di $x_0$ con $f'(x_0) = 0$):
- $+\ x_0\ +$ oppure $-\ x_0\ -$: **PUNTO DI FLESSO ORIZZONTALE**;
- $-\ x_0\ +$: **MIN LOCALE**;
- $+\ x_0\ -$: **MAX LOCALE**.

Chiaramente restano fuori i **CASI SELVAGGI** in cui **NON** c'è un segno ben definito per $f'$: ad esempio $f(x) = x^2\sin\left(\frac1x\right)$ con $f'(0) = 0$, dove $0$ è solo un punto **STAZIONARIO** (o **CRITICO**).` },

{ t: "es", titolo: R`$\sum_{n\ge2}(-1)^n\frac{\log(n)}n$: monotonia con la derivata`, testo: R`
**Esercizio.** $\displaystyle\sum_{n=2}^{+\infty}(-1)^n\frac{\log(n)}n$, $b_n = (-1)^n\cdot a_n$, $a_n = \dfrac{\log(n)}n>0$ $\forall n\ge2$.

Per applicare il teorema di Leibniz, ci rimaneva da dimostrare che $(a_n)_n$ è decrescente (definitivamente). Studio $f(x) = \frac{\log(x)}x$ con $x\ge2$. Osservo che
$$f'(x) = \frac{\frac1x\cdot x-\log(x)\cdot1}{x^2} = \frac{1-\log(x)}{x^2}<0\qquad\text{per } x>e>2.$$
Quindi $(a_n)_n$ è definitivamente decrescente (basta $n\ge3$), dato che $a_n = f(n)$.` },

{ t: "teo", s: "omessa", titolo: R`Teorema di De l'Hôpital`, testo: R`
Siano $a,b\in\mathbb R\cup\lbrace\pm\infty\rbrace$ tali che $a<b$. Siano $f,g\in\mathcal C^1((a,b))$. Assumiamo che $f$ e $g$ siano **entrambe INFINITESIME** $\left[\frac00\right]$ oppure **entrambe INFINITE** $\left[\frac\infty\infty\right]$ per $x\to a^+$ (oppure $x\to b^-$). **Se** valgono le seguenti proprietà:
- **(i)** $g'(x)\neq0$ $\forall x\in(a,b)$;
- **(ii)** $\displaystyle\exists\lim_{x\to a^+\ (x\to b^-)}\frac{f'(x)}{g'(x)} = \ell\in\mathbb R\cup\lbrace\pm\infty\rbrace$;

allora si ha che $g(x)\neq0$ $\forall x\in(a,b)$ e
$$\boxed{\ \exists\lim_{x\to a^+\ (x\to b^-)}\frac{f(x)}{g(x)} = \ell.\ }$$

**Dim.** Omessa, segue dal teorema di Cauchy.

(Negli appunti, nell'ipotesi, c'è scritto "$x\to b^+$": è $x\to b^-$, come nelle (ii).)` },

{ t: "es", titolo: R`$\lim_{x\to0^+}x\log(x) = 0$ con De l'Hôpital`, testo: R`
Dimostrare che $\lim_{x\to0^+}x\cdot\log(x) = 0$. Osservo che
$$\lim_{x\to0^+}x\log(x) = \underbrace{\lim_{x\to0^+}\frac x{\frac1{\log(x)}}}_{(1)\ \left[\frac00\right]} = \underbrace{\lim_{x\to0^+}\frac{\log(x)}{\frac1x}}_{(2)\ \left[\frac\infty\infty\right]}.$$
**Provo con la (1):** $f(x) = x\in\mathcal C^\infty((0,1))$, $g(x) = \frac1{\log(x)}\in\mathcal C^\infty((0,1))$ con
$$g'(x) = \frac{0-1\cdot\frac1x}{(\log(x))^2} = -\frac1{x(\log(x))^2}\neq0\quad\forall x\in(0,1).$$
Ho che
$$\lim_{x\to0^+}\frac{f'(x)}{g'(x)} = \lim_{x\to0^+}\frac1{-\frac1{x(\log(x))^2}} = -\lim_{x\to0^+}x(\log(x))^2\ \ ?$$
Mi sono complicato la vita!

**Provo con la (2):** $f(x) = \log(x)\in\mathcal C^\infty((0,+\infty))$, $g(x) = \frac1x\in\mathcal C^\infty((0,+\infty))$ con $g'(x) = -\frac1{x^2}\neq0$ $\forall x>0$. Ho che
$$\lim_{x\to0^+}\frac{f'(x)}{g'(x)} = \lim_{x\to0^+}\frac{1/x}{-1/x^2} = -\lim_{x\to0^+}\frac{x^2}x = 0.$$
Quindi per il teorema di De l'Hôpital (DLH):
$$\lim_{x\to0^+}x\log(x)\overset{(2)}= \lim_{x\to0^+}\frac{\log(x)}{1/x}\overset{\text{DLH}}= 0.$$` },

{ t: "att", titolo: R`De l'Hôpital va applicato con cautela`, testo: R`
Per esempio $f(x) = 3x+\cos(x)$ e $g(x) = 2x+\sin(x)$ per ogni $x\in\mathbb R$, con $x\to+\infty$. Abbiamo
$$\lim_{x\to+\infty}\frac{f(x)}{g(x)} = \lim_{x\to+\infty}\frac{3x+\cos(x)}{2x+\sin(x)}\ \left[\frac\infty\infty\right]\ \overset{\text{DLH}}{\underset{\textbf{NO!!!}}=}\ \lim_{x\to+\infty}\frac{3-\sin(x)}{2+\cos(x)}\ \nexists,$$
e quindi per DLH troverei che $\nexists\lim_{x\to+\infty}\frac{3x+\cos(x)}{2x+\sin(x)}$. **Ma**
$$\lim_{x\to+\infty}\frac{3x+\cos(x)}{2x+\sin(x)} = \lim_{x\to+\infty}\frac{3+\frac{\cos(x)}x}{2+\frac{\sin(x)}x} = \lim_{x\to+\infty}\frac{3+o(1)}{2+o(1)} = \frac32.$$
In questo caso $\nexists\lim_{x\to+\infty}\frac{f'(x)}{g'(x)}$ e quindi DLH **NON** si può applicare (manca la (ii)):
$$\nexists\lim_{x\to a^+\,(x\to b^-)}\frac{f'(x)}{g'(x)}\ \not\Longrightarrow\ \nexists\lim_{x\to a^+\,(x\to b^-)}\frac{f(x)}{g(x)}.$$` },

{ t: "def", titolo: R`Funzione convessa e concava`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo e $f:I\to\mathbb R$. Diciamo che:
- $f$ è **CONVESSA** (strettamente convessa) se $\forall t\in[0,1]$, $\forall x_1,x_2\in I$ vale
$$f\big((1-t)x_1+tx_2\big)\le(1-t)f(x_1)+tf(x_2)\qquad(<\ \forall t\in(0,1));$$
- $f$ è **CONCAVA** (strettamente concava) se $\forall t\in[0,1]$, $\forall x_1,x_2\in I$ vale
$$f\big((1-t)x_1+tx_2\big)\ge(1-t)f(x_1)+tf(x_2)\qquad(>\ \forall t\in(0,1)),$$
cioè $-f$ è convessa/strettamente convessa.

(Per la stretta convessità/concavità si intende $x_1\neq x_2$.)

**Geometricamente:** con $x(t) = (1-t)x_1+tx_2 = x_1+t(x_2-x_1)$, il punto $(x(t),f(x(t)))$ del grafico sta **sotto** (convessa) il segmento che congiunge $(x_1,f(x_1))$ e $(x_2,f(x_2))$.` },

{ t: "es", titolo: R`Esempi di funzioni convesse e concave`, testo: R`
- $f(x) = x^2,x^4,x^6,\dots,e^x$ sono convesse (strettamente);
- $f(x) = -x^2,-x^4,-x^6,\dots,-e^x,\log(x)$ sono concave (strettamente);
- $f(x) = |x|$ è convessa su $\mathbb R$:
$$f\big((1-t)x_1+tx_2\big) = |(1-t)x_1+tx_2|\overset{\text{dis. }\triangle}\le(1-t)|x_1|+t|x_2| = (1-t)f(x_1)+tf(x_2)\quad\forall t\in[0,1],\ \forall x_1,x_2\in\mathbb R,$$
ma **NON** è strettamente convessa: sulla semiretta $x>0$ (dove il grafico è un segmento) **non** c'è disuguaglianza stretta!
- $f(x) = \sin(x)$ o $\cos(x)$ sono **né convesse né concave**.` },

{ t: "teo", s: "omessa", titolo: R`Relazione tra derivata e convessità/concavità`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo e $f:I\to\mathbb R$. Se $f$ è **derivabile** su $I$, allora:
1. $f$ **convessa** (concava) su $I$ $\iff f'$ **crescente** (decrescente) su $I$;
2. $f$ **convessa** (concava) su $I$ $\iff f(x)\ge f(x_0)+f'(x_0)(x-x_0)$ ($\le$) $\forall x,x_0\in I$,

cioè (2) il grafico sta sopra (sotto) ogni retta tangente.

**Dim.** Omessa.` },

]});
