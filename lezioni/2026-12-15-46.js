L({ data: "2026-12-15", n: 46, titolo: "EDO del secondo ordine lineari a coefficienti costanti: omogenee, non omogenee, metodo per somiglianza", voci: [

{ t: "def", titolo: R`EDO del secondo ordine lineare omogenea a coefficienti costanti e polinomio caratteristico`, testo: R`
Vogliamo trovare **TUTTE** le soluzioni (**INTEGRALE GENERALE**) di
$$\boxed{\ a\cdot u''(t)+b\cdot u'(t)+c\cdot u(t) = 0\ }\qquad(\ast)_{\text{OMO}}$$
con $a,b,c\in\mathbb R$, $a\neq0$. Il secondo membro $=0$ è ciò che la rende **OMOGENEA**.

Per risolverla calcolo il **POLINOMIO CARATTERISTICO**
$$p(x) = a\,x^2+b\,x^1+c\,x^0 = \boxed{\ ax^2+bx+c\ }\qquad\text{con } x\in\mathbb R.$$
(I coefficienti di $u'', u', u$ diventano i coefficienti di $x^2, x^1, x^0$.)` },

{ t: "teo", s: "dim", diff: 2, titolo: R`Integrale generale della EDO omogenea del secondo ordine (3 casi)`, testo: R`
Sia $(\ast)$: $au''+bu'+cu = 0$ con $a,b,c\in\mathbb R$, $a\neq0$, e sia $p(x) = ax^2+bx+c$ il polinomio caratteristico. Distinguo 3 casi.

1. $p(x) = 0$ ha **2 soluzioni distinte** $\lambda_1\neq\lambda_2\in\mathbb R$. Allora l'integrale generale di $(\ast)$ è
$$\boxed{\ u(t) = k_1e^{\lambda_1t}+k_2e^{\lambda_2t}\ }\qquad t\in\mathbb R,$$
al variare di $k_1,k_2\in\mathbb R$.
2. $p(x) = 0$ ha un'**unica soluzione** $\lambda\in\mathbb R$ (con molteplicità 2). Allora l'integrale generale è
$$\boxed{\ u(t) = k_1e^{\lambda t}+k_2\,t\,e^{\lambda t}\ }\qquad t\in\mathbb R,$$
al variare di $k_1,k_2\in\mathbb R$.
3. $p(x) = 0$ **non** ha soluzioni in $\mathbb R$, cioè il discriminante è $\Delta = b^2-4ac<0$. Allora calcolo
$$\boxed{\ \alpha = -\frac b{2a}\ }\qquad\text{e}\qquad\boxed{\ \beta = \frac{\sqrt{|\Delta|}}{2a}\ }$$
e l'integrale generale di $(\ast)$ è
$$\boxed{\ u(t) = e^{\alpha t}\big(k_1\cos(\beta t)+k_2\sin(\beta t)\big)\ }\qquad\forall t\in\mathbb R,$$
al variare di $k_1,k_2\in\mathbb R$.

Le due funzioni moltiplicate per $k_1$ e $k_2$ ($u_1$ e $u_2$) si chiamano le due **soluzioni fondamentali** di $(\ast)$.`, dim: R`
Negli appunti si **verifica** che le funzioni indicate risolvono $(\ast)$ (che siano *tutte* le soluzioni non viene dimostrato).

**Caso 1.** $u(t) = e^{\lambda_1t}$, $u'(t) = \lambda_1e^{\lambda_1t}$, $u''(t) = \lambda_1^2e^{\lambda_1t}$, quindi
$$au''+bu'+cu = a\lambda_1^2e^{\lambda_1t}+b\lambda_1e^{\lambda_1t}+ce^{\lambda_1t} = e^{\lambda_1t}\big(a\lambda_1^2+b\lambda_1+c\big) = e^{\lambda_1t}\cdot p(\lambda_1) = 0\qquad\forall t\in\mathbb R.$$
Analogo per $\lambda_2$.

**Caso 2.** Dal caso sopra so che $e^{\lambda t}$ è soluzione. L'altra soluzione è $te^{\lambda t}$. Infatti
$$p(x) = a(x-\lambda)^2\ \leadsto\ p'(x) = 2a(x-\lambda),$$
quindi anche $p'(\lambda) = 0$. **Idea:** prendo $e^{\lambda t}$ e faccio $\dfrac d{d\lambda}e^{\lambda t} = te^{\lambda t}$.

Verifica: $u(t) = te^{\lambda t}$, $u'(t) = e^{\lambda t}+\lambda te^{\lambda t}$,
$$u''(t) = \lambda e^{\lambda t}+\lambda e^{\lambda t}+\lambda^2te^{\lambda t} = 2\lambda e^{\lambda t}+\lambda^2te^{\lambda t}$$
e allora
$$au''+bu'+cu = a\big(2\lambda e^{\lambda t}+\lambda^2te^{\lambda t}\big)+b\big(e^{\lambda t}+\lambda te^{\lambda t}\big)+cte^{\lambda t}$$
$$= e^{\lambda t}\Big(t\,\big(a\lambda^2+b\lambda+c\big)+\big(2a\lambda+b\big)\Big) = e^{\lambda t}\Big(t\,\underbrace{p(\lambda)}_{=0}+\underbrace{p'(\lambda)}_{=0}\Big) = 0\qquad\forall t\in\mathbb R.$$

**Caso 3.** Verificare che $u_1(t) = e^{\alpha t}\cos(\beta t)$ e $u_2(t) = e^{\alpha t}\sin(\beta t)$ risolvono la $(\ast)$: **lasciato per casa** (vedi l'esercizio qui sotto). $\blacksquare$` },

{ t: "es", s: "casa", diff: 2, titolo: R`Verificare che $e^{\alpha t}\cos(\beta t)$ e $e^{\alpha t}\sin(\beta t)$ risolvono la EDO omogenea`, testo: R`
**Esercizio.** Nel caso 3 ($\Delta = b^2-4ac<0$), con $\alpha = -\frac b{2a}$ e $\beta = \frac{\sqrt{|\Delta|}}{2a}$, verificare che
$$u_1(t) = e^{\alpha t}\cos(\beta t)\qquad\text{e}\qquad u_2(t) = e^{\alpha t}\sin(\beta t)$$
risolvono $au''+bu'+cu = 0$.`, dim: R`
(Soluzione aggiunta, non negli appunti.) Due identità utili: siccome $\alpha = -\frac b{2a}$,
$$2a\alpha+b = 0,$$
e siccome $\beta^2 = \frac{|\Delta|}{4a^2} = \frac{4ac-b^2}{4a^2}$,
$$a(\alpha^2-\beta^2)+b\alpha+c = \frac{b^2}{4a}-\frac{4ac-b^2}{4a}-\frac{b^2}{2a}+c = \frac{b^2-4ac+b^2-2b^2}{4a}+c = -c+c = 0.$$

**$u_1$.** $u_1' = e^{\alpha t}\big(\alpha\cos(\beta t)-\beta\sin(\beta t)\big)$, $u_1'' = e^{\alpha t}\big((\alpha^2-\beta^2)\cos(\beta t)-2\alpha\beta\sin(\beta t)\big)$, quindi
$$au_1''+bu_1'+cu_1 = e^{\alpha t}\Big(\big[a(\alpha^2-\beta^2)+b\alpha+c\big]\cos(\beta t)-\beta\big[2a\alpha+b\big]\sin(\beta t)\Big) = 0.$$

**$u_2$.** $u_2' = e^{\alpha t}\big(\alpha\sin(\beta t)+\beta\cos(\beta t)\big)$, $u_2'' = e^{\alpha t}\big((\alpha^2-\beta^2)\sin(\beta t)+2\alpha\beta\cos(\beta t)\big)$, quindi
$$au_2''+bu_2'+cu_2 = e^{\alpha t}\Big(\big[a(\alpha^2-\beta^2)+b\alpha+c\big]\sin(\beta t)+\beta\big[2a\alpha+b\big]\cos(\beta t)\Big) = 0.\qquad\blacksquare$$` },

{ t: "def", titolo: R`EDO del secondo ordine lineare non omogenea a coefficienti costanti`, testo: R`
Vogliamo ora risolvere
$$\boxed{\ a\,u''(t)+b\,u'(t)+c\,u(t) = f(t)\ },\qquad t\in I\qquad(\ast\ast)_{\text{NONO}}$$
con $a,b,c\in\mathbb R$, $a\neq0$, e $f\in\mathcal C^0(I)$. La funzione $f$ si chiama **FORZANTE**.` },

{ t: "prop", s: "dim", diff: 1, titolo: R`Differenza di due soluzioni della EDO non omogenea`, testo: R`
Siano $u_1$ e $u_2$ due soluzioni di $(\ast\ast)_{\text{NONO}}$. Allora $U = u_1-u_2$ risolve $(\ast)_{\text{OMO}}$.

**Conseguenza.** Se troviamo una **soluzione particolare** di $(\ast\ast)_{\text{NONO}}$, sia $u_p(t)$, allora l'integrale generale di $(\ast\ast)_{\text{NONO}}$ è
$$\boxed{\ u(t) = u_p(t)+\underbrace{\big(k_1u_1(t)+k_2u_2(t)\big)}_{\text{integrale gen. di } au''+bu'+cu = 0}\ }$$
con $u_1$ e $u_2$ le due soluzioni fondamentali di $(\ast)_{\text{OMO}}$.

**Problema:** come calcolare $u_p$ di $(\ast\ast)_{\text{NONO}}$? $\leadsto$ metodo per somiglianza.`, dim: R`
Infatti:
$$aU''+bU'+cU = a\big(u_1''-u_2''\big)+b\big(u_1'-u_2'\big)+c\big(u_1-u_2\big)$$
$$= \big(au_1''+bu_1'+cu_1\big)-\big(au_2''+bu_2'+cu_2\big)\overset{(\ast\ast)}= f(t)-f(t) = 0.\qquad\blacksquare$$` },

{ t: "oss", titolo: R`Metodo per somiglianza`, testo: R`
Supponiamo di voler risolvere
$$au''+bu'+cu = f(t)$$
con $f(t)$ della forma
$$f(t) = P(t)\cdot e^{\alpha t},\qquad P\ \text{polinomio di grado } m\in\mathbb N_0,\quad\alpha\in\mathbb R.$$
Allora cerchiamo una soluzione particolare della forma
$$\boxed{\ u_p(t) = Q(t)\cdot e^{\alpha t}\cdot t^r\ }$$
dove $Q$ è un **polinomio dello stesso grado** di $P(t)$ e $r\in\lbrace0,1,2\rbrace$ è la **MOLTEPLICITÀ** di $\alpha$ come soluzione di $p(x) = 0$ ($p$ = polinomio caratteristico), ovvero:
- $p(\alpha) = 0$ $\Longrightarrow$ $r\in\lbrace1,2\rbrace$ è la molteplicità della soluzione:
  - $p(x) = a(x-\alpha)(x-\beta)$ con $\alpha\neq\beta$ $\Longrightarrow$ $r = 1$;
  - $p(x) = a(x-\alpha)^2$ $\Longrightarrow$ $r = 2$;
- $p(\alpha)\neq0$ $\Longrightarrow$ $r = 0$.

(Negli appunti c'è scritto $r\in\lbrace1,1\rbrace$: è una svista, va letto $r\in\lbrace1,2\rbrace$. Qui $\beta$ indica l'altra radice di $p$, non il $\beta$ del caso 3 delle omogenee. Il metodo è dato senza dimostrazione.)` },

{ t: "oss", titolo: R`Soluzione particolare: la versione di Barilari (lezione di esercizi del 18/12)`, testo: R`
**Non è negli appunti del prof:** questa forma è stata vista solo con Barilari il 18/12/2026. È un caso particolare del metodo per somiglianza qui sopra.

Barilari scrive le costanti dell'omogenea come $c_1,c_2$ (il prof: $k_1,k_2$) e l'esponente della forzante come $\mu$ (il prof: $\alpha$). Per $au''+bu'+cu = e^{\mu t}$, dette $\lambda_1,\lambda_2$ le soluzioni di $ax^2+bx+c = 0$:
- $\mu\neq\lambda_1$, $\mu\neq\lambda_2$ $\Longrightarrow$ $u_p(t) = c\,e^{\mu t}$;
- $\mu = \lambda_1$, $\mu\neq\lambda_2$ $\Longrightarrow$ $u_p(t) = c\,t\,e^{\mu t}$;
- $\mu = \lambda_1 = \lambda_2$ $\Longrightarrow$ $u_p(t) = c\,t^2e^{\mu t}$.

Sono i casi $r = 0,1,2$ del prof. Struttura: tutte le soluzioni sono $S_E = u_p+S_H$ (particolare $+$ omogenea).

**Scorciatoia** (conseguenza della verifica del caso 1 dell'omogenea): se $p(\mu)\neq0$ allora $u_p = \dfrac{e^{\mu t}}{p(\mu)}$, perché per $u = Ce^{\mu t}$ si ha $au''+bu'+cu = C\,e^{\mu t}(a\mu^2+b\mu+c) = C\,e^{\mu t}p(\mu)$, quindi basta $C = \frac1{p(\mu)}$.

**Attenzione.**
- Con una **costante** $c$ funziona solo se la forzante è $e^{\mu t}$ senza polinomio davanti. Se c'è un polinomio serve $Q(t)$ dello stesso grado, come dice il prof. Esempio dall'appello 30/06/2025: $y''-y = t$ ha $\alpha = 0$ e $P(t) = t$; si cerca $u_p = At+B$ e si trova $u_p = -t$, mentre con $u_p = c$ non si arriva al risultato.
- Negli appunti del 18/12 manca il caso $\Delta<0$ dell'omogenea: vale quello del prof, $u = e^{\alpha t}\big(k_1\cos(\beta t)+k_2\sin(\beta t)\big)$.

**Esempio (Barilari, appello 09/02/2026).** $u''-2ku'+k^2u = e^{4t}$. Il polinomio caratteristico è $(x-k)^2$, quindi $u_{om} = c_1e^{kt}+c_2te^{kt}$.
- $k\neq4$: $u_p = \dfrac{e^{4t}}{(k-4)^2}$ (per $k = 1$: $u_p = \frac19e^{4t}$).
- $k = 4$: $\mu = 4$ è radice doppia, $u_p = c\,t^2e^{4t}$ con $c = \frac12$.` },

{ t: "es", titolo: R`Problema di Cauchy $u''-3u'+2u = e^t$, $u(0) = 0$, $u'(0) = 1$`, testo: R`
Risolvere
$$(P)\ \begin{cases}u''-3u'+2u = e^t & t\in\mathbb R\\ u(0) = 0\\ u'(0) = 1.\end{cases}$$

**Step 1.** Considero l'EDO omogenea associata: $u''-3u'+2u = 0$. Il polinomio caratteristico è
$$p(x) = x^2-3x+2 = (x-1)(x-2).$$
Ha due soluzioni $\lambda_1 = 1$ e $\lambda_2 = 2$. Quindi l'integrale generale della EDO omogenea associata è
$$u_0(t) = k_1e^t+k_2e^{2t}\qquad\forall t\in\mathbb R,$$
al variare di $k_1,k_2\in\mathbb R$.

**Step 2.** Cerco una soluzione particolare di $u''-3u'+2u = e^t$. Osservo che $f(t) = e^t = 1\cdot e^{1\cdot t}$. Cerco una soluzione particolare della forma
$$u_p(t) = c\cdot e^t\cdot t^1$$
con $r = 1$ perché $p(1) = 0$ con molteplicità 1 (qui $c$ è la costante incognita, non il coefficiente di $u$). Ora $u_p$ deve soddisfare la EDO:
$$u_p''-3u_p'+2u_p = e^t.\qquad(\star)$$
Ho che
$$u_p(t) = cte^t,\qquad u_p'(t) = ce^t+cte^t = ce^t(1+t),\qquad u_p''(t) = ce^t(1+t)+ce^t = ce^t(2+t)$$
e quindi
$$e^t\overset{(\star)}= u_p''-3u_p'+2u_p = ce^t(2+t)-3ce^t(1+t)+2cte^t = ce^t\big[2+t-3-3t+2t\big] = ce^t(-1) = -ce^t,$$
da cui $e^t = -ce^t$ $\forall t\in\mathbb R$. Per $t = 0$ trovo $1 = -c$, da cui $c = -1$. La soluzione particolare è
$$u_p(t) = (-1)\cdot e^t\cdot t = -te^t.$$

**Step 3.** L'integrale generale di $u''-3u'+2u = e^t$ è dato da
$$u(t) = u_p(t)+u_0(t) = -te^t+k_1e^t+k_2e^{2t}\qquad\forall t\in\mathbb R,$$
al variare di $k_1,k_2\in\mathbb R$.

**Step 4.** Impongo le C.I.:
$$u(0) = -0\cdot e^0+k_1e^0+k_2e^{2\cdot0} = k_1+k_2 = 0,$$
$$u'(t) = -e^t-te^t+k_1e^t+2k_2e^{2t},\qquad u'(0) = -1+k_1+2k_2 = 1,$$
da cui
$$\begin{cases}k_1+k_2 = 0\\ -1+k_1+2k_2 = 1\end{cases}\iff\begin{cases}k_1 = -k_2\\ -k_2+2k_2 = 2\end{cases}\iff\begin{cases}k_1 = -k_2 = -2\\ k_2 = 2.\end{cases}$$
Pertanto la (unica) soluzione di $(P)$ è
$$\boxed{\ u_\ast(t) = -te^t-2e^t+2e^{2t} = -(2+t)e^t+2e^{2t}\ }\qquad\forall t\in\mathbb R.$$` },

]});
