L({ data: "2026-12-01", n: "38–39", titolo: "Cauchy, monotonia, De l'Hôpital, convessità, asintoti, studio di funzione, Taylor", voci: [

{ t: "teo", s: "casa", diff: 1, titolo: R`Teorema di Cauchy`, testo: R`
(Lezione 38. Teoremi del calcolo differenziale, continua.) Siano $f,g\in\mathcal C^0([a,b])$ e derivabili su $(a,b)$, con $a,b\in\mathbb R$, $a<b$. Allora esiste $x_0\in(a,b)$ tale che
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

{ t: "cor", s: "omessa", titolo: R`Convessità e derivata seconda`, testo: R`
(Lezione 39.) Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo, $f:I\to\mathbb R$. Se $f$ è **derivabile 2 volte** in $I$, allora
$$f\text{ convessa (concava) su } I\iff f''\ge0\ (\le0)\text{ su } I.$$
**Dim.** Omessa.` },

{ t: "oss", titolo: R`Le funzioni affini sono sia convesse che concave`, testo: R`
Le funzioni costanti verificano $f' = 0$, quindi sono sia convesse che concave. Più in generale, le funzioni **AFFINI**, cioè $f(x) = ax+b$ con $a,b\in\mathbb R$, verificano $f'(x) = a$ e $f''(x) = 0$ $\forall x\in\mathbb R$, e quindi sono convesse e concave.` },

{ t: "es", s: "casa", diff: 1, titolo: R`Funzioni sia convesse che concave`, testo: R`
**Esercizio.** Trovare tutte le funzioni (2 volte derivabili) che sono sia concave che convesse.`, dim: R`
(Soluzione aggiunta, non negli appunti.) Sia $f$ 2 volte derivabile su un intervallo $I$, convessa e concava. Per il corollario $f''\ge0$ e $f''\le0$ su $I$, quindi $f'' = 0$ su $I$. Per la caratterizzazione delle funzioni costanti (Lagrange) applicata a $f'$: $f' = a$ costante. Allora $g(x) = f(x)-ax$ ha $g' = 0$, quindi $g = b$ costante, cioè $f(x) = ax+b$. Le funzioni cercate sono esattamente le **funzioni affini**. $\blacksquare$` },

{ t: "def", titolo: R`Flessi`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo, $x_0\in I$, $f:I\to\mathbb R$. Se $f$ è convessa in un intorno destro di $x_0$ e concava in un intorno sinistro di $x_0$ (**OPPURE**: concava a destra e convessa a sinistra), allora diciamo che $x_0$ è un **FLESSO** per $f$.

Inoltre, **se** vale $f'(x_0) = 0$, allora $x_0$ è detto un **FLESSO A TANGENTE ORIZZONTALE**.

Infine, **se** $f'(x_0)\in\lbrace\pm\infty\rbrace$, allora $x_0$ è detto un **FLESSO A TANGENTE VERTICALE**.

**Esempio:** $f(x) = \begin{cases}\sqrt x & x\ge0\\ -\sqrt{-x} & x<0\end{cases}$ ha in $x_0 = 0$ un flesso a tangente verticale.` },

{ t: "def", titolo: R`Asintoti orizzontali, obliqui e verticali`, testo: R`
Abbiamo tre tipologie di asintoti:
- **(A) ASINTOTO ORIZZONTALE** (a $+\infty$ o $-\infty$): se $\exists\displaystyle\lim_{x\to+\infty\ (x\to-\infty)}f(x) = b\in\mathbb R$, allora diciamo che la retta $y = b$ è asintoto orizzontale per $f$ a $+\infty$ (opp. a $-\infty$).
- **(B) ASINTOTO OBLIQUO** (a $+\infty$ o $-\infty$): se esistono $a,b\in\mathbb R$ tali che
$$\exists\lim_{x\to+\infty\ (x\to-\infty)}\big(f(x)-(ax+b)\big) = 0,$$
allora la retta $y = ax+b$ è asintoto obliquo per $f$ a $+\infty$ (opp. a $-\infty$).
- **(C) ASINTOTO VERTICALE** in $x_0$ (destro/sinistro o bilatero): se $x_0\in\mathbb R$ ed esiste $\displaystyle\lim_{x\to x_0^+\ (x\to x_0^-)}f(x)\in\lbrace+\infty,-\infty\rbrace$, allora la retta $x = x_0$ è **asintoto verticale destro** (opp. **sinistro**) per $f$ in $x_0$. Un asintoto verticale destro e sinistro si dice **asintoto bilatero** per $f$ in $x_0$.` },

{ t: "teo", s: "omessa", titolo: R`Caratterizzazione degli asintoti obliqui`, testo: R`
La retta $y = ax+b$, con $a,b\in\mathbb R$, è asintoto obliquo per $f$ a $+\infty$ (opp. a $-\infty$) **SE E SOLO SE**:
1. $\displaystyle\exists\lim_{x\to+\infty\ (x\to-\infty)}\frac{f(x)}x = a\in\mathbb R$;
2. $\displaystyle\exists\lim_{x\to+\infty\ (x\to-\infty)}\big(f(x)-ax\big) = b\in\mathbb R$.

**Dim.** Omessa.` },

{ t: "oss", titolo: R`Schema dello studio di funzione`, testo: R`
Data $f(x)$ dobbiamo studiare (quando possibile) le seguenti proprietà:
- **dominio, simmetrie, segno:**
  - $\mathrm{dom}(f) = ?$ (fratte, radici, $\log$, $\tan$, …);
  - simmetrie: pari/dispari? periodica?
  - segno di $f$? zeri di $f$? (calcolare $f(0)$);
- **continuità e asintoti:**
  - punti di continuità di $f$? Prolungare $f$ per continuità ove possibile (da qui in poi si guarda il prolungamento $\tilde f$);
  - classificare i punti di discontinuità;
  - cercare e classificare gli asintoti di $f$: verticali, orizzontali, obliqui (usare la caratterizzazione);
- **derivata prima:**
  - punti di derivabilità di $f$? Calcolare la derivata $f'$;
  - classificare i punti di non derivabilità (angolosi, cuspidi);
  - trovare i punti stazionari ($f' = 0$);
  - studiare il segno di $f'$ e determinare gli intervalli di monotonia di $f$;
  - trovare min/max locali/globali (guardare stazionari, punti di non derivabilità e gli estremi);
- **derivata seconda:**
  - calcolare $f''$ ove possibile;
  - determinare gli intervalli di concavità o convessità di $f$ ed eventuali flessi;
- $\Rightarrow$ fare un **abbozzo del grafico** di $f$.` },

{ t: "def", titolo: R`Polinomio di Taylor`, testo: R`
Data $f:I\to\mathbb R$, $\emptyset\neq I\subseteq\mathbb R$ intervallo, derivabile $(n-1)$ volte su $I$, con $n\in\mathbb N$, e derivabile $n$ volte in $x_0\in I$, si dice **POLINOMIO DI TAYLOR** di $f$ di ordine (o grado) $n$ centrato in $x_0$ il polinomio
$$T_{n,x_0}[f](x) = \sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k,$$
ovvero
$$T_{n,x_0}[f](x) = \frac{f^{(0)}(x_0)}{0!}(x-x_0)^0+\frac{f^{(1)}(x_0)}{1!}(x-x_0)^1+\frac{f^{(2)}(x_0)}{2!}(x-x_0)^2+\dots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$$
$$= f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}2(x-x_0)^2+\dots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n.$$
Se $x_0 = 0$, allora tale polinomio si dice anche **polinomio di McLaurin**.` },

{ t: "es", titolo: R`Polinomi di Taylor di $e^x$, $\sin x$, $\log(1+x)$ in $0$`, testo: R`
**$f(x) = e^x\in\mathcal C^\infty(\mathbb R)$, $x_0 = 0$.** Allora:
$$T_{0,0}[f](x) = f(x_0) = e^0 = 1,\qquad T_{1,0}[f](x) = 1+f'(x_0)(x-x_0) = 1+1\cdot(x-0) = 1+x,$$
$$T_{2,0}[f](x) = 1+x+\frac{f''(x_0)}{2!}(x-x_0)^2 = 1+x+\frac12x^2,\qquad T_{3,0}[f](x) = 1+x+\frac{x^2}2+\frac{f'''(x_0)}{3!}(x-x_0)^3 = 1+x+\frac{x^2}2+\frac{x^3}6,\ \dots$$
Si può dimostrare per induzione (esercizio) che $\displaystyle T_{n,0}[e^x](x) = \sum_{k=0}^n\frac{x^k}{k!}$.

**$f(x) = \sin(x)\in\mathcal C^\infty(\mathbb R)$, $x_0 = 0$.**
$$T_{0,0}[\sin] = 0,\quad T_{1,0}[\sin] = 0+x = x,\quad T_{2,0}[\sin] = x+0 = x,\quad T_{3,0}[\sin] = x+\frac{-1}{3!}x^3 = x-\frac{x^3}6,$$
$$T_{4,0}[\sin] = x-\frac{x^3}6,\qquad T_{5,0}[\sin] = x-\frac{x^3}6+\frac{x^5}{120},\ \dots$$
Per induzione:
$$T_{2n+1,0}[\sin](x) = \sum_{k=0}^n(-1)^k\frac{x^{2k+1}}{(2k+1)!} = x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\frac{x^9}{9!}-\dots$$

**$f(x) = \log(1+x)\in\mathcal C^\infty((-1,+\infty))$, $x_0 = 0$.**
$$T_{0,0}[f](x) = \log(1) = 0,\qquad T_{1,0}[f](x) = 0+\frac1{1+0}x = x,$$
$$T_{2,0}[f](x) = x+\frac12\left(\frac1{1+x}\right)'\Big|_{x=0}x^2 = x+\frac12\left(-\frac1{(1+x)^2}\right)\Big|_{x=0}x^2 = x-\frac{x^2}2,\ \dots$$
Per induzione:
$$T_{n,0}[\log(1+x)](x) = \sum_{k=1}^n(-1)^{k+1}\frac{x^k}k = x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\dots$$

(Negli appunti, in questo esempio, $T_{2,0}$ risulta "$x-x^2$" e la somma è scritta con $\frac xk$: manca il $\frac12 = \frac1{2!}$ e l'esponente $k$; la forma corretta $\frac{x^k}k$ è quella dell'elenco degli sviluppi più avanti.)` },

{ t: "teo", s: "omessa", titolo: R`Proprietà del polinomio di Taylor`, testo: R`
Siano $f,g:I\to\mathbb R$ derivabili $(n-1)$ volte sull'intervallo $I$ e $n$ volte in $x_0\in I$. Allora:
1. $T_{n,x_0}[\alpha f+\beta g](x) = \alpha T_{n,x_0}[f](x)+\beta T_{n,x_0}[g](x)$ $\forall\alpha,\beta\in\mathbb R$, $\forall x\in I$;
2. $T_{n-1,x_0}[f'](x) = \big(T_{n,x_0}[f]\big)'(x)$ $\forall x\in I$;
3. $\big(T_{k,x_0}[f]\big)^{(k)}(x) = f^{(k)}(x_0)$ $\forall k = 0,1,2,\dots,n$.

**Dim.** Omessa.` },

{ t: "teo", s: "omessa", titolo: R`Formula di Taylor con resto di Peano`, testo: R`
Sia $f:I\to\mathbb R$ derivabile $(n-1)$ volte sull'intervallo $I$ e $n$ volte in $x_0\in I$. Allora:
1. $f(x) = T_{n,x_0}[f](x)+o\big((x-x_0)^n\big)$ per $x\to x_0$;
2. $T_{n,x_0}[f]$ è l'**unico** polinomio di grado minore o uguale a $n$ che soddisfa (1).

**Dim.** Omessa.` },

{ t: "es", titolo: R`Elenco di sviluppi di Taylor (con $x_0 = 0$, per $x\to0$)`, testo: R`
- $\displaystyle e^x = 1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots+\frac{x^n}{n!}+o(x^n) = \sum_{k=0}^n\frac{x^k}{k!}+o(x^n)$;
- $\displaystyle\log(1+x) = x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\dots+(-1)^{n+1}\frac{x^n}n+o(x^n) = \sum_{k=1}^n(-1)^{k+1}\frac{x^k}k+o(x^n)$;
- $\displaystyle\sin(x) = x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\dots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+1})$ $\big($anzi $o(x^{2n+2})\big)$;
- $\displaystyle\cos(x) = 1-\frac{x^2}{2!}+\frac{x^4}{4!}-\frac{x^6}{6!}+\dots+(-1)^n\frac{x^{2n}}{(2n)!}+o(x^{2n})$ $\big($anzi $o(x^{2n+1})\big)$;
- $\displaystyle(1+x)^\alpha = 1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+\dots+\binom\alpha nx^n+o(x^n) = \sum_{k=0}^n\binom\alpha kx^k+o(x^n)$, dove
$$\binom\alpha k = \frac{\alpha(\alpha-1)(\alpha-2)\cdots(\alpha-k+1)}{k!}\qquad\text{con }\alpha\in\mathbb R;$$
- $\displaystyle\arctan(x) = x-\frac{x^3}3+\frac{x^5}5-\frac{x^7}7+\dots+(-1)^n\frac{x^{2n+1}}{2n+1}+o(x^{2n+1}) = \sum_{k=0}^n(-1)^k\frac{x^{2k+1}}{2k+1}+o(x^{2n+1})$.

(Negli appunti il numeratore del coefficiente binomiale generalizzato termina con "$(\alpha-n)$": l'ultimo fattore corretto è $(\alpha-k+1)$, così ci sono $k$ fattori.)` },

]});
