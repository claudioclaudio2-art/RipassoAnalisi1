L({ data: "2026-12-01", n: 39, titolo: "Convessità e derivata seconda, flessi, asintoti, studio di funzione, polinomi di Taylor", voci: [
{ t: "cor", s: "omessa", titolo: R`Convessità e derivata seconda`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo, $f:I\to\mathbb R$. Se $f$ è **derivabile 2 volte** in $I$, allora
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

{ t: "es", titolo: R`Studio di funzione: tutti gli step`, testo: R`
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
