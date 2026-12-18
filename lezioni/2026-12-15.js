L({ data: "2026-12-15", n: 45, titolo: "Confronto per integrali generalizzati, funzioni campione, equazioni differenziali ordinarie del primo ordine", voci: [

{ t: "teo", s: "omessa", titolo: R`Criterio del confronto integrale`, testo: R`
**TEOREMI DI CONFRONTO INTEGRALE**

Siano $f,g:(a,b)\to\mathbb R$ integrabili su $[c,d]\subseteq(a,b)$ $\forall c,d\in\mathbb R$ tali che $a<c<d<b$. Se
$$\boxed{\ 0\le f(x)\le g(x)\ }\qquad\forall x\in(a,b)$$
allora:
1. $\displaystyle\int_a^bg(x)\,dx$ converge $\Longrightarrow$ $\displaystyle\int_a^bf(x)\,dx$ converge;
2. $\displaystyle\int_a^bf(x)\,dx$ diverge (a $+\infty$) $\Longrightarrow$ $\displaystyle\int_a^bg(x)\,dx$ diverge (a $+\infty$).

**Dim.** Omessa.` },

{ t: "teo", s: "omessa", titolo: R`Criterio del confronto asintotico per integrali`, testo: R`
Nel caso in cui le funzioni hanno segno variabile, si usa il seguente risultato.

Siano $a\in\mathbb R\cup\lbrace-\infty\rbrace$, $b\in\mathbb R$, $f,g:(a,b]\to\mathbb R$ integrabili su $[c,b]$ per ogni $c\in(a,b]$. Se
$$\exists\lim_{x\to a^+}\left|\frac{f(x)}{g(x)}\right| = \ell\in[0,+\infty)\cup\lbrace+\infty\rbrace,$$
allora:
1. $\ell>0$ $\Longrightarrow$ il carattere di $\displaystyle\int_a^b|f(x)|\,dx$ è lo stesso di $\displaystyle\int_a^b|g(x)|\,dx$;
2. $\ell = 0$ $\Longrightarrow$ se $\displaystyle\int_a^b|g(x)|\,dx$ converge allora anche $\displaystyle\int_a^b|f(x)|\,dx$ converge;
3. $\ell = +\infty$ $\Longrightarrow$ se $\displaystyle\int_a^b|g(x)|\,dx$ diverge a $+\infty$ allora anche $\displaystyle\int_a^b|f(x)|\,dx$ diverge a $+\infty$.

**Dim.** Omessa.

Vale l'analogo risultato per $a\in\mathbb R$ e $b\in\mathbb R\cup\lbrace+\infty\rbrace$ con $f,g:[a,b)\to\mathbb R$.

Il confronto va fatto con le **funzioni CAMPIONE**.` },

{ t: "oss", titolo: R`Funzioni campione (integrali generalizzati)`, testo: R`
- $\displaystyle\int_0^{*>0}\frac1{x^\alpha}\,dx$: **converge** per $\alpha<1$, **diverge** a $+\infty$ per $\alpha\ge1$;
- $\displaystyle\int_{*>0}^{+\infty}\frac1{x^\alpha}\,dx$: **converge** per $\alpha>1$, **diverge** per $\alpha\le1$;
- $\displaystyle\int_0^{*\in(0,1)}\frac1{x^\alpha|\log(x)|^\beta}\,dx$:
  - converge per $\alpha<1$ $\forall\beta\in\mathbb R$;
  - diverge a $+\infty$ per $\alpha>1$ $\forall\beta\in\mathbb R$;
  - se $\alpha = 1$: converge per $\beta>1$, diverge a $+\infty$ per $\beta\le1$;
- $\displaystyle\int_{*>1}^{+\infty}\frac1{x^\alpha|\log(x)|^\beta}\,dx$:
  - converge per $\alpha>1$ $\forall\beta\in\mathbb R$;
  - diverge a $+\infty$ per $\alpha<1$ $\forall\beta\in\mathbb R$;
  - se $\alpha = 1$: converge per $\beta>1$, diverge a $+\infty$ per $\beta\le1$.

($*$ indica un estremo qualunque nell'intervallo indicato.)` },

{ t: "def", titolo: R`Equazione differenziale ordinaria (EDO)`, testo: R`
**Cosa sono?** Sono **equazioni** che legano una **FUNZIONE INCOGNITA** ad alcune (anche tutte) delle sue **derivate**.

Una **SOLUZIONE** è una funzione che risolve l'equazione. Più in generale, si può avere una famiglia di soluzioni (**INTEGRALE GENERALE**). La forma di una EDO è
$$\boxed{\ f\big(t,\ u(t),\ u'(t),\ u''(t),\ \dots,\ u^{(n)}(t)\big) = 0\ }$$
dove $t$ è la variabile ("tempo"), $u$ è la funzione incognita ("unknown") e $n\in\mathbb N$ è l'**ORDINE** della EDO. In particolare vedremo 1° e 2° ordine ($n = 1,2$).` },

{ t: "def", titolo: R`Problema di Cauchy (ai valori iniziali)`, testo: R`
Un **PROBLEMA AI VALORI INIZIALI** o **PROBLEMA DI CAUCHY** è della forma:
$$\begin{cases}f\big(t,u(t),u'(t),u''(t),\dots,u^{(n)}(t)\big) = 0 & \forall t\in I\quad\text{(EDO in } t \text{ e } u)\\ u(t_0),\ u'(t_0),\ u''(t_0),\ \dots,\ u^{(n-1)}(t_0)\ \text{assegnati} & t_0\in I\quad\text{(valori iniziali)}\end{cases}$$
dove $I\subseteq\mathbb R$ è un intervallo e $t_0\in I$ è fissato.

In generale per un problema di Cauchy (EDO + C.I.) ci chiediamo:
1. esiste una soluzione?
2. tale soluzione è unica?

Se la risposta a (1) e (2) è **sì**, allora diremo che il problema è **BEN POSTO**.` },

{ t: "es", titolo: R`$u(t) = e^{kt}$ risolve $u' = ku$, $u(0) = 1$`, testo: R`
Sia $u(t) = e^{kt}$ con $k\in\mathbb R$, $t\in\mathbb R$. Allora:
$$u'(t) = \frac d{dt}\big(e^{kt}\big) = ke^{kt} = k\,u(t)\qquad\forall t\in\mathbb R$$
e quindi $u'(t) = k\,u(t)$.

Osservo che $u(0) = e^{k\cdot0} = 1$, quindi ho trovato una soluzione al problema
$$\begin{cases}u'(t) = k\,u(t) & \forall t\in\mathbb R\\ u(0) = 1.\end{cases}$$` },

{ t: "teo", s: "omessa", titolo: R`EDO del primo ordine lineari (Cauchy–Lipschitz)`, testo: R`
Sia $\emptyset\neq I\subseteq\mathbb R$ intervallo aperto e $t_0\in I$, e $u_0\in\mathbb R$. Siano $a,b\in\mathcal C^0(I)$. Esiste ed è unica la soluzione $u\in\mathcal C^1(I)$ del problema di Cauchy
$$\begin{cases}u'(t) = a(t)\,u(t)+b(t) & \forall t\in I\\ u(t_0) = u_0\end{cases}$$
(se $b(t) = 0$ $\forall t\in I$, la EDO si dice **LINEARE OMOGENEA**). Tale soluzione è data da
$$\boxed{\ u(t) = e^{A(t)-A(t_0)}\left(u_0+\int_{t_0}^te^{-(A(s)-A(t_0))}\,b(s)\,ds\right)\ }$$
per ogni $t\in I$, dove $A\in\mathcal C^1(I)$ è una **qualunque** primitiva di $a$ su $I$ (cioè $A' = a$ su $I$).

**Dim.** Omessa, vedere fogli esercizi settimanali.` },

{ t: "oss", titolo: R`Formula senza $t_0$: integrale generale (vista solo con Barilari, 18/12)`, testo: R`
**Non è negli appunti del prof:** questa forma è stata vista solo nella lezione di esercizi con Barilari del 18/12/2026.

Se non c'è una condizione iniziale e si chiedono **tutte** le soluzioni (integrale generale) di $u'(t) = a(t)\,u(t)+b(t)$, si usa
$$\boxed{\ u(t) = e^{A(t)}\left(c+\int e^{-A(t)}\,b(t)\,dt\right),\qquad c\in\mathbb R\ }$$
con $A(t) = \int a(t)\,dt$ (una primitiva qualsiasi, senza costante). Si può anche scrivere
$$u(t) = \underbrace{c\,e^{A(t)}}_{\text{tutte le sol. dell'omogenea}}+\underbrace{e^{A(t)}\int e^{-A(t)}\,b(t)\,dt}_{\text{una soluzione particolare}}.$$

- **Problema di Cauchy** (c'è $u(t_0) = u_0$): va bene la formula del teorema sopra, con $t_0$. In alternativa si usa questa e poi si impone $u(t_0) = u_0$ per trovare $c$: il risultato è lo stesso. Gli svolgimenti ufficiali degli appelli usano la formula con $t_0$.
- **Integrale generale** (nessuna condizione iniziale): serve questa. È la formula con $t_0$ in cui $u_0$ diventa una costante libera $c$.

**Da dove viene (Barilari): variazione delle costanti.** Le soluzioni di $u' = a(t)u$ sono $c\,e^{A(t)}$. Si cerca $u_p(t) = c(t)\,e^{A(t)}$: sostituendo, i termini con $c(t)$ si cancellano e resta $c'(t)\,e^{A(t)} = b(t)$, quindi $c(t) = \int e^{-A(t)}b(t)\,dt$.

**Esempio (Barilari).** $u' = t\,u+t$: $a(t) = t$, $A(t) = \frac{t^2}2$, $\int e^{-t^2/2}\,t\,dt = -e^{-t^2/2}$, quindi
$$u(t) = e^{t^2/2}\left(c-e^{-t^2/2}\right) = -1+c\,e^{t^2/2},\qquad c\in\mathbb R.$$` },

{ t: "es", titolo: R`Formula risolutiva per $u' = ku$, $u(0) = 1$`, testo: R`
$$\begin{cases}u'(t) = k\,u(t) & \forall t\in\mathbb R\\ u(0) = 1\end{cases}$$
con $a(t) = k$, $b(t) = 0$, $t_0 = 0$, $u_0 = 1$. Siccome $a(t) = k\in\mathcal C^0(\mathbb R)$, posso prendere $A(t) = kt$ $\forall t\in\mathbb R$. Allora per il teorema sopra **la** soluzione è
$$u(t) = e^{kt-k\cdot0}\left(1+\int_0^te^{-(ks-k\cdot0)}\cdot0\,ds\right) = e^{kt}\cdot1 = e^{kt}\qquad\forall t\in\mathbb R.$$` },

{ t: "teo", s: "omessa", titolo: R`EDO del primo ordine a variabili separabili`, testo: R`
Siano $\emptyset\neq I,J\subseteq\mathbb R$ due intervalli aperti e siano $a\in\mathcal C^0(I)$ e $b\in\mathcal C^0(J)$. Dati $t_0\in I$ e $u_0\in J$, esistono due intervalli aperti $I_0\subseteq I$ e $J_0\subseteq J$ tali che $t_0\in I_0$ e $u_0\in J_0$ ed **esiste** una soluzione $u\in\mathcal C^0(I_0)$ del problema di Cauchy
$$(P)\ \begin{cases}u'(t) = a(t)\cdot b\big(u(t)\big) & \forall t\in I_0\\ u(t_0) = u_0.\end{cases}$$
- Se $b(u_0) = 0$, allora $u(t) = u_0$ $\forall t\in I_0$.
- Se $b(u_0)\neq0$, allora una soluzione di $(P)$ è
$$\boxed{\ u(t) = B^{-1}\left(B(u_0)+\int_{t_0}^ta(s)\,ds\right)\ }\qquad\forall t\in I_0,$$
dove $B\in\mathcal C^1(J_0)$ è una primitiva di $\frac1b$ (continua su $J_0$; negli appunti è scritto $\mathcal C^0(I_0)$).

Se $b\in\mathcal C^1(J)$, allora la soluzione è **unica**.

**Dim.** Omessa.` },

{ t: "es", titolo: R`$u' = t^2u$, $u(0) = 1$ (variabili separabili)`, testo: R`
$$(P)\ \begin{cases}u'(t) = t^2\,u(t) & \forall t\in\mathbb R\\ u(0) = 1.\end{cases}$$
Osservo che l'EDO è del 1° ordine a variabili separabili. Siccome $u(0) = 1$, avrò che $u(t)>0$ $\forall t\in I_0 = (-\varepsilon,\varepsilon)$, quindi posso dividere:
$$u'(t) = t^2\cdot u(t)\iff\frac{u'(t)}{u(t)} = t^2\iff\frac d{dt}\log\big(u(t)\big) = \frac d{dt}\left(\frac{t^3}3\right)$$
$$\iff\frac d{dt}\left(\log\big(u(t)\big)-\frac{t^3}3\right) = 0\ \text{su } I_0\iff\log\big(u(t)\big)-\frac{t^3}3 = c$$
$$\iff\log\big(u(t)\big) = \frac{t^3}3+c\iff u(t) = Ce^{t^3/3}\qquad\text{con } C\in\mathbb R,\ \forall t\in I_0.$$
Ho verificato la EDO: infatti
$$u'(t) = \frac d{dt}\big(Ce^{t^3/3}\big) = \underbrace{Ce^{t^3/3}}_{u(t)}\cdot t^2 = t^2\cdot u(t).$$
Rimane da imporre la C.I.:
$$1\overset{\text{C.I.}}= u(0) = Ce^{0^3/3} = C,$$
quindi $C = 1$. Ho trovato una soluzione
$$u(t) = e^{t^3/3}\qquad\forall t\in\mathbb R.$$
In questo caso $a(t) = t^2$ e $b(u) = u$ $\forall u\in J$, e quindi $B(u) = \int\frac1u\,du = \log u+\text{costante}$.

Osservare che in effetti questo è un altro modo per risolvere le EDO lineari **OMOGENEE**.` },

{ t: "oss", titolo: R`Separabili: il metodo di Barilari (lezione di esercizi del 18/12)`, testo: R`
**Non è negli appunti del prof:** questo modo di scrivere i conti è stato visto solo con Barilari il 18/12/2026. Il risultato è lo stesso del teorema sopra.

Barilari scrive la EDO come $u' = f(t)\,g(u)$ (è la $u' = a(t)\,b(u)$ del prof con altre lettere: attenzione, nelle lineari $b(t)$ è invece il termine noto). Scrive $u' = \frac{du}{dt}$, "separa" e integra:
$$\boxed{\ \int\frac{du}{g(u)} = \int f(t)\,dt+c\ }$$
È la stessa cosa di $B(u(t)) = A(t)+c$ con $B = \int\frac1b$, $A = \int a$. Poi impone la condizione iniziale per trovare $c$ e ricava $u(t)$.

Il calcolo è comodo, ma va fatto **dentro** i passi del teorema del prof:
1. **Prima le soluzioni costanti:** $u\equiv\bar u$ con $g(\bar u) = 0$ (per queste non si può dividere).
2. **Se $u_0$ è una di queste costanti**, la soluzione è $u(t) = u_0$ (primo punto del teorema), unica se $g\in\mathcal C^1$. Non si sostituisce nella formula separata.
3. Altrimenti si separa e si integra, **tenendo i moduli** nei logaritmi.
4. Si impone $u(t_0) = u_0$ e si scrive l'**intervallo massimale** (radici $\ge0$, argomenti dei log $>0$, denominatori $\neq0$).

**Esempio (Barilari, appello 29/06/2026).** $u' = \dfrac{2e^t}{4e^t+5}\sqrt{9-u}$, $u(0) = 8$. Costante: $u\equiv9$. Separando:
$$-2\sqrt{9-u} = \tfrac12\log(4e^t+5)+c,\qquad u(0) = 8\Rightarrow c = -2-\tfrac12\log9,$$
$$u(t) = 9-\left[1+\tfrac14\log\frac{9}{4e^t+5}\right]^2\qquad\text{per } t\le\log\frac{9e^4-5}4.$$` },

{ t: "att", titolo: R`Errori da evitare negli esercizi del 18/12 (separabili)`, testo: R`
Correzioni agli appunti della lezione di Barilari del 18/12/2026, confrontati con gli svolgimenti ufficiali.
- **29/06/2026:** da $9-u = X^2$ segue $u = 9-X^2$. Negli appunti c'è $9+X^2$, che è sbagliato. Manca anche la condizione $X\ge0$, che dà l'intervallo $t\le\log\frac{9e^4-5}4$.
- **07/09/2026, punto (ii)** ($u' = \frac{u^2-4}{t^2+1}$): $\int\frac{du}{u^2-4} = \frac14\log\left|\frac{u-2}{u+2}\right|$ **con il modulo**. Togliendolo si ottiene $\frac{u-2}{u+2} = Ce^{4\arctan t}$ con $C\neq0$ di **qualsiasi segno**, quindi $u = 2\,\dfrac{1+Ce^{4\arctan t}}{1-Ce^{4\arctan t}}$. Senza modulo si perdono le soluzioni con $-2<u<2$.
- **07/09/2026, punto (iii)** ($u(-2) = 2$): $2$ è una soluzione costante, quindi $u(t) = 2$ per ogni $t\in\mathbb R$. Sostituendo nella formula col logaritmo verrebbe $\log0$.` },

]});
