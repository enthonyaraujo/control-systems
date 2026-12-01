# Unidade 2 — Projeto de Controladores

## Projeto de controladores

```tikz
\begin{document}
\begin{tikzpicture}
\node[draw,circle,minimum size=7mm,inner sep=0pt] (sum) at (1.4,0) {};
\draw[->] (0,0) node[left] {$R(s)$} -- (sum.west);
\node[font=\scriptsize] at (.97,.19) {$+$};
\node[font=\scriptsize] at (1.12,-.45) {$-$};
\node[draw,minimum width=16mm,minimum height=10mm] (b0) at (3.6,0) {$ G(s) $};
\draw[->] (sum) -- (b0);
\draw[->] (b0) -- (6.0,0) node[right] {$Y(s)$};
\fill (5.35,0) circle (1.4pt);
\draw[->] (5.35,0) -- (5.35,-1.4) -| (sum.south);
\end{tikzpicture}
\end{document}
```

```tikz
\begin{document}
\begin{tikzpicture}
\node[draw,circle,minimum size=7mm,inner sep=0pt] (sum) at (1.4,0) {};
\draw[->] (0,0) node[left] {$R(s)$} -- (sum.west);
\node[font=\scriptsize] at (.97,.19) {$+$};
\node[font=\scriptsize] at (1.12,-.45) {$-$};
\node[draw,minimum width=16mm,minimum height=10mm] (b0) at (2.9,0) {$ G_c(s) $};
\draw[->] (sum) -- (b0);
\node[draw,minimum width=16mm,minimum height=10mm] (b1) at (5.0,0) {$ G(s) $};
\draw[->] (b0) -- (b1);
\draw[->] (b1) -- (7.0,0) node[right] {$Y(s)$};
\fill (6.35,0) circle (1.4pt);
\draw[->] (6.35,0) -- (6.35,-1.4) -| (sum.south);
\end{tikzpicture}
\end{document}
```

- Controlador $G_c(s)$: dispositivo físico ou algoritmo que modifica a dinâmica da malha fechada pela atuação de seus parâmetros.

**Exemplo:** motor elétrico CC. As funções de transferência usuais são $\Theta(s)/E_a(s)$ (posição angular) e $\Omega(s)/E_a(s)$ (velocidade angular). Um encoder pode medir posição e permitir estimar velocidade.

Projetar um controlador significa modificar a resposta de um sistema de modo que sua saída atenda a determinadas especificações:

1. Estabilidade interna da malha fechada.
2. Desempenho: sobressinal ($M_p$), tempo de acomodação ($t_s$, faixa de 2% ou 5%) e tempo de subida.
3. Erro em regime permanente.

**Convenções adotadas nesta unidade:** sistemas LTI contínuos, condições iniciais nulas, realimentação negativa unitária nos exercícios, salvo indicação contrária. Em série, $L(s)=G_c(s)G(s)$, $T(s)=L(s)/(1+L(s))$ e $E(s)=R(s)/(1+L(s))$. O teorema do valor final só é aplicável quando os polos de $sE(s)$ estão no semiplano esquerdo aberto. Para um degrau, $M_p$ e a faixa de acomodação são medidos em relação ao valor final da saída.

Para uma resposta padrão de segunda ordem subamortecida sem zeros:

$$M_p(\%)=100e^{-\pi\zeta/\sqrt{1-\zeta^2}},\qquad t_s(2\%)\approx\frac{4}{\zeta\omega_n},\qquad t_s(5\%)\approx\frac{3}{\zeta\omega_n}$$

$$\zeta=\frac{-\ln(M_p/100)}{\sqrt{\pi^2+\ln^2(M_p/100)}}$$

Esses tempos são aproximações; para sistemas de ordem superior ou com zeros relevantes, a localização dos polos não garante o desempenho temporal. Deve-se verificar a resposta completa. Nos exercícios revisados, as verificações numéricas utilizam o modelo contínuo ideal, sem saturação.

**Em série:**

```tikz
\begin{document}
\begin{tikzpicture}
\node[draw,circle,minimum size=7mm,inner sep=0pt] (sum) at (1.4,0) {};
\draw[->] (0,0) node[left] {$R(s)$} -- (sum.west);
\node[font=\scriptsize] at (.97,.19) {$+$};
\node[font=\scriptsize] at (1.12,-.45) {$-$};
\node[draw,minimum width=16mm,minimum height=10mm] (b0) at (2.9,0) {$ G_c(s) $};
\draw[->] (sum) -- (b0);
\node[draw,minimum width=16mm,minimum height=10mm] (b1) at (5.0,0) {$ G(s) $};
\draw[->] (b0) -- (b1);
\draw[->] (b1) -- (7.0,0) node[right] {$Y(s)$};
\fill (6.35,0) circle (1.4pt);
\draw[->] (6.35,0) -- (6.35,-1.4) -| (sum.south);
\end{tikzpicture}
\end{document}
```

**Por retroalimentação:**

```tikz
\begin{document}
\begin{tikzpicture}
\node[draw,circle,minimum size=7mm,inner sep=0pt] (sum) at (1.4,0) {};
\draw[->] (0,0) node[left] {$R(s)$} -- (sum.west);
\node[font=\scriptsize] at (.97,.19) {$+$};
\node[font=\scriptsize] at (1.12,-.45) {$-$};
\node[draw,minimum width=16mm,minimum height=10mm] (b0) at (3.6,0) {$ G(s) $};
\draw[->] (sum) -- (b0);
\draw[->] (b0) -- (6.0,0) node[right] {$Y(s)$};
\fill (5.35,0) circle (1.4pt);
\node[draw,minimum width=16mm,minimum height=9mm] (fb) at (3.6,-1.5) {$G_c(s)$};
\draw[->] (5.35,0) |- (fb.east);
\draw[->] (fb.west) -| (sum.south);
\end{tikzpicture}
\end{document}
```

## Controlador por avanço de fase

A compensação por avanço de fase introduz fase positiva, podendo aumentar a margem de fase, melhorar o amortecimento e acelerar a resposta. A redução do sobressinal não é garantida sem verificar a malha fechada.

O controlador por avanço de fase é dado pela seguinte FT:

$$G_c(s)=K\frac{s+z}{s+p},\qquad K>0,\quad 0<z<p$$

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-5,0) -- (0.9,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.7) -- (0,1.2) node[above] {$\mathrm{Im}$};
\draw[red!75!black,thick] (-4,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-4,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-4,0) {$ -p $};
\draw[teal!70!black,thick,fill=white] (-1.5,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-1.5,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

**Implementação analógica:** o circuito eletrônico de implementação é dado por:

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (.4,.28) -- (.4,1.05) (2.55,.28) -- (2.55,1.05);
\draw (0.4,1.05) -- (1.3949999999999998,1.05) (1.555,1.05) -- (2.55,1.05);\draw[thick] (1.3949999999999998,0.8500000000000001) -- (1.3949999999999998,1.25) (1.555,0.8500000000000001) -- (1.555,1.25);\node[above=3pt] at (1.4749999999999999,1.25) {$ C_1 $};
\fill (.4,.28) circle (1.3pt);\fill (2.55,.28) circle (1.3pt);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (3.130,1.750) -- (3.272,1.865) -- (3.415,1.635) -- (3.558,1.865) -- (3.700,1.635) -- (3.843,1.865) -- (3.985,1.635) -- (4.128,1.865) -- (4.270,1.750) -- (4.650,1.750);\node[above=3pt] at (3.7,1.87) {$ R_2 $};
\draw (2.75,1.75) -- (2.75,2.6) (4.65,1.75) -- (4.65,2.6);
\draw (2.75,2.6) -- (3.62,2.6) (3.7800000000000002,2.6) -- (4.65,2.6);\draw[thick] (3.62,2.4) -- (3.62,2.8000000000000003) (3.7800000000000002,2.4) -- (3.7800000000000002,2.8000000000000003);\node[above=3pt] at (3.7,2.8000000000000003) {$ C_2 $};
\fill (2.75,1.75) circle (1.3pt);\fill (4.65,1.75) circle (1.3pt);
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

1º estágio:

$$\frac{V_{\text{saída}}}{V_{\text{entrada}}}=-\frac{Z_2}{Z_1}$$

2º estágio:

$$\frac{V_{\text{saída}}}{V_{\text{entrada}}}=-\frac{R}{R}=-1$$

$$Z_1=\frac{R_1\frac{1}{sC_1}}{R_1+\frac{1}{sC_1}}=\frac{R_1}{sC_1}\frac{sC_1}{1+sR_1C_1}=\frac{R_1}{sR_1C_1+1}$$

$$Z_2=\frac{R_2}{sR_2C_2+1}$$

$$\frac{V_{\text{saída}}}{V_{\text{entrada}}}=-\frac{\frac{R_2}{sR_2C_2+1}}{\frac{R_1}{sR_1C_1+1}}=-\frac{R_2}{sR_2C_2+1}\frac{sR_1C_1+1}{R_1}$$

$$=-\frac{sR_1R_2C_1+R_2}{sR_1R_2C_2+R_1}$$

$$\frac{V_{out}}{V_{in}}=-\left(\frac{sR_1R_2C_1+R_2}{sR_1R_2C_2+R_1}\right)(-1)$$

$$\frac{V_{out}}{V_{in}}=\frac{R_2}{R_1}\left(\frac{sR_1C_1+1}{sR_2C_2+1}\right)$$

$$\frac{V_{out}}{V_{in}}=\frac{R_2}{R_1}\left(\frac{R_1C_1(s+1/R_1C_1)}{R_2C_2(s+1/R_2C_2)}\right)$$

$$\frac{V_{out}}{V_{in}}=\frac{C_1}{C_2}\left(\frac{s+\frac{1}{R_1C_1}}{s+\frac{1}{R_2C_2}}\right)$$

$$K=\frac{C_1}{C_2},\qquad z=\frac{1}{R_1C_1},\qquad p=\frac{1}{R_2C_2}$$

Para avanço, $R_1C_1>R_2C_2$. A análise supõe amplificadores operacionais ideais.

### Exemplo: servomecanismo composto por um motor de corrente contínua

Considere um servomecanismo composto por um motor de corrente contínua, dado pela seguinte função de transferência:

$$\frac{\theta(s)}{E_a(s)}=\frac{5}{s(s+1)}$$

**Solução:** análise do sistema sem controlador.

A função de transferência do sistema sem controlador é dada por:

$$T(s)=\frac{G(s)}{1+G(s)H(s)}$$

$$T(s)=\frac{5}{s^2+s+5}$$

$$\boxed{T(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}}$$

Comparando as duas equações:

$$\omega_n^2=5\Rightarrow\boxed{\omega_n=\sqrt5\ \mathrm{rad/s}}$$

(frequência natural não amortecida).

$$2\zeta\omega_n=1\Rightarrow\zeta=\frac{1}{2\sqrt5}$$

(razão de amortecimento, adimensional).

Segundo o critério de 2%:

$$t_s\approx\frac{4}{\zeta\omega_n}=\frac{4}{1/2}=8\ \text{segundos}$$

**Erro em regime permanente:**

$$e(\infty)=\lim_{s\to0}sE(s)=\lim_{s\to0}s\left(\frac{1}{1+G(s)}\right)R(s)$$

$$e(\infty)=\lim_{s\to0}\frac{s(s+1)}{s(s+1)+5}=0$$

O percentual de overshoot:

$$M_p(\%)=\left[e^{-\zeta\pi/\sqrt{1-\zeta^2}}\right]\times100$$

$$M_p=48{,}6\%,\quad T_p=\frac{\pi}{\omega_d}\approx1{,}44\ \text{s},\quad T_r=\frac{\pi-\arccos\zeta}{\omega_d}\approx0{,}82\ \text{s}$$

Aqui $T_r$ é o tempo de subida de 0% a 100% na primeira passagem; $t_s$ real (2%) é aproximadamente 7,56 s. O gráfico marca a estimativa de 8 s.

```tikz
\begin{document}
\begin{tikzpicture}[x=0.800cm,y=3cm]
\draw[->] (0,0) -- (10.600000000000001,0) node[right] {$t$ (s)};
\draw[->] (0,0) -- (0,1.679461017723278) node[above] {$y(t)$};
\draw[dashed,gray] (0,1) node[left] {$1$} -- (10,1);
\draw[blue!70!black,thick] plot coordinates {(0.0000,0.0000) (0.0559,0.0076) (0.1117,0.0299) (0.1676,0.0657) (0.2235,0.1137) (0.2793,0.1725) (0.3352,0.2407) (0.3911,0.3166) (0.4469,0.3988) (0.5028,0.4857) (0.5587,0.5756) (0.6145,0.6671) (0.6704,0.7586) (0.7263,0.8488) (0.7821,0.9364) (0.8380,1.0203) (0.8939,1.0992) (0.9497,1.1724) (1.0056,1.2390) (1.0615,1.2983) (1.1173,1.3499) (1.1732,1.3934) (1.2291,1.4285) (1.2849,1.4553) (1.3408,1.4737) (1.3966,1.4839) (1.4525,1.4862) (1.5084,1.4811) (1.5642,1.4689) (1.6201,1.4503) (1.6760,1.4258) (1.7318,1.3963) (1.7877,1.3623) (1.8436,1.3247) (1.8994,1.2842) (1.9553,1.2416) (2.0112,1.1977) (2.0670,1.1531) (2.1229,1.1087) (2.1788,1.0650) (2.2346,1.0227) (2.2905,0.9823) (2.3464,0.9445) (2.4022,0.9095) (2.4581,0.8778) (2.5140,0.8496) (2.5698,0.8253) (2.6257,0.8050) (2.6816,0.7887) (2.7374,0.7765) (2.7933,0.7683) (2.8492,0.7641) (2.9050,0.7637) (2.9609,0.7669) (3.0168,0.7735) (3.0726,0.7831) (3.1285,0.7955) (3.1844,0.8104) (3.2402,0.8273) (3.2961,0.8459) (3.3520,0.8658) (3.4078,0.8867) (3.4637,0.9081) (3.5196,0.9298) (3.5754,0.9514) (3.6313,0.9725) (3.6872,0.9929) (3.7430,1.0123) (3.7989,1.0305) (3.8547,1.0472) (3.9106,1.0623) (3.9665,1.0756) (4.0223,1.0871) (4.0782,1.0966) (4.1341,1.1041) (4.1899,1.1097) (4.2458,1.1133) (4.3017,1.1149) (4.3575,1.1148) (4.4134,1.1129) (4.4693,1.1094) (4.5251,1.1044) (4.5810,1.0981) (4.6369,1.0907) (4.6927,1.0823) (4.7486,1.0731) (4.8045,1.0633) (4.8603,1.0531) (4.9162,1.0426) (4.9721,1.0321) (5.0279,1.0216) (5.0838,1.0114) (5.1397,1.0015) (5.1955,0.9922) (5.2514,0.9835) (5.3073,0.9755) (5.3631,0.9683) (5.4190,0.9620) (5.4749,0.9567) (5.5307,0.9522) (5.5866,0.9487) (5.6425,0.9462) (5.6983,0.9447) (5.7542,0.9440) (5.8101,0.9443) (5.8659,0.9454) (5.9218,0.9472) (5.9777,0.9498) (6.0335,0.9530) (6.0894,0.9567) (6.1453,0.9608) (6.2011,0.9654) (6.2570,0.9702) (6.3128,0.9752) (6.3687,0.9803) (6.4246,0.9854) (6.4804,0.9905) (6.5363,0.9954) (6.5922,1.0002) (6.6480,1.0047) (6.7039,1.0088) (6.7598,1.0126) (6.8156,1.0160) (6.8715,1.0190) (6.9274,1.0215) (6.9832,1.0236) (7.0391,1.0252) (7.0950,1.0263) (7.1508,1.0270) (7.2067,1.0272) (7.2626,1.0270) (7.3184,1.0264) (7.3743,1.0254) (7.4302,1.0241) (7.4860,1.0225) (7.5419,1.0207) (7.5978,1.0186) (7.6536,1.0164) (7.7095,1.0140) (7.7654,1.0116) (7.8212,1.0091) (7.8771,1.0066) (7.9330,1.0041) (7.9888,1.0018) (8.0447,0.9995) (8.1006,0.9973) (8.1564,0.9953) (8.2123,0.9935) (8.2682,0.9919) (8.3240,0.9905) (8.3799,0.9893) (8.4358,0.9883) (8.4916,0.9876) (8.5475,0.9871) (8.6034,0.9868) (8.6592,0.9868) (8.7151,0.9869) (8.7709,0.9872) (8.8268,0.9877) (8.8827,0.9884) (8.9385,0.9892) (8.9944,0.9901) (9.0503,0.9911) (9.1061,0.9923) (9.1620,0.9934) (9.2179,0.9946) (9.2737,0.9958) (9.3296,0.9970) (9.3855,0.9982) (9.4413,0.9994) (9.4972,1.0005) (9.5531,1.0015) (9.6089,1.0025) (9.6648,1.0033) (9.7207,1.0041) (9.7765,1.0047) (9.8324,1.0053) (9.8883,1.0057) (9.9441,1.0061) (10.0000,1.0063)};
\draw[dashed,gray] (1.4414615682913356,0) node[below] {$T_p$} -- (1.4414615682913356,1.486396675070711);
\draw[dashed,gray] (0.8242034311692071,0) node[below] {$T_r$} -- (0.8242034311692071,1);
\draw[<->] (1.8914615682913356,1) -- (1.8914615682913356,1.486396675070711) node[midway,right] {$M_p$};
\draw[dashed,gray] (0,1.02) -- (10,1.02) (0,.98) -- (10,.98);
\draw[dashed,gray] (8,0) node[below] {$T_s$} -- (8,1.12);
\end{tikzpicture}
\end{document}
```

Tipo 1, $R(s)=1/s$, $e(\infty)=0$.

- $t_s(2\%)=8\,s$ ✗
- $M_p(\%)=48{,}6\%$ ✗
- $e(\infty)=0$ ✓

Projetando um controlador por avanço de fase com os seguintes critérios:

- $t_s=2\,s$.
- $M_p=16\%$.
- $e(\infty)=$ nulo.

Considerando um sistema em malha com controlador, o tempo de acomodação será:

$$t_s\approx\frac{4}{\zeta\omega_n}\Rightarrow\zeta\omega_n=\frac42=2$$

Para $M_p=16\%$, $\zeta\approx0{,}504$, arredondado para $0{,}5$ no projeto geométrico original:

$$\omega_n\approx\frac{2}{0{,}5}=4\ \text{rad/s}$$

Os polos dominantes do sistema do controlador são dados por:

$$s=-\zeta\omega_n\pm\omega_n\sqrt{1-\zeta^2}\,j=-2\pm4\sqrt{1-1/4}\,j$$

$$s=-2\pm4\sqrt{3\times\frac14}\,j$$

$$s=-2\pm\frac{4\sqrt3}{2}\,j$$

$$\boxed{s=-2\pm2\sqrt3\,j}$$

**Lugar geométrico das raízes (LGR):**

1. Condição de fase: $\angle G_{ma}(s)=(2k+1)180^\circ$, $k\in\mathbb Z$, para ganho real positivo.
2. Condição de módulo: $|G_{ma}(s)|=1$. Se $G_{ma}(s)=KF(s)$, então $K=1/|F(s)|$.

Controlador por avanço de fase:

$$G_c=K\frac{s+z}{s+p}$$

A FT do sistema com controlador é dada por:

$$G_{ma}=G(s)G_c(s)$$

$$G_{ma}=\frac{K(s+z)}{s+p}\frac{5}{s(s+1)}=\frac{5K(s+z)}{s(s+1)(s+p)}$$

Escolhe-se o zero em $-z=-2$. O diagrama a seguir mostra os vetores de fase no polo desejado (não o traçado completo do LGR):

```tikz
\begin{document}
\begin{tikzpicture}[x=1.176cm,y=1.176cm]
\draw[->] (-6.3,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,4.3) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-2,0) -- (-2,3.4641016151377544) -- (0,3.4641016151377544);
\fill[blue!70!black] (-2,3.4641016151377544) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2,3.4641016151377544) {$ -2+j3{,}46 $};
\draw[red!75!black] (-5.6,0) -- (-2,3.4641016151377544);
\draw[red!75!black] (-1,0) -- (-2,3.4641016151377544);
\draw[red!75!black] (0,0) -- (-2,3.4641016151377544);
\draw[teal!70!black] (-2,0) -- (-2,3.4641016151377544);
\draw[red!75!black,thick] (-5.6,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-5.6,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-5.6,0) {$ -p $};
\draw[red!75!black,thick] (-1,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-1,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-1,0) {$ -1 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-2,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-2,0) {$ -z=-2 $};
\end{tikzpicture}
\end{document}
```

$$\angle(s+z)-\angle s-\angle(s+1)-\angle(s+p)\equiv180^\circ\pmod{360^\circ}$$

$$\theta_z=90^\circ,\quad\theta_{p0}=120^\circ,\quad\theta_{p1}=180^\circ-\arctan(2\sqrt3)\approx106{,}10^\circ$$

$$\theta_p=90^\circ-120^\circ-106{,}10^\circ+180^\circ\approx43{,}90^\circ$$

$$\arctan\left(\frac{2\sqrt3}{p-2}\right)=\theta_p\Rightarrow\boxed{p=5{,}6}$$

Utilizando a condição de módulo:

$$K=\left.\frac{|s|\,|s+1|\,|s+5{,}6|}{5|s+2|}\right|_{s=-2+2\sqrt3j}=4{,}16$$

$$\boxed{G_c(s)=4{,}16\frac{s+2}{s+5{,}6}}$$

Verificação pela equação característica:

$$\Delta(s)=s(s+1)(s+5{,}6)+20{,}8(s+2)=(s+2{,}6)(s^2+4s+16)$$

O par desejado é obtido, mas o terceiro polo em $-2{,}6$ não está suficientemente afastado e o zero também influencia a resposta. A resposta completa ao degrau apresenta $M_p\approx27{,}4\%$, $t_s(2\%)\approx2{,}05\,\mathrm{s}$ e erro final nulo. Portanto, o projeto original **não atende** ao sobressinal de 16%.

**Alternativa revisada (se as metas forem limites máximos):** por ajuste numérico dos parâmetros mantendo a estrutura de avanço, $G_c(s)=26\,(s+2{,}8)/(s+56)$. A validação temporal é apresentada ao final da unidade. Se forem exigidas igualdades exatas, será necessário ajustar especificamente essas metas, em vez de interpretar os valores como limites.

## Controlador por atraso de fase

O controlador por atraso de fase é indicado quando se deseja melhorar o erro em regime permanente com pequena alteração da dinâmica na faixa dos polos originalmente dominantes. Pode introduzir uma cauda lenta na resposta.

$$\boxed{G_c(s)=K\frac{s+z}{s+p},\qquad K>0,\quad 0<p<z}$$

Representado no plano complexo $s$, temos:

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-5,0) -- (0.9,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.7) -- (0,1.2) node[above] {$\mathrm{Im}$};
\draw[red!75!black,thick] (-1.4,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-1.4,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-1.4,0) {$ -p $};
\draw[teal!70!black,thick,fill=white] (-4,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-4,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

**Observação:** o polo do controlador deve estar localizado mais próximo da origem, quando comparado ao zero.

**Implementação analógica:** o controlador por atraso de fase pode ser implementado pelo seguinte circuito:

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (.4,.28) -- (.4,1.05) (2.55,.28) -- (2.55,1.05);
\draw (0.4,1.05) -- (1.3949999999999998,1.05) (1.555,1.05) -- (2.55,1.05);\draw[thick] (1.3949999999999998,0.8500000000000001) -- (1.3949999999999998,1.25) (1.555,0.8500000000000001) -- (1.555,1.25);\node[above=3pt] at (1.4749999999999999,1.25) {$ C_1 $};
\fill (.4,.28) circle (1.3pt);\fill (2.55,.28) circle (1.3pt);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (3.130,1.750) -- (3.272,1.865) -- (3.415,1.635) -- (3.558,1.865) -- (3.700,1.635) -- (3.843,1.865) -- (3.985,1.635) -- (4.128,1.865) -- (4.270,1.750) -- (4.650,1.750);\node[above=3pt] at (3.7,1.87) {$ R_2 $};
\draw (2.75,1.75) -- (2.75,2.6) (4.65,1.75) -- (4.65,2.6);
\draw (2.75,2.6) -- (3.62,2.6) (3.7800000000000002,2.6) -- (4.65,2.6);\draw[thick] (3.62,2.4) -- (3.62,2.8000000000000003) (3.7800000000000002,2.4) -- (3.7800000000000002,2.8000000000000003);\node[above=3pt] at (3.7,2.8000000000000003) {$ C_2 $};
\fill (2.75,1.75) circle (1.3pt);\fill (4.65,1.75) circle (1.3pt);
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

A função de transferência do circuito é dada por:

$$\frac{V_{out}}{V_{in}}=\frac{C_1}{C_2}\left(\frac{s+1/(R_1C_1)}{s+1/(R_2C_2)}\right)$$

$$K=\frac{C_1}{C_2},\qquad z=\frac{1}{R_1C_1},\qquad p=\frac{1}{R_2C_2}$$

- $R_1C_1<R_2C_2$: controlador por **atraso** de fase ($z>p$).
- $R_1C_1>R_2C_2$: controlador por **avanço** de fase ($z<p$).

Atraso e avanço não são idênticos a PI e PD: ambos possuem polo e zero finitos; PI tem polo na origem e PD ideal não possui polo finito.

### Exemplo: redução do erro em regime permanente

Considere o sistema dado pela FT:

$$G(s)=\frac{1}{(s+0{,}5)(s+2)}$$

Considerando um degrau unitário na entrada, o erro em regime permanente é dado por:

$$e(\infty)=\lim_{s\to0}sE(s)$$

$$e(\infty)=\lim_{s\to0}s\left(\frac{1}{1+G(s)}\right)R(s)$$

$$e(\infty)=\lim_{s\to0}s\left(\frac{1}{1+\frac{1}{(s+0{,}5)(s+2)}}\right)\frac{1}{s}$$

$$e(\infty)=\frac{1}{1+1/1}=\frac12=50\%$$

```tikz
\begin{document}
\begin{tikzpicture}[x=1.143cm,y=3cm]
\draw[->] (0,0) -- (7.42,0) node[right] {$t$ (s)};
\draw[->] (0,0) -- (0,1.15) node[above] {$y(t)$};
\draw[dashed,gray] (0,1) node[left] {$1$} -- (7,1);
\draw[blue!70!black,thick] plot coordinates {(0.0000,0.0000) (0.0391,0.0007) (0.0782,0.0029) (0.1173,0.0062) (0.1564,0.0107) (0.1955,0.0162) (0.2346,0.0226) (0.2737,0.0298) (0.3128,0.0377) (0.3520,0.0462) (0.3911,0.0553) (0.4302,0.0648) (0.4693,0.0747) (0.5084,0.0848) (0.5475,0.0953) (0.5866,0.1060) (0.6257,0.1168) (0.6648,0.1277) (0.7039,0.1387) (0.7430,0.1497) (0.7821,0.1607) (0.8212,0.1717) (0.8603,0.1826) (0.8994,0.1934) (0.9385,0.2041) (0.9777,0.2147) (1.0168,0.2251) (1.0559,0.2354) (1.0950,0.2454) (1.1341,0.2553) (1.1732,0.2649) (1.2123,0.2744) (1.2514,0.2836) (1.2905,0.2926) (1.3296,0.3014) (1.3687,0.3099) (1.4078,0.3182) (1.4469,0.3262) (1.4860,0.3340) (1.5251,0.3416) (1.5642,0.3489) (1.6034,0.3560) (1.6425,0.3628) (1.6816,0.3694) (1.7207,0.3758) (1.7598,0.3819) (1.7989,0.3878) (1.8380,0.3935) (1.8771,0.3989) (1.9162,0.4042) (1.9553,0.4092) (1.9944,0.4141) (2.0335,0.4187) (2.0726,0.4231) (2.1117,0.4274) (2.1508,0.4315) (2.1899,0.4353) (2.2291,0.4391) (2.2682,0.4426) (2.3073,0.4460) (2.3464,0.4492) (2.3855,0.4523) (2.4246,0.4552) (2.4637,0.4580) (2.5028,0.4606) (2.5419,0.4631) (2.5810,0.4655) (2.6201,0.4678) (2.6592,0.4699) (2.6983,0.4720) (2.7374,0.4739) (2.7765,0.4757) (2.8156,0.4775) (2.8547,0.4791) (2.8939,0.4806) (2.9330,0.4821) (2.9721,0.4834) (3.0112,0.4847) (3.0503,0.4860) (3.0894,0.4871) (3.1285,0.4882) (3.1676,0.4892) (3.2067,0.4901) (3.2458,0.4910) (3.2849,0.4918) (3.3240,0.4926) (3.3631,0.4933) (3.4022,0.4940) (3.4413,0.4946) (3.4804,0.4952) (3.5196,0.4958) (3.5587,0.4963) (3.5978,0.4968) (3.6369,0.4972) (3.6760,0.4976) (3.7151,0.4980) (3.7542,0.4983) (3.7933,0.4986) (3.8324,0.4989) (3.8715,0.4992) (3.9106,0.4995) (3.9497,0.4997) (3.9888,0.4999) (4.0279,0.5001) (4.0670,0.5002) (4.1061,0.5004) (4.1453,0.5005) (4.1844,0.5006) (4.2235,0.5008) (4.2626,0.5008) (4.3017,0.5009) (4.3408,0.5010) (4.3799,0.5011) (4.4190,0.5011) (4.4581,0.5012) (4.4972,0.5012) (4.5363,0.5012) (4.5754,0.5013) (4.6145,0.5013) (4.6536,0.5013) (4.6927,0.5013) (4.7318,0.5013) (4.7709,0.5013) (4.8101,0.5013) (4.8492,0.5013) (4.8883,0.5013) (4.9274,0.5013) (4.9665,0.5013) (5.0056,0.5013) (5.0447,0.5012) (5.0838,0.5012) (5.1229,0.5012) (5.1620,0.5012) (5.2011,0.5011) (5.2402,0.5011) (5.2793,0.5011) (5.3184,0.5011) (5.3575,0.5010) (5.3966,0.5010) (5.4358,0.5010) (5.4749,0.5009) (5.5140,0.5009) (5.5531,0.5009) (5.5922,0.5009) (5.6313,0.5008) (5.6704,0.5008) (5.7095,0.5008) (5.7486,0.5007) (5.7877,0.5007) (5.8268,0.5007) (5.8659,0.5007) (5.9050,0.5006) (5.9441,0.5006) (5.9832,0.5006) (6.0223,0.5006) (6.0615,0.5005) (6.1006,0.5005) (6.1397,0.5005) (6.1788,0.5005) (6.2179,0.5004) (6.2570,0.5004) (6.2961,0.5004) (6.3352,0.5004) (6.3743,0.5004) (6.4134,0.5004) (6.4525,0.5003) (6.4916,0.5003) (6.5307,0.5003) (6.5698,0.5003) (6.6089,0.5003) (6.6480,0.5003) (6.6872,0.5002) (6.7263,0.5002) (6.7654,0.5002) (6.8045,0.5002) (6.8436,0.5002) (6.8827,0.5002) (6.9218,0.5002) (6.9609,0.5002) (7.0000,0.5002)};
\draw[dashed,gray] (0,0.5) node[left] {$0{,}5$} -- (7,0.5);
\draw[<->] (6.16,0.5) -- (6.16,1) node[midway,left] {$e(\infty)=50\%$};
\end{tikzpicture}
\end{document}
```

Com base nessas informações, projete um controlador por atraso de fase de modo a reduzir o erro em regime permanente em 10 vezes sem alterar de forma significativa a resposta transitória do sistema.

A função de transferência do sistema de malha aberta é dada por:

$$G_c=K\frac{s+z}{s+p},\qquad G(s)=\frac{1}{(s+0{,}5)(s+2)}$$

$$G_{ma}(s)=G_c(s)G(s)=\frac{K(s+z)}{(s+p)(s+0{,}5)(s+2)}$$

$$e(\infty)=\lim_{s\to0}s\left(\frac{1}{1+\frac{K(s+z)}{(s+p)(s+0{,}5)(s+2)}}\right)\frac1s$$

$$e(\infty)=\frac{1}{1+\frac{Kz}{p}}$$

Escolhe-se $K=1$ para manter o ganho aproximadamente unitário em frequências muito superiores a $p$ e $z$. Isso não garante que a resposta transitória permaneça inalterada:

$$e(\infty)=\frac{1}{1+\frac zp}$$

$$e(\infty)=0{,}05$$

Reduzir 10 vezes: $(0{,}5/10)=0{,}05$.

$$\frac{1}{1+z/p}=0{,}05$$

$$0{,}05+0{,}05\frac zp=1$$

$$\frac zp=\frac{1-0{,}05}{0{,}05}$$

$$\boxed{\frac zp=19}$$

Como o zero deve ser localizado próximo da origem, considerando $p=0{,}01$, temos:

$$z=19\times0{,}01=0{,}19$$

$$G_c(s)=\frac{s+0{,}19}{s+0{,}01}$$

A malha fechada é estável (polos aproximadamente $-0{,}114$ e $-1{,}198\pm0{,}563j$), e o erro é de 5%. Porém, surge uma cauda lenta: $t_s(2\%)\approx27{,}6\,\mathrm{s}$. Logo, a redução do erro é atendida, mas a preservação da resposta transitória completa não está demonstrada. Deslocar o par polo-zero para mais perto da origem preserva melhor a dinâmica rápida, mas pode tornar a cauda ainda mais lenta. A especificação de resposta transitória precisa de uma tolerância quantitativa.

## Controlador proporcional (P)

Para um controlador proporcional, a relação entre o sinal de controle e o de erro é dada por:

$$u(t)=K_pe(t)$$

$K_p$: ganho proporcional.

Representando no domínio da frequência, temos:

$$\frac{U(s)}{E(s)}=K_p$$

**Análise:** considere a seguinte FT:

$$G(s)=\frac{1}{(s+1)(s+5)},\qquad G_c(s)=K_p$$

A função de transferência do sistema com controle é dada por:

$$G_{ma}(s)=\frac{K_p}{(s+1)(s+5)}$$

O erro é dado por:

$$e(\infty)=\lim_{s\to0}sE(s),\qquad R(s)=\frac1s$$

$$e(\infty)=\lim_{s\to0}s\left(\frac{1}{1+\frac{K_p}{(s+1)(s+5)}}\right)\frac1s$$

$$\boxed{e(\infty)=\frac5{5+K_p}}$$

- Para esta planta e $K_p>0$, aumentar $K_p$ reduz o erro final, mas pode aumentar o sobressinal. Em geral, deve-se verificar estabilidade e desempenho antes de aumentar o ganho.

**Implementação analógica:** o circuito de implementação de um controlador proporcional é dado por:

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (3.130,1.750) -- (3.272,1.865) -- (3.415,1.635) -- (3.558,1.865) -- (3.700,1.635) -- (3.843,1.865) -- (3.985,1.635) -- (4.128,1.865) -- (4.270,1.750) -- (4.650,1.750);\node[above=3pt] at (3.7,1.87) {$ R_2 $};
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

$$\frac{V_{out}}{V_{in}}=\frac{R_2}{R_1}$$

### Projeto de controlador P

Considere um sistema representado pela seguinte função de transferência:

$$G(s)=\frac1{s(s+1)(s+2)},\qquad R(s)=\frac1s$$

Projete um controlador proporcional de modo que a resposta do sistema em malha fechada com controle, para uma entrada do tipo degrau unitário, tenha:

- Tempo de acomodação $t_s(2\%)\leq10\,s$.
- Sobressinal $M_p\leq10\%$ ($\zeta=0{,}591$).

**Solução:** lugar geométrico das raízes do sistema $G(s)$.

```tikz
\begin{document}
\begin{tikzpicture}[x=1.111cm,y=1.111cm]
\draw[->] (-3.8,0) -- (1.7,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-2.7) -- (0,2.7) node[above] {$\mathrm{Im}$};
\begin{scope}\clip (-3.8,-2.7) rectangle (1.7,2.7);
\draw[blue!70!black,thick] plot coordinates {(-2.0000,0.0000) (-2.0050,0.0000) (-2.0115,0.0000) (-2.0179,0.0000) (-2.0242,0.0000) (-2.0304,0.0000) (-2.0364,0.0000) (-2.0424,0.0000) (-2.0483,0.0000) (-2.0541,0.0000) (-2.0598,0.0000) (-2.0654,0.0000) (-2.0709,0.0000) (-2.0763,0.0000) (-2.0817,0.0000) (-2.0870,0.0000) (-2.0922,0.0000) (-2.0974,0.0000) (-2.1025,0.0000) (-2.1075,0.0000) (-2.1124,0.0000) (-2.1173,0.0000) (-2.1222,0.0000) (-2.1270,0.0000) (-2.1317,0.0000) (-2.1364,0.0000) (-2.1410,0.0000) (-2.1456,0.0000) (-2.1501,0.0000) (-2.1535,0.0000) (-2.1547,0.0000) (-2.1560,0.0000) (-2.1601,0.0000) (-2.1645,0.0000) (-2.1689,0.0000) (-2.1732,0.0000) (-2.1774,0.0000) (-2.1816,0.0000) (-2.1858,0.0000) (-2.1899,0.0000) (-2.1940,0.0000) (-2.1981,0.0000) (-2.2021,0.0000) (-2.2061,0.0000) (-2.2101,0.0000) (-2.2140,0.0000) (-2.2179,0.0000) (-2.2218,0.0000) (-2.2256,0.0000) (-2.2294,0.0000) (-2.2332,0.0000) (-2.2369,0.0000) (-2.2406,0.0000) (-2.2443,0.0000) (-2.2480,0.0000) (-2.2516,0.0000) (-2.2552,0.0000) (-2.2588,0.0000) (-2.2623,0.0000) (-2.2659,0.0000) (-2.2694,0.0000) (-2.2728,0.0000) (-2.2763,0.0000) (-2.2797,0.0000) (-2.2831,0.0000) (-2.2865,0.0000) (-2.2899,0.0000) (-2.2932,0.0000) (-2.2965,0.0000) (-2.2998,0.0000) (-2.3031,0.0000) (-2.3064,0.0000) (-2.3096,0.0000) (-2.3128,0.0000) (-2.3160,0.0000) (-2.3192,0.0000) (-2.3224,0.0000) (-2.3250,0.0000) (-2.3341,0.0000) (-2.3434,0.0000) (-2.3529,0.0000) (-2.3626,0.0000) (-2.3725,0.0000) (-2.3826,0.0000) (-2.3929,0.0000) (-2.4035,0.0000) (-2.4142,0.0000) (-2.4252,0.0000) (-2.4364,0.0000) (-2.4478,0.0000) (-2.4594,0.0000) (-2.4713,0.0000) (-2.4834,0.0000) (-2.4957,0.0000) (-2.5083,0.0000) (-2.5211,0.0000) (-2.5341,0.0000) (-2.5474,0.0000) (-2.5609,0.0000) (-2.5747,0.0000) (-2.5887,0.0000) (-2.6030,0.0000) (-2.6175,0.0000) (-2.6323,0.0000) (-2.6474,0.0000) (-2.6627,0.0000) (-2.6783,0.0000) (-2.6941,0.0000) (-2.7103,0.0000) (-2.7267,0.0000) (-2.7433,0.0000) (-2.7603,0.0000) (-2.7775,0.0000) (-2.7951,0.0000) (-2.8129,0.0000) (-2.8310,0.0000) (-2.8494,0.0000) (-2.8681,0.0000) (-2.8872,0.0000) (-2.9065,0.0000) (-2.9261,0.0000) (-2.9461,0.0000) (-2.9663,0.0000) (-2.9869,0.0000) (-3.0078,0.0000) (-3.0290,0.0000) (-3.0506,0.0000) (-3.0725,0.0000) (-3.0947,0.0000) (-3.1173,0.0000) (-3.1402,0.0000) (-3.1635,0.0000) (-3.1871,0.0000) (-3.2111,0.0000) (-3.2355,0.0000) (-3.2602,0.0000) (-3.2853,0.0000) (-3.3107,0.0000) (-3.3366,0.0000) (-3.3628,0.0000) (-3.3894,0.0000) (-3.4164,0.0000) (-3.4437,0.0000) (-3.4715,0.0000) (-3.4997,0.0000) (-3.5283,0.0000) (-3.5573,0.0000) (-3.5868,0.0000) (-3.6166,0.0000) (-3.6469,0.0000) (-3.6776,0.0000) (-3.7088,0.0000) (-3.7404,0.0000) (-3.7724,0.0000) (-3.8049,0.0000) (-3.8379,0.0000) (-3.8713,0.0000) (-3.9052,0.0000) (-3.9396,0.0000) (-3.9744,0.0000) (-4.0098,0.0000) (-4.0456,0.0000) (-4.0819,0.0000) (-4.1188,0.0000) (-4.1561,0.0000) (-4.1940,0.0000) (-4.2324,0.0000) (-4.2713,0.0000) (-4.3108,0.0000) (-4.3508,0.0000) (-4.3913,0.0000) (-4.4324,0.0000) (-4.4741,0.0000) (-4.5163,0.0000) (-4.5591,0.0000) (-4.6025,0.0000) (-4.6465,0.0000) (-4.6911,0.0000) (-4.7362,0.0000) (-4.7820,0.0000) (-4.8285,0.0000) (-4.8755,0.0000) (-4.9232,0.0000) (-4.9715,0.0000) (-5.0205,0.0000) (-5.0701,0.0000) (-5.1204,0.0000) (-5.1714,0.0000) (-5.2230,0.0000) (-5.2754,0.0000) (-5.3284,0.0000) (-5.3822,0.0000) (-5.4367,0.0000) (-5.4919,0.0000) (-5.5478,0.0000) (-5.6045,0.0000) (-5.6620,0.0000) (-5.7202,0.0000) (-5.7791,0.0000) (-5.7940,0.0000)};
\draw[blue!70!black,thick] plot coordinates {(-1.0000,0.0000) (-0.9900,0.0000) (-0.9766,0.0000) (-0.9632,0.0000) (-0.9497,0.0000) (-0.9362,0.0000) (-0.9226,0.0000) (-0.9089,0.0000) (-0.8952,0.0000) (-0.8813,0.0000) (-0.8672,0.0000) (-0.8530,0.0000) (-0.8386,0.0000) (-0.8240,0.0000) (-0.8091,0.0000) (-0.7939,0.0000) (-0.7784,0.0000) (-0.7625,0.0000) (-0.7462,0.0000) (-0.7293,0.0000) (-0.7119,0.0000) (-0.6936,0.0000) (-0.6746,0.0000) (-0.6543,0.0000) (-0.6327,0.0000) (-0.6092,0.0000) (-0.5830,0.0000) (-0.5525,0.0000) (-0.5139,0.0000) (-0.4690,0.0000) (-0.4226,0.0000) (-0.4220,0.0471) (-0.4199,0.0972) (-0.4177,0.1308) (-0.4156,0.1571) (-0.4134,0.1795) (-0.4113,0.1993) (-0.4092,0.2172) (-0.4071,0.2337) (-0.4050,0.2490) (-0.4030,0.2633) (-0.4009,0.2768) (-0.3989,0.2896) (-0.3969,0.3018) (-0.3950,0.3134) (-0.3930,0.3246) (-0.3910,0.3354) (-0.3891,0.3458) (-0.3872,0.3558) (-0.3853,0.3655) (-0.3834,0.3749) (-0.3815,0.3840) (-0.3797,0.3929) (-0.3778,0.4015) (-0.3760,0.4100) (-0.3742,0.4182) (-0.3724,0.4262) (-0.3706,0.4340) (-0.3688,0.4417) (-0.3671,0.4492) (-0.3653,0.4566) (-0.3636,0.4638) (-0.3619,0.4708) (-0.3601,0.4778) (-0.3584,0.4846) (-0.3567,0.4913) (-0.3551,0.4978) (-0.3534,0.5043) (-0.3517,0.5106) (-0.3501,0.5169) (-0.3484,0.5230) (-0.3468,0.5291) (-0.3452,0.5351) (-0.3436,0.5410) (-0.3420,0.5467) (-0.3404,0.5525) (-0.3388,0.5581) (-0.3375,0.5627) (-0.3330,0.5786) (-0.3283,0.5945) (-0.3236,0.6105) (-0.3187,0.6265) (-0.3138,0.6425) (-0.3087,0.6586) (-0.3035,0.6747) (-0.2983,0.6909) (-0.2929,0.7071) (-0.2874,0.7235) (-0.2818,0.7399) (-0.2761,0.7564) (-0.2703,0.7730) (-0.2643,0.7897) (-0.2583,0.8065) (-0.2521,0.8234) (-0.2459,0.8404) (-0.2395,0.8575) (-0.2329,0.8747) (-0.2263,0.8921) (-0.2195,0.9096) (-0.2126,0.9272) (-0.2056,0.9450) (-0.1985,0.9629) (-0.1912,0.9810) (-0.1838,0.9992) (-0.1763,1.0175) (-0.1687,1.0361) (-0.1609,1.0547) (-0.1529,1.0736) (-0.1449,1.0926) (-0.1367,1.1118) (-0.1283,1.1311) (-0.1199,1.1506) (-0.1112,1.1704) (-0.1025,1.1903) (-0.0936,1.2103) (-0.0845,1.2306) (-0.0753,1.2511) (-0.0659,1.2718) (-0.0564,1.2927) (-0.0468,1.3138) (-0.0369,1.3351) (-0.0270,1.3566) (-0.0168,1.3783) (-0.0065,1.4003) (0.0039,1.4225) (0.0145,1.4449) (0.0253,1.4676) (0.0363,1.4905) (0.0474,1.5136) (0.0587,1.5370) (0.0701,1.5606) (0.0818,1.5845) (0.0936,1.6086) (0.1056,1.6330) (0.1177,1.6577) (0.1301,1.6827) (0.1426,1.7079) (0.1554,1.7334) (0.1683,1.7592) (0.1814,1.7852) (0.1947,1.8116) (0.2082,1.8382) (0.2219,1.8652) (0.2358,1.8924) (0.2499,1.9200) (0.2642,1.9479) (0.2787,1.9761) (0.2934,2.0046) (0.3083,2.0335) (0.3235,2.0627) (0.3388,2.0922) (0.3544,2.1221) (0.3702,2.1523) (0.3862,2.1828) (0.4025,2.2138) (0.4189,2.2450) (0.4357,2.2767) (0.4526,2.3087) (0.4698,2.3411) (0.4872,2.3739) (0.5049,2.4071) (0.5228,2.4407) (0.5410,2.4746) (0.5594,2.5090) (0.5781,2.5438) (0.5970,2.5790) (0.6162,2.6146) (0.6356,2.6507) (0.6554,2.6872) (0.6754,2.7241) (0.6956,2.7615) (0.7162,2.7993) (0.7370,2.8376) (0.7581,2.8763) (0.7796,2.9155) (0.8012,2.9552) (0.8232,2.9954) (0.8455,3.0361) (0.8681,3.0773) (0.8910,3.1190) (0.9142,3.1611) (0.9378,3.2039) (0.9616,3.2471) (0.9858,3.2908) (1.0102,3.3351) (1.0351,3.3800) (1.0602,3.4254) (1.0857,3.4714) (1.1115,3.5179) (1.1377,3.5650) (1.1642,3.6127) (1.1911,3.6610) (1.2183,3.7099) (1.2459,3.7594) (1.2739,3.8095) (1.3023,3.8602) (1.3310,3.9116) (1.3601,3.9636) (1.3896,4.0162) (1.4195,4.0696) (1.4497,4.1235) (1.4804,4.1782) (1.5115,4.2335) (1.5430,4.2896) (1.5749,4.3463) (1.6072,4.4038) (1.6400,4.4619) (1.6732,4.5208) (1.7068,4.5805) (1.7409,4.6409) (1.7668,4.6867)};
\draw[blue!70!black,thick] plot coordinates {(0.0000,0.0000) (-0.0051,0.0000) (-0.0119,0.0000) (-0.0189,0.0000) (-0.0261,0.0000) (-0.0334,0.0000) (-0.0409,0.0000) (-0.0486,0.0000) (-0.0566,0.0000) (-0.0647,0.0000) (-0.0730,0.0000) (-0.0816,0.0000) (-0.0905,0.0000) (-0.0997,0.0000) (-0.1092,0.0000) (-0.1191,0.0000) (-0.1294,0.0000) (-0.1401,0.0000) (-0.1514,0.0000) (-0.1632,0.0000) (-0.1757,0.0000) (-0.1890,0.0000) (-0.2033,0.0000) (-0.2187,0.0000) (-0.2356,0.0000) (-0.2544,0.0000) (-0.2760,0.0000) (-0.3019,0.0000) (-0.3360,0.0000) (-0.3775,0.0000) (-0.4226,-0.0000) (-0.4220,-0.0471) (-0.4199,-0.0972) (-0.4177,-0.1308) (-0.4156,-0.1571) (-0.4134,-0.1795) (-0.4113,-0.1993) (-0.4092,-0.2172) (-0.4071,-0.2337) (-0.4050,-0.2490) (-0.4030,-0.2633) (-0.4009,-0.2768) (-0.3989,-0.2896) (-0.3969,-0.3018) (-0.3950,-0.3134) (-0.3930,-0.3246) (-0.3910,-0.3354) (-0.3891,-0.3458) (-0.3872,-0.3558) (-0.3853,-0.3655) (-0.3834,-0.3749) (-0.3815,-0.3840) (-0.3797,-0.3929) (-0.3778,-0.4015) (-0.3760,-0.4100) (-0.3742,-0.4182) (-0.3724,-0.4262) (-0.3706,-0.4340) (-0.3688,-0.4417) (-0.3671,-0.4492) (-0.3653,-0.4566) (-0.3636,-0.4638) (-0.3619,-0.4708) (-0.3601,-0.4778) (-0.3584,-0.4846) (-0.3567,-0.4913) (-0.3551,-0.4978) (-0.3534,-0.5043) (-0.3517,-0.5106) (-0.3501,-0.5169) (-0.3484,-0.5230) (-0.3468,-0.5291) (-0.3452,-0.5351) (-0.3436,-0.5410) (-0.3420,-0.5467) (-0.3404,-0.5525) (-0.3388,-0.5581) (-0.3375,-0.5627) (-0.3330,-0.5786) (-0.3283,-0.5945) (-0.3236,-0.6105) (-0.3187,-0.6265) (-0.3138,-0.6425) (-0.3087,-0.6586) (-0.3035,-0.6747) (-0.2983,-0.6909) (-0.2929,-0.7071) (-0.2874,-0.7235) (-0.2818,-0.7399) (-0.2761,-0.7564) (-0.2703,-0.7730) (-0.2643,-0.7897) (-0.2583,-0.8065) (-0.2521,-0.8234) (-0.2459,-0.8404) (-0.2395,-0.8575) (-0.2329,-0.8747) (-0.2263,-0.8921) (-0.2195,-0.9096) (-0.2126,-0.9272) (-0.2056,-0.9450) (-0.1985,-0.9629) (-0.1912,-0.9810) (-0.1838,-0.9992) (-0.1763,-1.0175) (-0.1687,-1.0361) (-0.1609,-1.0547) (-0.1529,-1.0736) (-0.1449,-1.0926) (-0.1367,-1.1118) (-0.1283,-1.1311) (-0.1199,-1.1506) (-0.1112,-1.1704) (-0.1025,-1.1903) (-0.0936,-1.2103) (-0.0845,-1.2306) (-0.0753,-1.2511) (-0.0659,-1.2718) (-0.0564,-1.2927) (-0.0468,-1.3138) (-0.0369,-1.3351) (-0.0270,-1.3566) (-0.0168,-1.3783) (-0.0065,-1.4003) (0.0039,-1.4225) (0.0145,-1.4449) (0.0253,-1.4676) (0.0363,-1.4905) (0.0474,-1.5136) (0.0587,-1.5370) (0.0701,-1.5606) (0.0818,-1.5845) (0.0936,-1.6086) (0.1056,-1.6330) (0.1177,-1.6577) (0.1301,-1.6827) (0.1426,-1.7079) (0.1554,-1.7334) (0.1683,-1.7592) (0.1814,-1.7852) (0.1947,-1.8116) (0.2082,-1.8382) (0.2219,-1.8652) (0.2358,-1.8924) (0.2499,-1.9200) (0.2642,-1.9479) (0.2787,-1.9761) (0.2934,-2.0046) (0.3083,-2.0335) (0.3235,-2.0627) (0.3388,-2.0922) (0.3544,-2.1221) (0.3702,-2.1523) (0.3862,-2.1828) (0.4025,-2.2138) (0.4189,-2.2450) (0.4357,-2.2767) (0.4526,-2.3087) (0.4698,-2.3411) (0.4872,-2.3739) (0.5049,-2.4071) (0.5228,-2.4407) (0.5410,-2.4746) (0.5594,-2.5090) (0.5781,-2.5438) (0.5970,-2.5790) (0.6162,-2.6146) (0.6356,-2.6507) (0.6554,-2.6872) (0.6754,-2.7241) (0.6956,-2.7615) (0.7162,-2.7993) (0.7370,-2.8376) (0.7581,-2.8763) (0.7796,-2.9155) (0.8012,-2.9552) (0.8232,-2.9954) (0.8455,-3.0361) (0.8681,-3.0773) (0.8910,-3.1190) (0.9142,-3.1611) (0.9378,-3.2039) (0.9616,-3.2471) (0.9858,-3.2908) (1.0102,-3.3351) (1.0351,-3.3800) (1.0602,-3.4254) (1.0857,-3.4714) (1.1115,-3.5179) (1.1377,-3.5650) (1.1642,-3.6127) (1.1911,-3.6610) (1.2183,-3.7099) (1.2459,-3.7594) (1.2739,-3.8095) (1.3023,-3.8602) (1.3310,-3.9116) (1.3601,-3.9636) (1.3896,-4.0162) (1.4195,-4.0696) (1.4497,-4.1235) (1.4804,-4.1782) (1.5115,-4.2335) (1.5430,-4.2896) (1.5749,-4.3463) (1.6072,-4.4038) (1.6400,-4.4619) (1.6732,-4.5208) (1.7068,-4.5805) (1.7409,-4.6409) (1.7668,-4.6867)};
\end{scope}
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\draw[red!75!black,thick] (-1,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-1,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-1,0) {$ -1 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\end{tikzpicture}
\end{document}
```

Com controlador proporcional:

1. Tempo de acomodação:

$$t_s\approx\frac4{\zeta\omega_n}\Rightarrow\zeta\omega_n=0{,}4$$

$$\omega_n=\frac{0{,}4}{0{,}591}=0{,}67\ \text{rad/s}$$

2. Polos dominantes:

$$s=-\zeta\omega_n\pm\omega_n\sqrt{1-\zeta^2}\,j$$

$$\boxed{s=-0{,}4\pm0{,}55j}$$

A equação característica do sistema com o controlador é dada por:

$$1+G_{ma}=0$$

$$1+\frac{K_p}{s(s+1)(s+2)}=0$$

$$s(s+1)(s+2)+K_p=0$$

$$K_p=-s(s+1)(s+2)$$

No ponto aproximado $s=-0{,}4+0{,}55j$, a avaliação fornece:

$$-s(s+1)(s+2)\approx0{,}9285+0{,}122375j$$

Como o resultado não é real, o ponto não pertence ao LGR para ganho positivo. Não se pode usar apenas o módulo para calcular $K_p$. O valor do caderno, $K_p\approx0{,}93$, produz sobressinal real de aproximadamente 12,4%, acima do limite.

**Solução revisada:** escolhendo um ponto efetivo do LGR por ajuste do ganho, $\boxed{K_p=0{,}5}$. A malha fechada é

$$T(s)=\frac{0{,}5}{s^3+3s^2+2s+0{,}5}$$

Os polos são $-2{,}1915$ e $-0{,}4043\pm0{,}2544j$. A simulação ao degrau fornece $M_p\approx0{,}66\%$ e $t_s(2\%)\approx9{,}23\,\mathrm{s}$: ambos os limites são atendidos.

### Exemplo adicional

Considere um sistema representado pela seguinte FT:

$$G(s)=\frac1{(s+1)(s+5)},\qquad R(s)=\frac1s$$

Projete um controlador proporcional de modo que a resposta do sistema em malha fechada com controle, para uma entrada do tipo degrau unitário, tenha:

- Tempo de acomodação $t_s(2\%)\leq2\,s$.
- Sobressinal $M_p\leq10\%$ ($\zeta=0{,}591$).

Solução: para que as condições de desempenho sejam atendidas, temos que:

$$t_s(2\%)=\frac4{\zeta\omega_n}\Rightarrow\zeta\omega_n=\frac42=2$$

$$\omega_n=\frac2{0{,}591}=3{,}4\ \text{rad/s}$$

$$s=-\zeta\omega_n\pm\omega_n\sqrt{1-\zeta^2}\,j=-2\pm2{,}7j$$

O LGR do sistema é dado por:

```tikz
\begin{document}
\begin{tikzpicture}[x=0.600cm,y=0.600cm]
\draw[->] (-6,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-5) -- (0,5) node[above] {$\mathrm{Im}$};
\begin{scope}\clip (-6,-5) rectangle (1,5);
\draw[blue!70!black,thick] plot coordinates {(-5.0000,0.0000) (-4.9975,0.0000) (-4.9941,0.0000) (-4.9908,0.0000) (-4.9874,0.0000) (-4.9840,0.0000) (-4.9807,0.0000) (-4.9773,0.0000) (-4.9739,0.0000) (-4.9705,0.0000) (-4.9671,0.0000) (-4.9637,0.0000) (-4.9603,0.0000) (-4.9569,0.0000) (-4.9535,0.0000) (-4.9500,0.0000) (-4.9466,0.0000) (-4.9432,0.0000) (-4.9397,0.0000) (-4.9363,0.0000) (-4.9328,0.0000) (-4.9294,0.0000) (-4.9259,0.0000) (-4.9224,0.0000) (-4.9189,0.0000) (-4.9154,0.0000) (-4.9119,0.0000) (-4.9084,0.0000) (-4.9049,0.0000) (-4.9014,0.0000) (-4.8979,0.0000) (-4.8944,0.0000) (-4.8908,0.0000) (-4.8873,0.0000) (-4.8837,0.0000) (-4.8802,0.0000) (-4.8766,0.0000) (-4.8731,0.0000) (-4.8695,0.0000) (-4.8659,0.0000) (-4.8623,0.0000) (-4.8587,0.0000) (-4.8551,0.0000) (-4.8515,0.0000) (-4.8479,0.0000) (-4.8443,0.0000) (-4.8406,0.0000) (-4.8370,0.0000) (-4.8334,0.0000) (-4.8297,0.0000) (-4.8260,0.0000) (-4.8224,0.0000) (-4.8187,0.0000) (-4.8150,0.0000) (-4.8113,0.0000) (-4.8076,0.0000) (-4.8039,0.0000) (-4.8002,0.0000) (-4.7965,0.0000) (-4.7928,0.0000) (-4.7890,0.0000) (-4.7853,0.0000) (-4.7815,0.0000) (-4.7778,0.0000) (-4.7740,0.0000) (-4.7702,0.0000) (-4.7665,0.0000) (-4.7627,0.0000) (-4.7589,0.0000) (-4.7551,0.0000) (-4.7513,0.0000) (-4.7474,0.0000) (-4.7436,0.0000) (-4.7398,0.0000) (-4.7359,0.0000) (-4.7321,0.0000) (-4.7233,0.0000) (-4.7116,0.0000) (-4.6993,0.0000) (-4.6864,0.0000) (-4.6729,0.0000) (-4.6588,0.0000) (-4.6440,0.0000) (-4.6285,0.0000) (-4.6122,0.0000) (-4.5951,0.0000) (-4.5771,0.0000) (-4.5582,0.0000) (-4.5384,0.0000) (-4.5174,0.0000) (-4.4954,0.0000) (-4.4721,0.0000) (-4.4475,0.0000) (-4.4216,0.0000) (-4.3940,0.0000) (-4.3648,0.0000) (-4.3338,0.0000) (-4.3008,0.0000) (-4.2656,0.0000) (-4.2280,0.0000) (-4.1876,0.0000) (-4.1441,0.0000) (-4.0971,0.0000) (-4.0460,0.0000) (-3.9901,0.0000) (-3.9285,0.0000) (-3.8598,0.0000) (-3.7820,0.0000) (-3.6920,0.0000) (-3.5840,0.0000) (-3.4448,0.0000) (-3.2212,0.0000) (-3.0063,0.0000) (-3.0000,0.1663) (-3.0000,0.3813) (-3.0000,0.5547) (-3.0000,0.6901) (-3.0000,0.8072) (-3.0000,0.9131) (-3.0000,1.0114) (-3.0000,1.1043) (-3.0000,1.1933) (-3.0000,1.2792) (-3.0000,1.3627) (-3.0000,1.4444) (-3.0000,1.5247) (-3.0000,1.6038) (-3.0000,1.6821) (-3.0000,1.7598) (-3.0000,1.8371) (-3.0000,1.9140) (-3.0000,1.9909) (-3.0000,2.0677) (-3.0000,2.1446) (-3.0000,2.2217) (-3.0000,2.2991) (-3.0000,2.3769) (-3.0000,2.4550) (-3.0000,2.5337) (-3.0000,2.6130) (-3.0000,2.6929) (-3.0000,2.7735) (-3.0000,2.8548) (-3.0000,2.9370) (-3.0000,3.0199) (-3.0000,3.1038) (-3.0000,3.1887) (-3.0000,3.2745) (-3.0000,3.3613) (-3.0000,3.4493) (-3.0000,3.5384) (-3.0000,3.6286) (-3.0000,3.7201) (-3.0000,3.8128) (-3.0000,3.9068) (-3.0000,4.0022) (-3.0000,4.0989) (-3.0000,4.1971) (-3.0000,4.2967) (-3.0000,4.3979) (-3.0000,4.5006) (-3.0000,4.6048) (-3.0000,4.7108) (-3.0000,4.8184) (-3.0000,4.9277) (-3.0000,5.0388) (-3.0000,5.1517) (-3.0000,5.2665) (-3.0000,5.3832) (-3.0000,5.5018) (-3.0000,5.6224) (-3.0000,5.7451) (-3.0000,5.8698) (-3.0000,5.9967) (-3.0000,6.1258) (-3.0000,6.2571) (-3.0000,6.3906) (-3.0000,6.5265) (-3.0000,6.6648) (-3.0000,6.8056) (-3.0000,6.9488) (-3.0000,6.9850)};
\draw[blue!70!black,thick] plot coordinates {(-1.0000,0.0000) (-1.0025,0.0000) (-1.0059,0.0000) (-1.0092,0.0000) (-1.0126,0.0000) (-1.0160,0.0000) (-1.0193,0.0000) (-1.0227,0.0000) (-1.0261,0.0000) (-1.0295,0.0000) (-1.0329,0.0000) (-1.0363,0.0000) (-1.0397,0.0000) (-1.0431,0.0000) (-1.0465,0.0000) (-1.0500,0.0000) (-1.0534,0.0000) (-1.0568,0.0000) (-1.0603,0.0000) (-1.0637,0.0000) (-1.0672,0.0000) (-1.0706,0.0000) (-1.0741,0.0000) (-1.0776,0.0000) (-1.0811,0.0000) (-1.0846,0.0000) (-1.0881,0.0000) (-1.0916,0.0000) (-1.0951,0.0000) (-1.0986,0.0000) (-1.1021,0.0000) (-1.1056,0.0000) (-1.1092,0.0000) (-1.1127,0.0000) (-1.1163,0.0000) (-1.1198,0.0000) (-1.1234,0.0000) (-1.1269,0.0000) (-1.1305,0.0000) (-1.1341,0.0000) (-1.1377,0.0000) (-1.1413,0.0000) (-1.1449,0.0000) (-1.1485,0.0000) (-1.1521,0.0000) (-1.1557,0.0000) (-1.1594,0.0000) (-1.1630,0.0000) (-1.1666,0.0000) (-1.1703,0.0000) (-1.1740,0.0000) (-1.1776,0.0000) (-1.1813,0.0000) (-1.1850,0.0000) (-1.1887,0.0000) (-1.1924,0.0000) (-1.1961,0.0000) (-1.1998,0.0000) (-1.2035,0.0000) (-1.2072,0.0000) (-1.2110,0.0000) (-1.2147,0.0000) (-1.2185,0.0000) (-1.2222,0.0000) (-1.2260,0.0000) (-1.2298,0.0000) (-1.2335,0.0000) (-1.2373,0.0000) (-1.2411,0.0000) (-1.2449,0.0000) (-1.2487,0.0000) (-1.2526,0.0000) (-1.2564,0.0000) (-1.2602,0.0000) (-1.2641,0.0000) (-1.2679,0.0000) (-1.2767,0.0000) (-1.2884,0.0000) (-1.3007,0.0000) (-1.3136,0.0000) (-1.3271,0.0000) (-1.3412,0.0000) (-1.3560,0.0000) (-1.3715,0.0000) (-1.3878,0.0000) (-1.4049,0.0000) (-1.4229,0.0000) (-1.4418,0.0000) (-1.4616,0.0000) (-1.4826,0.0000) (-1.5046,0.0000) (-1.5279,0.0000) (-1.5525,0.0000) (-1.5784,0.0000) (-1.6060,0.0000) (-1.6352,0.0000) (-1.6662,0.0000) (-1.6992,0.0000) (-1.7344,0.0000) (-1.7720,0.0000) (-1.8124,0.0000) (-1.8559,0.0000) (-1.9029,0.0000) (-1.9540,0.0000) (-2.0099,0.0000) (-2.0715,0.0000) (-2.1402,0.0000) (-2.2180,0.0000) (-2.3080,0.0000) (-2.4160,0.0000) (-2.5552,0.0000) (-2.7788,0.0000) (-2.9937,0.0000) (-3.0000,-0.1663) (-3.0000,-0.3813) (-3.0000,-0.5547) (-3.0000,-0.6901) (-3.0000,-0.8072) (-3.0000,-0.9131) (-3.0000,-1.0114) (-3.0000,-1.1043) (-3.0000,-1.1933) (-3.0000,-1.2792) (-3.0000,-1.3627) (-3.0000,-1.4444) (-3.0000,-1.5247) (-3.0000,-1.6038) (-3.0000,-1.6821) (-3.0000,-1.7598) (-3.0000,-1.8371) (-3.0000,-1.9140) (-3.0000,-1.9909) (-3.0000,-2.0677) (-3.0000,-2.1446) (-3.0000,-2.2217) (-3.0000,-2.2991) (-3.0000,-2.3769) (-3.0000,-2.4550) (-3.0000,-2.5337) (-3.0000,-2.6130) (-3.0000,-2.6929) (-3.0000,-2.7735) (-3.0000,-2.8548) (-3.0000,-2.9370) (-3.0000,-3.0199) (-3.0000,-3.1038) (-3.0000,-3.1887) (-3.0000,-3.2745) (-3.0000,-3.3613) (-3.0000,-3.4493) (-3.0000,-3.5384) (-3.0000,-3.6286) (-3.0000,-3.7201) (-3.0000,-3.8128) (-3.0000,-3.9068) (-3.0000,-4.0022) (-3.0000,-4.0989) (-3.0000,-4.1971) (-3.0000,-4.2967) (-3.0000,-4.3979) (-3.0000,-4.5006) (-3.0000,-4.6048) (-3.0000,-4.7108) (-3.0000,-4.8184) (-3.0000,-4.9277) (-3.0000,-5.0388) (-3.0000,-5.1517) (-3.0000,-5.2665) (-3.0000,-5.3832) (-3.0000,-5.5018) (-3.0000,-5.6224) (-3.0000,-5.7451) (-3.0000,-5.8698) (-3.0000,-5.9967) (-3.0000,-6.1258) (-3.0000,-6.2571) (-3.0000,-6.3906) (-3.0000,-6.5265) (-3.0000,-6.6648) (-3.0000,-6.8056) (-3.0000,-6.9488) (-3.0000,-6.9850)};
\end{scope}
\draw[dashed,gray] (-3,0) -- (-3,4.05) -- (0,4.05);
\fill[blue!70!black] (-3,4.05) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-3,4.05) {$ -3+j4{,}05 $};
\fill[blue!70!black] (-3,-4.05) circle (2pt);
\draw[red!75!black,thick] (-5,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-5,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-5,0) {$ -5 $};
\draw[red!75!black,thick] (-1,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-1,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-1,0) {$ -1 $};
\draw[dashed,gray] (0,0) -- (-2,2.7) -- (-3,4.05);
\end{tikzpicture}
\end{document}
```

$$\theta=\tan^{-1}(2{,}7/2)=53{,}47^\circ$$

$$\theta=\tan^{-1}(\omega_d/3),\qquad\tan\theta=\omega_d/3$$

$$\omega_d=3\tan(53{,}47^\circ)=4{,}05$$

Polos dominantes para o controlador proporcional:

$$s=-3\pm4{,}05j$$

$$1+G_{ma}(s)=0,\qquad G_{ma}(s)=\frac{K_p}{(s+1)(s+5)}$$

$$1+\frac{K_p}{(s+1)(s+5)}=0$$

$$(s+1)(s+5)+K_p=0\Rightarrow K_p=-(s+1)(s+5)$$

Aplicando o módulo em ambos os lados:

$$K_p=|s+1|\,|s+5|$$

Considerando $s=-3\pm4{,}05j$:

$$K_p=|-3+4{,}05j+1|\,|-3+4{,}05j+5|$$

$$K_p=|-2+4{,}05j|\,|2+4{,}05j|$$

$$K_p=\sqrt{2^2+4{,}05^2}\sqrt{2^2+4{,}05^2}$$

$$\boxed{K_p\approx20{,}4}$$

A malha fechada possui polos $-3\pm4{,}05j$, $M_p\approx9{,}76\%$ e $t_s(2\%)\approx1{,}18\,\mathrm{s}$, medidos em relação ao valor final $20{,}4/25{,}4\approx0{,}803$. Ambas as especificações transitórias são satisfeitas; o erro final não é nulo.

## Controlador proporcional e derivativo (PD)

O controlador PD é constituído pela soma de uma ação proporcional com uma ação derivativa. A relação do sinal de controle e o erro é dada por:

$$u(t)=K_p\left(e(t)+\tau_d\frac{de(t)}{dt}\right)$$

- $K_p$: ganho proporcional.
- $\tau_d$: constante de tempo.

A função de transferência do controlador PD é dada por:

$$U(s)=K_p(1+\tau_ds)E(s)$$

$$U(s)=(K_p+K_ds)E(s),\qquad K_d=K_p\tau_d$$

O PD ideal é impróprio; em aplicações físicas, limita-se a ação derivativa com um filtro, por exemplo $K_ds/(1+T_fs)$, $T_f>0$.

Zero: $s=-1/\tau_d$.

Representando no plano complexo $s$, temos um zero em $-1/\tau_d$.

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-4.2,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,1.3) node[above] {$\mathrm{Im}$};
\draw[teal!70!black,thick,fill=white] (-3,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-3,0) {$ -1/\tau_d $};
\end{tikzpicture}
\end{document}
```

**Implementação analógica:**

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (.4,.28) -- (.4,1.05) (2.55,.28) -- (2.55,1.05);
\draw (0.4,1.05) -- (1.3949999999999998,1.05) (1.555,1.05) -- (2.55,1.05);\draw[thick] (1.3949999999999998,0.8500000000000001) -- (1.3949999999999998,1.25) (1.555,0.8500000000000001) -- (1.555,1.25);\node[above=3pt] at (1.4749999999999999,1.25) {$ C $};
\fill (.4,.28) circle (1.3pt);\fill (2.55,.28) circle (1.3pt);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (3.130,1.750) -- (3.272,1.865) -- (3.415,1.635) -- (3.558,1.865) -- (3.700,1.635) -- (3.843,1.865) -- (3.985,1.635) -- (4.128,1.865) -- (4.270,1.750) -- (4.650,1.750);\node[above=3pt] at (3.7,1.87) {$ R_2 $};
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

$$Z_2(s)=R_2$$

$$Z_1(s)=R_1\parallel\frac1{sC}=\frac{R_1\frac1{sC}}{R_1+\frac1{sC}}$$

$$Z_1(s)=\frac{R_1}{sC}\frac{sC}{1+sR_1C}=\frac{R_1}{1+sR_1C}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{R_2}{\frac{R_1}{1+sR_1C}}=\frac{R_2}{R_1}(1+sR_1C)$$

$$K_p=\frac{R_2}{R_1},\qquad\tau_d=R_1C$$

$$G_c(s)=K_p(1+s\tau_d)$$

**Exemplo:** considere um sistema representado pela seguinte função de transferência:

$$G(s)=\frac{40}{s(s+2)},\qquad R(s)=\frac1s$$

Tipo 1, $e(\infty)=0$.

### Projeto de controlador PD

**Exemplo:** considere um sistema representado pela seguinte função de transferência:

$$G(s)=\frac{40}{s(s+2)},\qquad R(s)=\frac1s$$

Projete um controlador PD de modo que o sistema tenha:

1. Erro nulo em regime permanente.
2. Tempo de acomodação $t_s(2\%)=1\,s$.
3. Máximo sobressinal $M_p(\%)=25\%$ ($\zeta=0{,}4$).

**Solução:** polos desejados pelo modelo padrão de segunda ordem. Para 25%, $\zeta\approx0{,}404$; mantém-se o arredondamento $0{,}4$ das anotações.

$$t_s\approx\frac4{\zeta\omega_n}\Rightarrow\omega_n\approx\frac4{0{,}4\times1}=10\ \mathrm{rad/s}$$

$$s=-4\pm10\sqrt{1-0{,}4^2}\,j$$

$$\boxed{s=-4\pm9{,}16j}$$

O lugar geométrico das raízes do sistema é dado por:

```tikz
\begin{document}
\begin{tikzpicture}[x=0.288cm,y=0.288cm]
\draw[->] (-5.5,0) -- (1.5,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-10.4) -- (0,10.4) node[above] {$\mathrm{Im}$};
\begin{scope}\clip (-5.5,-10.4) rectangle (1.5,10.4);
\draw[blue!70!black,thick] plot coordinates {(-2.0000,0.0000) (-1.7735,0.0000) (-1.2513,0.0000) (-1.0000,0.0000) (-1.0000,0.2658) (-1.0000,0.7783) (-1.0000,1.0681) (-1.0000,1.2946) (-1.0000,1.4870) (-1.0000,1.6572) (-1.0000,1.8114) (-1.0000,1.9536) (-1.0000,2.0860) (-1.0000,2.2106) (-1.0000,2.3285) (-1.0000,2.4407) (-1.0000,2.5479) (-1.0000,2.6509) (-1.0000,2.7499) (-1.0000,2.8456) (-1.0000,2.9381) (-1.0000,3.0278) (-1.0000,3.1149) (-1.0000,3.1996) (-1.0000,3.2822) (-1.0000,3.3627) (-1.0000,3.4414) (-1.0000,3.5183) (-1.0000,3.5935) (-1.0000,3.6672) (-1.0000,3.7395) (-1.0000,3.8103) (-1.0000,3.8799) (-1.0000,3.9483) (-1.0000,4.0155) (-1.0000,4.0816) (-1.0000,4.1466) (-1.0000,4.2106) (-1.0000,4.2737) (-1.0000,4.3358) (-1.0000,4.3971) (-1.0000,4.4576) (-1.0000,4.5172) (-1.0000,4.5760) (-1.0000,4.6341) (-1.0000,4.6915) (-1.0000,4.7482) (-1.0000,4.8042) (-1.0000,4.8596) (-1.0000,4.9143) (-1.0000,4.9685) (-1.0000,5.0220) (-1.0000,5.0750) (-1.0000,5.1275) (-1.0000,5.1794) (-1.0000,5.2308) (-1.0000,5.2817) (-1.0000,5.3321) (-1.0000,5.3821) (-1.0000,5.4316) (-1.0000,5.4806) (-1.0000,5.5292) (-1.0000,5.5774) (-1.0000,5.6251) (-1.0000,5.6725) (-1.0000,5.7195) (-1.0000,5.7661) (-1.0000,5.8123) (-1.0000,5.8581) (-1.0000,5.9036) (-1.0000,5.9488) (-1.0000,5.9936) (-1.0000,6.0381) (-1.0000,6.0822) (-1.0000,6.1260) (-1.0000,6.1696) (-1.0000,6.2128) (-1.0000,6.2482) (-1.0000,6.3724) (-1.0000,6.4990) (-1.0000,6.6279) (-1.0000,6.7593) (-1.0000,6.8932) (-1.0000,7.0297) (-1.0000,7.1687) (-1.0000,7.3103) (-1.0000,7.4547) (-1.0000,7.6018) (-1.0000,7.7517) (-1.0000,7.9045) (-1.0000,8.0602) (-1.0000,8.2188) (-1.0000,8.3805) (-1.0000,8.5453) (-1.0000,8.7132) (-1.0000,8.8843) (-1.0000,9.0588) (-1.0000,9.2365) (-1.0000,9.4177) (-1.0000,9.6023) (-1.0000,9.7905) (-1.0000,9.9822) (-1.0000,10.1777) (-1.0000,10.3769) (-1.0000,10.5800) (-1.0000,10.7869) (-1.0000,10.9978) (-1.0000,11.2128) (-1.0000,11.4319) (-1.0000,11.6552) (-1.0000,11.8828) (-1.0000,12.1148) (-1.0000,12.3513) (-1.0000,12.3513)};
\draw[blue!70!black,thick] plot coordinates {(0.0000,0.0000) (-0.2265,0.0000) (-0.7487,0.0000) (-1.0000,0.0000) (-1.0000,-0.2658) (-1.0000,-0.7783) (-1.0000,-1.0681) (-1.0000,-1.2946) (-1.0000,-1.4870) (-1.0000,-1.6572) (-1.0000,-1.8114) (-1.0000,-1.9536) (-1.0000,-2.0860) (-1.0000,-2.2106) (-1.0000,-2.3285) (-1.0000,-2.4407) (-1.0000,-2.5479) (-1.0000,-2.6509) (-1.0000,-2.7499) (-1.0000,-2.8456) (-1.0000,-2.9381) (-1.0000,-3.0278) (-1.0000,-3.1149) (-1.0000,-3.1996) (-1.0000,-3.2822) (-1.0000,-3.3627) (-1.0000,-3.4414) (-1.0000,-3.5183) (-1.0000,-3.5935) (-1.0000,-3.6672) (-1.0000,-3.7395) (-1.0000,-3.8103) (-1.0000,-3.8799) (-1.0000,-3.9483) (-1.0000,-4.0155) (-1.0000,-4.0816) (-1.0000,-4.1466) (-1.0000,-4.2106) (-1.0000,-4.2737) (-1.0000,-4.3358) (-1.0000,-4.3971) (-1.0000,-4.4576) (-1.0000,-4.5172) (-1.0000,-4.5760) (-1.0000,-4.6341) (-1.0000,-4.6915) (-1.0000,-4.7482) (-1.0000,-4.8042) (-1.0000,-4.8596) (-1.0000,-4.9143) (-1.0000,-4.9685) (-1.0000,-5.0220) (-1.0000,-5.0750) (-1.0000,-5.1275) (-1.0000,-5.1794) (-1.0000,-5.2308) (-1.0000,-5.2817) (-1.0000,-5.3321) (-1.0000,-5.3821) (-1.0000,-5.4316) (-1.0000,-5.4806) (-1.0000,-5.5292) (-1.0000,-5.5774) (-1.0000,-5.6251) (-1.0000,-5.6725) (-1.0000,-5.7195) (-1.0000,-5.7661) (-1.0000,-5.8123) (-1.0000,-5.8581) (-1.0000,-5.9036) (-1.0000,-5.9488) (-1.0000,-5.9936) (-1.0000,-6.0381) (-1.0000,-6.0822) (-1.0000,-6.1260) (-1.0000,-6.1696) (-1.0000,-6.2128) (-1.0000,-6.2482) (-1.0000,-6.3724) (-1.0000,-6.4990) (-1.0000,-6.6279) (-1.0000,-6.7593) (-1.0000,-6.8932) (-1.0000,-7.0297) (-1.0000,-7.1687) (-1.0000,-7.3103) (-1.0000,-7.4547) (-1.0000,-7.6018) (-1.0000,-7.7517) (-1.0000,-7.9045) (-1.0000,-8.0602) (-1.0000,-8.2188) (-1.0000,-8.3805) (-1.0000,-8.5453) (-1.0000,-8.7132) (-1.0000,-8.8843) (-1.0000,-9.0588) (-1.0000,-9.2365) (-1.0000,-9.4177) (-1.0000,-9.6023) (-1.0000,-9.7905) (-1.0000,-9.9822) (-1.0000,-10.1777) (-1.0000,-10.3769) (-1.0000,-10.5800) (-1.0000,-10.7869) (-1.0000,-10.9978) (-1.0000,-11.2128) (-1.0000,-11.4319) (-1.0000,-11.6552) (-1.0000,-11.8828) (-1.0000,-12.1148) (-1.0000,-12.3513) (-1.0000,-12.3513)};
\end{scope}
\draw[dashed,gray] (-4,0) -- (-4,9.16) -- (0,9.16);
\fill[blue!70!black] (-4,9.16) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-4,9.16) {$ -4+j9{,}16 $};
\fill[blue!70!black] (-4,-9.16) circle (2pt);
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\end{tikzpicture}
\end{document}
```

$$G_c(s)=K_p(1+s\tau_d)$$

$$z=\frac1{\tau_d}$$

Com a inserção do controlador:

```tikz
\begin{document}
\begin{tikzpicture}[x=0.462cm,y=0.462cm]
\draw[->] (-18,0) -- (1.5,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-1.6) -- (0,10.9) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-4,0) -- (-4,9.16) -- (0,9.16);
\fill[blue!70!black] (-4,9.16) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-4,9.16) {$ -4+j9{,}16 $};
\draw[red!75!black] (-2,0) -- (-4,9.16);
\draw[red!75!black] (0,0) -- (-4,9.16);
\draw[teal!70!black] (-16.6667,0) -- (-4,9.16);
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-16.6667,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-16.6667,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

$$\theta_0=180^\circ-\tan^{-1}\left(\frac{9{,}16}{4}\right)=113{,}59^\circ$$

$$\theta_1=180^\circ-\tan^{-1}\left(\frac{9{,}16}{2}\right)=102{,}31^\circ$$

$$\theta_z=\tan^{-1}\left(\frac{9{,}16}{z-4}\right)$$

Utilizando a condição de fase, temos:

$$\theta_z\equiv\theta_0+\theta_1+180^\circ\pmod{360^\circ}$$

$$\theta_z\approx35{,}9^\circ\Rightarrow z=4+\frac{\sqrt{84}}{\tan\theta_z}\approx16{,}67$$

$$\boxed{\tau_d=\frac1z=0{,}06\ \mathrm{s}}$$

Utilizando a condição de módulo, temos:

$$|G_{ma}(s)|=1$$

$$G_{ma}(s)=G_c(s)G(s)=\frac{K_p(1+0{,}06s)\times40}{s(s+2)}$$

$$\left.\left|\frac{40K_p(1+0{,}06s)}{s(s+2)}\right|\right|_{s=-4+9{,}16j}=1$$

$$K_p=\left.\frac{|s|\,|s+2|}{40|1+0{,}06s|}\right|_{s=-4+9{,}16j}$$

$$K_p=\frac{10\sqrt{88}}{40|1+0{,}06(-4+j\sqrt{84})|}=2{,}5$$

$$\boxed{G_c(s)=2{,}5+0{,}15s}$$

Verificação: $T(s)=(6s+100)/(s^2+8s+100)$, com os polos desejados. O zero altera a resposta: $M_p\approx31{,}3\%$ e $t_s(2\%)\approx0{,}97\,\mathrm{s}$. O erro ao degrau é nulo, porém o sobressinal excede 25%.

**Alternativa revisada para limites máximos:** $G_c(s)=1+0{,}28s$, obtida por ajuste da resposta completa, com desempenho indicado na tabela final.

### Exemplo adicional

Considere um sistema dado por:

$$G(s)=\frac1{s(s+4)(s+6)},\qquad R(s)=\frac1s$$

$$\zeta=0{,}456,\qquad\omega_n=5\ \text{rad/s}$$

**Solução:** polos dominantes.

$$s=-0{,}456\times5\pm5\sqrt{1-(0{,}456)^2}\,j$$

$$s=-2{,}3\pm4{,}45j$$

Diagrama dos vetores de fase no polo desejado:

```tikz
\begin{document}
\begin{tikzpicture}[x=0.952cm,y=0.952cm]
\draw[->] (-7,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.9) -- (0,5.4) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-2.28,0) -- (-2.28,4.45) -- (0,4.45);
\fill[blue!70!black] (-2.28,4.45) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2.28,4.45) {$ -2{,}28+j4{,}45 $};
\draw[red!75!black] (-6,0) -- (-2.28,4.45);
\draw[red!75!black] (-4,0) -- (-2.28,4.45);
\draw[red!75!black] (0,0) -- (-2.28,4.45);
\draw[teal!70!black] (-5.2700,0) -- (-2.28,4.45);
\draw[red!75!black,thick] (-6,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-6,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-6,0) {$ -6 $};
\draw[red!75!black,thick] (-4,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-4,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-4,0) {$ -4 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-5.2700,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-5.2700,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

Com os valores não arredondados, $s_d=-2{,}28+j4{,}4499$. Pela condição de fase, $\theta_z\equiv\angle s_d+\angle(s_d+4)+\angle(s_d+6)+180^\circ\pmod{360^\circ}$.

A condição de módulo fornece $K_p=|s_d(s_d+4)(s_d+6)|/|1+s_d\tau_d|$. Uma conferência exata por comparação de coeficientes evita propagar arredondamentos:

$$\Delta(s)=s^3+10s^2+(24+K_d)s+K_p=(s+5{,}44)(s^2+4{,}56s+25)$$

$$\boxed{K_p=136,\qquad K_d=25{,}8064}$$

$$\boxed{\tau_d=0{,}18975\ \mathrm{s},\qquad z=5{,}2700}$$

A malha fechada tem os polos desejados, além do polo $-5{,}44$. O diagrama é aproximado. As fórmulas de segunda ordem não determinam exatamente a resposta com esse zero.

## Controlador proporcional-integral (PI)

A atuação do controlador PI corresponde à soma de uma ação proporcional com uma ação integral. Para o controlador PI, a relação entre o sinal de controle e o erro é dada por:

$$u(t)=K_p\left(e(t)+\frac1{\tau_i}\int_0^t e(\tau)\,d\tau\right)$$

A função de transferência do controlador PI é dada por:

$$U(s)=\frac{K_ps+K_i}{s}E(s),\qquad K_i=\frac{K_p}{\tau_i}$$

Baseado na equação acima, temos um polo na origem ($s=0$) e zero ($s=-1/\tau_i$).

Representando no plano complexo $s$, temos:

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-4.2,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,1.3) node[above] {$\mathrm{Im}$};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-3,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-3,0) {$ -1/\tau_i $};
\end{tikzpicture}
\end{document}
```

**Implementação analógica:** o controlador PI pode ser implementado pelo seguinte circuito:

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (2.960,1.750) -- (3.039,1.865) -- (3.117,1.635) -- (3.196,1.865) -- (3.275,1.635) -- (3.354,1.865) -- (3.433,1.635) -- (3.511,1.865) -- (3.590,1.750) -- (3.800,1.750);\node[above=3pt] at (3.275,1.87) {$ R_2 $};
\draw (3.8,1.75) -- (4.145,1.75) (4.305,1.75) -- (4.65,1.75);\draw[thick] (4.145,1.55) -- (4.145,1.95) (4.305,1.55) -- (4.305,1.95);\node[above=3pt] at (4.225,1.95) {$ C $};
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

$$Z_1(s)=R_1$$

$$Z_2(s)=R_2+\frac1{sC}=\frac{1+sR_2C}{sC}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{\frac{1+sR_2C}{sC}}{R_1}=\frac{1+sR_2C}{sR_1C}$$

Multiplicando a equação acima por $1/(R_2C)$, temos que:

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{(1+sR_2C)\times1/(R_2C)}{(sR_1C)\times1/(R_2C)}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{s+1/(R_2C)}{sR_1/R_2}$$

$$\frac{V_{out}}{V_{in}}=\frac{R_2}{R_1}\left(\frac{s+1/(R_2C)}s\right)$$

$$K_p=\frac{R_2}{R_1},\qquad\tau_i=R_2C$$

$$G_c(s)=K_p\frac{s+1/\tau_i}{s}$$

### Projeto de controlador PI

Considere um sistema dado pela seguinte função de transferência:

$$G(s)=\frac{10}{(s+2)(s+5)}$$

Projete um controlador PI de modo que a resposta do sistema em malha fechada com o controlador, para uma entrada degrau unitário, tenha:

1. Erro nulo em regime permanente.
2. Tempo de acomodação $t_s(5\%)=1{,}5\,s$.
3. Máximo sobressinal $M_p(\%)=0{,}63\%$ (para o modelo padrão de segunda ordem, $\zeta\approx0{,}850$).

**Solução:** planta tipo 0 e $R(s)=1/s$. Para preservar o diagrama e o método das anotações, o projeto geométrico a seguir utiliza o valor aproximado original $\zeta=0{,}857$ e os polos arredondados $-2\pm1{,}2j$. A validação do sobressinal real é feita separadamente.

Polos dominantes:

$$s=-\zeta\omega_n\pm\omega_n\sqrt{1-\zeta^2}\,j$$

$$t_s(5\%)=\frac3{\zeta\omega_n}\Rightarrow1{,}5=\frac3{\zeta\omega_n}\Rightarrow\zeta\omega_n=2$$

$$\omega_n=\frac2\zeta=\frac2{0{,}857}=2{,}33\ \text{rad/s}$$

$$s=-2\pm2{,}33\sqrt{1-0{,}857^2}\,j$$

$$s=-2\pm1{,}2j$$

**Sem controlador:**

```tikz
\begin{document}
\begin{tikzpicture}[x=1.154cm,y=1.154cm]
\draw[->] (-6.2,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-2.6) -- (0,2.6) node[above] {$\mathrm{Im}$};
\begin{scope}\clip (-6.2,-2.6) rectangle (1,2.6);
\draw[blue!70!black,thick] plot coordinates {(-5.0000,0.0000) (-4.9661,0.0000) (-4.9198,0.0000) (-4.8719,0.0000) (-4.8222,0.0000) (-4.7706,0.0000) (-4.7168,0.0000) (-4.6606,0.0000) (-4.6014,0.0000) (-4.5389,0.0000) (-4.4724,0.0000) (-4.4010,0.0000) (-4.3234,0.0000) (-4.2377,0.0000) (-4.1407,0.0000) (-4.0260,0.0000) (-3.8780,0.0000) (-3.6500,0.0000) (-3.5000,0.0000) (-3.5000,0.1560) (-3.5000,0.3976) (-3.5000,0.5403) (-3.5000,0.6524) (-3.5000,0.7480) (-3.5000,0.8326) (-3.5000,0.9094) (-3.5000,0.9802) (-3.5000,1.0462) (-3.5000,1.1083) (-3.5000,1.1671) (-3.5000,1.2231) (-3.5000,1.2766) (-3.5000,1.3279) (-3.5000,1.3774) (-3.5000,1.4251) (-3.5000,1.4713) (-3.5000,1.5161) (-3.5000,1.5596) (-3.5000,1.6019) (-3.5000,1.6431) (-3.5000,1.6833) (-3.5000,1.7226) (-3.5000,1.7610) (-3.5000,1.7986) (-3.5000,1.8354) (-3.5000,1.8715) (-3.5000,1.9069) (-3.5000,1.9417) (-3.5000,1.9758) (-3.5000,2.0094) (-3.5000,2.0424) (-3.5000,2.0749) (-3.5000,2.1069) (-3.5000,2.1384) (-3.5000,2.1695) (-3.5000,2.2001) (-3.5000,2.2303) (-3.5000,2.2601) (-3.5000,2.2895) (-3.5000,2.3185) (-3.5000,2.3472) (-3.5000,2.3755) (-3.5000,2.4035) (-3.5000,2.4312) (-3.5000,2.4585) (-3.5000,2.4856) (-3.5000,2.5123) (-3.5000,2.5388) (-3.5000,2.5650) (-3.5000,2.5910) (-3.5000,2.6167) (-3.5000,2.6421) (-3.5000,2.6673) (-3.5000,2.6923) (-3.5000,2.7170) (-3.5000,2.7415) (-3.5000,2.7658) (-3.5000,2.7857) (-3.5000,2.8552) (-3.5000,2.9256) (-3.5000,2.9971) (-3.5000,3.0696) (-3.5000,3.1431) (-3.5000,3.2178) (-3.5000,3.2936) (-3.5000,3.3705) (-3.5000,3.4486) (-3.5000,3.5280) (-3.5000,3.6086) (-3.5000,3.6906) (-3.5000,3.7738) (-3.5000,3.8584) (-3.5000,3.9444) (-3.5000,4.0318) (-3.5000,4.1207) (-3.5000,4.2110) (-3.5000,4.3029) (-3.5000,4.3964) (-3.5000,4.4914) (-3.5000,4.5881) (-3.5000,4.5881)};
\draw[blue!70!black,thick] plot coordinates {(-2.0000,0.0000) (-2.0339,0.0000) (-2.0802,0.0000) (-2.1281,0.0000) (-2.1778,0.0000) (-2.2294,0.0000) (-2.2832,0.0000) (-2.3394,0.0000) (-2.3986,0.0000) (-2.4611,0.0000) (-2.5276,0.0000) (-2.5990,0.0000) (-2.6766,0.0000) (-2.7623,0.0000) (-2.8593,0.0000) (-2.9740,0.0000) (-3.1220,0.0000) (-3.3500,0.0000) (-3.5000,0.0000) (-3.5000,-0.1560) (-3.5000,-0.3976) (-3.5000,-0.5403) (-3.5000,-0.6524) (-3.5000,-0.7480) (-3.5000,-0.8326) (-3.5000,-0.9094) (-3.5000,-0.9802) (-3.5000,-1.0462) (-3.5000,-1.1083) (-3.5000,-1.1671) (-3.5000,-1.2231) (-3.5000,-1.2766) (-3.5000,-1.3279) (-3.5000,-1.3774) (-3.5000,-1.4251) (-3.5000,-1.4713) (-3.5000,-1.5161) (-3.5000,-1.5596) (-3.5000,-1.6019) (-3.5000,-1.6431) (-3.5000,-1.6833) (-3.5000,-1.7226) (-3.5000,-1.7610) (-3.5000,-1.7986) (-3.5000,-1.8354) (-3.5000,-1.8715) (-3.5000,-1.9069) (-3.5000,-1.9417) (-3.5000,-1.9758) (-3.5000,-2.0094) (-3.5000,-2.0424) (-3.5000,-2.0749) (-3.5000,-2.1069) (-3.5000,-2.1384) (-3.5000,-2.1695) (-3.5000,-2.2001) (-3.5000,-2.2303) (-3.5000,-2.2601) (-3.5000,-2.2895) (-3.5000,-2.3185) (-3.5000,-2.3472) (-3.5000,-2.3755) (-3.5000,-2.4035) (-3.5000,-2.4312) (-3.5000,-2.4585) (-3.5000,-2.4856) (-3.5000,-2.5123) (-3.5000,-2.5388) (-3.5000,-2.5650) (-3.5000,-2.5910) (-3.5000,-2.6167) (-3.5000,-2.6421) (-3.5000,-2.6673) (-3.5000,-2.6923) (-3.5000,-2.7170) (-3.5000,-2.7415) (-3.5000,-2.7658) (-3.5000,-2.7857) (-3.5000,-2.8552) (-3.5000,-2.9256) (-3.5000,-2.9971) (-3.5000,-3.0696) (-3.5000,-3.1431) (-3.5000,-3.2178) (-3.5000,-3.2936) (-3.5000,-3.3705) (-3.5000,-3.4486) (-3.5000,-3.5280) (-3.5000,-3.6086) (-3.5000,-3.6906) (-3.5000,-3.7738) (-3.5000,-3.8584) (-3.5000,-3.9444) (-3.5000,-4.0318) (-3.5000,-4.1207) (-3.5000,-4.2110) (-3.5000,-4.3029) (-3.5000,-4.3964) (-3.5000,-4.4914) (-3.5000,-4.5881) (-3.5000,-4.5881)};
\end{scope}
\draw[dashed,gray] (-2,0) -- (-2,1.2) -- (0,1.2);
\fill[blue!70!black] (-2,1.2) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2,1.2) {$ -2+j1{,}2 $};
\fill[blue!70!black] (-2,-1.2) circle (2pt);
\draw[red!75!black,thick] (-5,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-5,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-5,0) {$ -5 $};
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\end{tikzpicture}
\end{document}
```

**Com controlador PI:** o traçado original do LGR é aproximado; o zero refinado está em $-2{,}19355$.

```tikz
\begin{document}
\begin{tikzpicture}[x=1.154cm,y=1.154cm]
\draw[->] (-6.2,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-2.6) -- (0,2.6) node[above] {$\mathrm{Im}$};
\begin{scope}\clip (-6.2,-2.6) rectangle (1,2.6);
\draw[blue!70!black,thick] plot coordinates {(-5.0000,0.0000) (-4.9811,0.0000) (-4.9556,0.0000) (-4.9299,0.0000) (-4.9040,0.0000) (-4.8779,0.0000) (-4.8514,0.0000) (-4.8247,0.0000) (-4.7978,0.0000) (-4.7706,0.0000) (-4.7430,0.0000) (-4.7152,0.0000) (-4.6871,0.0000) (-4.6586,0.0000) (-4.6299,0.0000) (-4.6008,0.0000) (-4.5713,0.0000) (-4.5415,0.0000) (-4.5114,0.0000) (-4.4808,0.0000) (-4.4499,0.0000) (-4.4185,0.0000) (-4.3867,0.0000) (-4.3545,0.0000) (-4.3218,0.0000) (-4.2887,0.0000) (-4.2550,0.0000) (-4.2209,0.0000) (-4.1862,0.0000) (-4.1523,0.0000) (-4.1420,0.0000) (-4.1331,0.0000) (-4.1061,0.0000) (-4.0696,0.0000) (-4.0324,0.0000) (-3.9945,0.0000) (-3.9560,0.0000) (-3.9168,0.0000) (-3.8769,0.0000) (-3.8362,0.0000) (-3.7947,0.0000) (-3.7524,0.0000) (-3.7093,0.0000) (-3.6653,0.0000) (-3.6204,0.0000) (-3.5747,0.0000) (-3.5281,0.0000) (-3.4807,0.0000) (-3.4324,0.0000) (-3.3834,0.0000) (-3.3338,0.0000) (-3.2836,0.0000) (-3.2331,0.0000) (-3.1825,0.0000) (-3.1321,0.0000) (-3.0822,0.0000) (-3.0333,0.0000) (-2.9856,0.0000) (-2.9397,0.0000) (-2.8959,0.0000) (-2.8543,0.0000) (-2.8154,0.0000) (-2.7790,0.0000) (-2.7454,0.0000) (-2.7143,0.0000) (-2.6857,0.0000) (-2.6594,0.0000) (-2.6352,0.0000) (-2.6131,0.0000) (-2.5928,0.0000) (-2.5740,0.0000) (-2.5568,0.0000) (-2.5409,0.0000) (-2.5262,0.0000) (-2.5126,0.0000) (-2.5000,0.0000) (-2.4882,0.0000) (-2.4791,0.0000) (-2.4507,0.0000) (-2.4262,0.0000) (-2.4051,0.0000) (-2.3866,0.0000) (-2.3703,0.0000) (-2.3559,0.0000) (-2.3431,0.0000) (-2.3316,0.0000) (-2.3212,0.0000) (-2.3119,0.0000) (-2.3034,0.0000) (-2.2957,0.0000) (-2.2886,0.0000) (-2.2821,0.0000) (-2.2761,0.0000) (-2.2706,0.0000) (-2.2655,0.0000) (-2.2608,0.0000) (-2.2565,0.0000) (-2.2524,0.0000) (-2.2486,0.0000) (-2.2450,0.0000) (-2.2417,0.0000) (-2.2386,0.0000) (-2.2357,0.0000) (-2.2330,0.0000) (-2.2304,0.0000) (-2.2280,0.0000) (-2.2257,0.0000) (-2.2236,0.0000) (-2.2215,0.0000) (-2.2196,0.0000) (-2.2178,0.0000) (-2.2161,0.0000) (-2.2145,0.0000) (-2.2129,0.0000) (-2.2115,0.0000) (-2.2101,0.0000) (-2.2088,0.0000) (-2.2075,0.0000) (-2.2063,0.0000) (-2.2052,0.0000) (-2.2041,0.0000) (-2.2031,0.0000) (-2.2021,0.0000) (-2.2012,0.0000) (-2.2003,0.0000) (-2.1994,0.0000) (-2.1986,0.0000) (-2.1978,0.0000) (-2.1971,0.0000) (-2.1964,0.0000) (-2.1957,0.0000) (-2.1951,0.0000) (-2.1945,0.0000) (-2.1939,0.0000) (-2.1933,0.0000) (-2.1928,0.0000) (-2.1923,0.0000) (-2.1918,0.0000) (-2.1913,0.0000) (-2.1908,0.0000) (-2.1904,0.0000) (-2.1900,0.0000) (-2.1896,0.0000) (-2.1892,0.0000) (-2.1889,0.0000) (-2.1885,0.0000) (-2.1882,0.0000) (-2.1879,0.0000) (-2.1875,0.0000) (-2.1872,0.0000) (-2.1870,0.0000) (-2.1867,0.0000) (-2.1864,0.0000) (-2.1862,0.0000) (-2.1859,0.0000) (-2.1857,0.0000) (-2.1855,0.0000) (-2.1853,0.0000) (-2.1851,0.0000) (-2.1849,0.0000) (-2.1847,0.0000) (-2.1845,0.0000) (-2.1843,0.0000) (-2.1842,0.0000) (-2.1840,0.0000) (-2.1838,0.0000) (-2.1837,0.0000) (-2.1836,0.0000) (-2.1834,0.0000) (-2.1833,0.0000) (-2.1832,0.0000) (-2.1830,0.0000) (-2.1829,0.0000) (-2.1828,0.0000) (-2.1827,0.0000) (-2.1826,0.0000) (-2.1825,0.0000) (-2.1824,0.0000) (-2.1823,0.0000) (-2.1822,0.0000) (-2.1821,0.0000) (-2.1821,0.0000) (-2.1820,0.0000) (-2.1819,0.0000) (-2.1818,0.0000) (-2.1818,0.0000) (-2.1817,0.0000) (-2.1816,0.0000) (-2.1816,0.0000) (-2.1815,0.0000) (-2.1815,0.0000) (-2.1814,0.0000) (-2.1813,0.0000) (-2.1813,0.0000) (-2.1812,0.0000) (-2.1812,0.0000) (-2.1812,0.0000) (-2.1811,0.0000) (-2.1811,0.0000) (-2.1810,0.0000) (-2.1810,0.0000) (-2.1809,0.0000) (-2.1809,0.0000) (-2.1809,0.0000) (-2.1808,0.0000) (-2.1808,0.0000) (-2.1808,0.0000) (-2.1808,0.0000) (-2.1807,0.0000) (-2.1807,0.0000) (-2.1807,0.0000) (-2.1806,0.0000) (-2.1806,0.0000) (-2.1806,0.0000) (-2.1806,0.0000) (-2.1806,0.0000) (-2.1805,0.0000) (-2.1805,0.0000) (-2.1805,0.0000) (-2.1805,0.0000) (-2.1805,0.0000) (-2.1804,0.0000) (-2.1804,0.0000) (-2.1804,0.0000) (-2.1804,0.0000) (-2.1804,0.0000) (-2.1804,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1803,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1802,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1801,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000) (-2.1800,0.0000)};
\draw[blue!70!black,thick] plot coordinates {(-2.0000,0.0000) (-1.9969,0.0000) (-1.9927,0.0000) (-1.9882,0.0000) (-1.9835,0.0000) (-1.9786,0.0000) (-1.9734,0.0000) (-1.9679,0.0000) (-1.9621,0.0000) (-1.9559,0.0000) (-1.9494,0.0000) (-1.9425,0.0000) (-1.9351,0.0000) (-1.9272,0.0000) (-1.9187,0.0000) (-1.9096,0.0000) (-1.8997,0.0000) (-1.8891,0.0000) (-1.8774,0.0000) (-1.8647,0.0000) (-1.8507,0.0000) (-1.8352,0.0000) (-1.8178,0.0000) (-1.7981,0.0000) (-1.7755,0.0000) (-1.7491,0.0000) (-1.7172,0.0000) (-1.6769,0.0000) (-1.6216,0.0000) (-1.5274,0.0000) (-1.4323,0.0000) (-1.4334,0.0960) (-1.4469,0.1927) (-1.4652,0.2734) (-1.4838,0.3357) (-1.5027,0.3888) (-1.5220,0.4360) (-1.5416,0.4791) (-1.5616,0.5193) (-1.5819,0.5572) (-1.6027,0.5933) (-1.6238,0.6280) (-1.6454,0.6616) (-1.6674,0.6944) (-1.6898,0.7266) (-1.7126,0.7583) (-1.7359,0.7897) (-1.7597,0.8210) (-1.7838,0.8524) (-1.8083,0.8839) (-1.8331,0.9158) (-1.8582,0.9482) (-1.8835,0.9812) (-1.9088,1.0150) (-1.9340,1.0496) (-1.9589,1.0852) (-1.9834,1.1217) (-2.0072,1.1592) (-2.0301,1.1975) (-2.0521,1.2367) (-2.0728,1.2765) (-2.0923,1.3168) (-2.1105,1.3574) (-2.1273,1.3980) (-2.1429,1.4387) (-2.1572,1.4791) (-2.1703,1.5193) (-2.1824,1.5591) (-2.1934,1.5984) (-2.2036,1.6372) (-2.2130,1.6754) (-2.2216,1.7132) (-2.2295,1.7503) (-2.2369,1.7869) (-2.2437,1.8229) (-2.2500,1.8583) (-2.2559,1.8932) (-2.2604,1.9216) (-2.2747,2.0196) (-2.2869,2.1171) (-2.2975,2.2142) (-2.3067,2.3110) (-2.3149,2.4077) (-2.3221,2.5042) (-2.3285,2.6008) (-2.3342,2.6976) (-2.3394,2.7946) (-2.3441,2.8920) (-2.3483,2.9899) (-2.3522,3.0884) (-2.3557,3.1874) (-2.3589,3.2872) (-2.3619,3.3878) (-2.3647,3.4893) (-2.3672,3.5917) (-2.3696,3.6951) (-2.3718,3.7995) (-2.3738,3.9051) (-2.3757,4.0119) (-2.3775,4.1199) (-2.3791,4.2292) (-2.3807,4.3399) (-2.3821,4.4520) (-2.3835,4.5656) (-2.3838,4.5942)};
\draw[blue!70!black,thick] plot coordinates {(0.0000,0.0000) (-0.0220,0.0000) (-0.0517,0.0000) (-0.0818,0.0000) (-0.1125,0.0000) (-0.1436,0.0000) (-0.1752,0.0000) (-0.2074,0.0000) (-0.2401,0.0000) (-0.2735,0.0000) (-0.3076,0.0000) (-0.3423,0.0000) (-0.3778,0.0000) (-0.4142,0.0000) (-0.4514,0.0000) (-0.4897,0.0000) (-0.5289,0.0000) (-0.5694,0.0000) (-0.6112,0.0000) (-0.6545,0.0000) (-0.6994,0.0000) (-0.7463,0.0000) (-0.7955,0.0000) (-0.8474,0.0000) (-0.9027,0.0000) (-0.9623,0.0000) (-1.0278,0.0000) (-1.1022,0.0000) (-1.1922,0.0000) (-1.3203,0.0000) (-1.4257,0.0000) (-1.4334,-0.0960) (-1.4469,-0.1927) (-1.4652,-0.2734) (-1.4838,-0.3357) (-1.5027,-0.3888) (-1.5220,-0.4360) (-1.5416,-0.4791) (-1.5616,-0.5193) (-1.5819,-0.5572) (-1.6027,-0.5933) (-1.6238,-0.6280) (-1.6454,-0.6616) (-1.6674,-0.6944) (-1.6898,-0.7266) (-1.7126,-0.7583) (-1.7359,-0.7897) (-1.7597,-0.8210) (-1.7838,-0.8524) (-1.8083,-0.8839) (-1.8331,-0.9158) (-1.8582,-0.9482) (-1.8835,-0.9812) (-1.9088,-1.0150) (-1.9340,-1.0496) (-1.9589,-1.0852) (-1.9834,-1.1217) (-2.0072,-1.1592) (-2.0301,-1.1975) (-2.0521,-1.2367) (-2.0728,-1.2765) (-2.0923,-1.3168) (-2.1105,-1.3574) (-2.1273,-1.3980) (-2.1429,-1.4387) (-2.1572,-1.4791) (-2.1703,-1.5193) (-2.1824,-1.5591) (-2.1934,-1.5984) (-2.2036,-1.6372) (-2.2130,-1.6754) (-2.2216,-1.7132) (-2.2295,-1.7503) (-2.2369,-1.7869) (-2.2437,-1.8229) (-2.2500,-1.8583) (-2.2559,-1.8932) (-2.2604,-1.9216) (-2.2747,-2.0196) (-2.2869,-2.1171) (-2.2975,-2.2142) (-2.3067,-2.3110) (-2.3149,-2.4077) (-2.3221,-2.5042) (-2.3285,-2.6008) (-2.3342,-2.6976) (-2.3394,-2.7946) (-2.3441,-2.8920) (-2.3483,-2.9899) (-2.3522,-3.0884) (-2.3557,-3.1874) (-2.3589,-3.2872) (-2.3619,-3.3878) (-2.3647,-3.4893) (-2.3672,-3.5917) (-2.3696,-3.6951) (-2.3718,-3.7995) (-2.3738,-3.9051) (-2.3757,-4.0119) (-2.3775,-4.1199) (-2.3791,-4.2292) (-2.3807,-4.3399) (-2.3821,-4.4520) (-2.3835,-4.5656) (-2.3838,-4.5942)};
\end{scope}
\draw[dashed,gray] (-2,0) -- (-2,1.2) -- (0,1.2);
\fill[blue!70!black] (-2,1.2) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2,1.2) {$ -2+j1{,}2 $};
\fill[blue!70!black] (-2,-1.2) circle (2pt);
\draw[red!75!black,thick] (-5,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-5,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-5,0) {$ -5 $};
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-2.19355,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-2.19355,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-6,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,2.2) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-2,0) -- (-2,1.2) -- (0,1.2);
\fill[blue!70!black] (-2,1.2) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2,1.2) {$ -2+j1{,}2 $};
\draw[red!75!black] (-5,0) -- (-2,1.2);
\draw[red!75!black] (-2,0) -- (-2,1.2);
\draw[red!75!black] (0,0) -- (-2,1.2);
\draw[teal!70!black] (-2.19355,0) -- (-2,1.2);
\draw[red!75!black,thick] (-5,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-5,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-5,0) {$ -5 $};
\draw[red!75!black,thick] (-2,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-2,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-2,0) {$ -2 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-2.19355,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-2.19355,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

$$\theta_0=180^\circ-\arctan\left(\frac{1{,}2}{2}\right)=149{,}03^\circ$$

$$\theta_1=90^\circ$$

$$\theta_2=\arctan\left(\frac{1{,}2}{3}\right)=21{,}8^\circ$$

$$\theta_z=\tan^{-1}\left(\frac{1{,}2}{z-2}\right)$$

$$\theta_z\equiv149{,}03^\circ+90^\circ+21{,}8^\circ+180^\circ\pmod{360^\circ}$$

$$\theta_z\approx80{,}83^\circ,\qquad z=2+\frac{1{,}2}{\tan\theta_z}\approx2{,}194$$

**Condição de módulo:**

$$K_p=\left.\frac{|s|\,|s+2|\,|s+5|}{10|s+z|}\right|_{s=-2+1{,}2j}=0{,}744$$

Conferindo pelo polinômio característico:

$$\Delta(s)=s^3+7s^2+(10+10K_p)s+10K_i=(s+3)(s^2+4s+5{,}44)$$

$$\boxed{K_p=0{,}744,\qquad K_i=1{,}632,\qquad G_c(s)=0{,}744+\frac{1{,}632}{s}}$$

A resposta completa apresenta erro final nulo, $t_s(5\%)\approx1{,}33\,\mathrm{s}$ e $M_p\approx1{,}51\%$, superior a 0,63%. A aproximação de segunda ordem não é suficiente.

**Alternativa revisada para limites máximos:** $G_c(s)=1{,}7+2{,}5/s$, obtida por ajuste numérico e verificada na tabela final.

### Exemplo com entrada rampa unitária

Considerando um sistema representado pela seguinte função de transferência:

$$G(s)=\frac1{s(s+4)}$$

Considerando uma entrada do tipo rampa unitária, projete um controlador PI de modo que a resposta do sistema em malha fechada tenha:

1. Erro nulo em regime permanente.
2. Tempo de acomodação $t_s(5\%)=2\,s$.
3. Máximo sobressinal $M_p=10\%$ ($\zeta\approx0{,}6$).

**Ressalva:** para rampa, a saída cresce indefinidamente; o sobressinal percentual e o tempo de acomodação usuais do degrau não estão definidos da mesma forma. A seguir preserva-se o projeto geométrico original como meta de polos, e verifica-se o erro de rastreamento. Se forem exigidas métricas de rampa, é preciso definir a banda e a grandeza de referência.

**1. Polos dominantes**

$$t_s=\frac3{\zeta\omega_n}\Rightarrow2=\frac3{\zeta\omega_n}\Rightarrow\zeta\omega_n=1{,}5$$

$$\boxed{\omega_n=\frac{1{,}5}{0{,}6}=2{,}5\ \text{rad/s}}$$

$$s=-\zeta\omega_n\pm\omega_n\sqrt{1-\zeta^2}\,j$$

$$s=-1{,}5\pm2j$$

**2. LGR**

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-5,0) -- (1.1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,2.8) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-1.5,0) -- (-1.5,2) -- (0,2);
\fill[blue!70!black] (-1.5,2) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-1.5,2) {$ -1{,}5+j2 $};
\draw[red!75!black] (-4,0) -- (-1.5,2);
\draw[red!75!black] (0,0) -- (-1.5,2);
\draw[teal!70!black] (-0.675676,0) -- (-1.5,2);
\draw[red!75!black,thick] (-4,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-4,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-4,0) {$ -4 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0\ (\times 2) $};
\draw[teal!70!black,thick,fill=white] (-0.675676,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-0.675676,0) {$ -z $};
\end{tikzpicture}
\end{document}
```

Condição de fase:

$$\theta_0=180^\circ-\tan^{-1}\left(\frac2{1{,}5}\right)=126{,}87^\circ$$

$$\theta_1=\tan^{-1}\left(\frac2{2{,}5}\right)=38{,}67^\circ$$

$$\theta_z=180^\circ-\tan^{-1}\left(\frac2{1{,}5-z}\right)$$

$$\theta_z\equiv2(126{,}87^\circ)+38{,}66^\circ+180^\circ\pmod{360^\circ}\approx112{,}40^\circ$$

$$z=1{,}5+\frac{2}{\tan\theta_z}\approx0{,}6757$$

**Condição de módulo:**

$$K_p=\left.\frac{|s|^2|s+4|}{|s+z|}\right|_{s=-1{,}5+2j}=9{,}25$$

Conferindo: $\Delta(s)=s^3+4s^2+K_ps+K_i=(s+1)(s^2+3s+6{,}25)$.

$$\boxed{G_c(s)=9{,}25+\frac{6{,}25}{s}}$$

O sistema é tipo 2, estável e possui erro final nulo para rampa unitária. Entretanto, o terceiro polo $-1$ está mais próximo do eixo imaginário que o par escolhido; portanto, o par não é dominante por localização. Se as especificações fossem de degrau, o projeto também não as atenderia ($M_p\approx33{,}4\%$, $t_s(5\%)\approx2{,}62\,\mathrm{s}$).

## Controlador PID

Une as ações de controle proporcional, integral e derivativo, atuando tanto no período transitório quanto no regime permanente. Matematicamente, temos:

$$u(t)=K_p\left(e(t)+\frac1{\tau_i}\int_0^t e(\tau)\,d\tau+\tau_d\frac{de(t)}{dt}\right)$$

Aplicando Laplace, temos:

$$G_c(s)=K_p\left(1+\frac1{\tau_is}+\tau_ds\right)$$

$$G_c(s)=K_p+\frac{K_i}{s}+K_ds,\qquad K_i=\frac{K_p}{\tau_i},\qquad K_d=K_p\tau_d$$

$$G_c(s)=\frac{K_p\tau_i\tau_ds^2+K_p\tau_is+K_p}{\tau_is}$$

- Dois zeros (contando multiplicidade, para ganhos não nulos).
- Um polo na origem.

O PID ideal é impróprio e a implementação prática exige filtragem da derivada; a integral pode exigir anti-windup quando há saturação.
Considerando zeros reais e iguais, temos:

$$s_{1,2}=\frac{-\tau_i\pm\sqrt{\tau_i^2-4\tau_i\tau_d}}{2\tau_i\tau_d}$$

$$\tau_i=4\tau_d$$

Representando no plano complexo, temos zeros coincidentes em $-1/(2\tau_d)$.

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-4.3,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.8) -- (0,1.3) node[above] {$\mathrm{Im}$};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[teal!70!black,thick,fill=white] (-3,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-3,0) {$ -1/(2\tau_d)\ (\times 2) $};
\end{tikzpicture}
\end{document}
```

### Implementação analógica do PID

Circuito com dois estágios:

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (.4,.28) -- (.4,1.05) (2.55,.28) -- (2.55,1.05);
\draw (0.4,1.05) -- (1.3949999999999998,1.05) (1.555,1.05) -- (2.55,1.05);\draw[thick] (1.3949999999999998,0.8500000000000001) -- (1.3949999999999998,1.25) (1.555,0.8500000000000001) -- (1.555,1.25);\node[above=3pt] at (1.4749999999999999,1.25) {$ C_1 $};
\fill (.4,.28) circle (1.3pt);\fill (2.55,.28) circle (1.3pt);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (2.960,1.750) -- (3.039,1.865) -- (3.117,1.635) -- (3.196,1.865) -- (3.275,1.635) -- (3.354,1.865) -- (3.433,1.635) -- (3.511,1.865) -- (3.590,1.750) -- (3.800,1.750);\node[above=3pt] at (3.275,1.87) {$ R_2 $};
\draw (3.8,1.75) -- (4.145,1.75) (4.305,1.75) -- (4.65,1.75);\draw[thick] (4.145,1.55) -- (4.145,1.95) (4.305,1.55) -- (4.305,1.95);\node[above=3pt] at (4.225,1.95) {$ C_2 $};
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{\frac{1+sR_2C_2}{sC_2}}{\frac{R_1}{1+sR_1C_1}}=\frac{1+sR_2C_2}{sC_2}\frac{1+sR_1C_1}{R_1}$$

$$=\frac{1+sR_1C_1+sR_2C_2+R_1R_2C_1C_2s^2}{sR_1C_2}$$

$$=\frac1{sR_1C_2}+\frac{C_1}{C_2}+\frac{R_2}{R_1}+sR_2C_1$$

$$=\frac{C_1}{C_2}+\frac{R_2}{R_1}+\frac1{sR_1C_2}+sR_2C_1$$

$$K_p=\frac{C_1}{C_2}+\frac{R_2}{R_1},\qquad K_i=\frac1{R_1C_2},\qquad K_d=R_2C_1$$

Na forma com constantes de tempo:

$$\boxed{\tau_i=\frac{K_p}{K_i}=K_pR_1C_2=R_1C_1+R_2C_2}$$

$$\boxed{\tau_d=\frac{K_d}{K_p}=\frac{R_2C_1}{C_1/C_2+R_2/R_1}}$$

### Exemplo de projeto PID com cancelamento de polo e zero

Considere um sistema representado por:

$$G(s)=\frac1{(s+1)(s-1)}$$

Projete um controlador PID de modo que a resposta ao degrau unitário tenha:

- Erro nulo.
- Polos dominantes $s=-1\pm\sqrt3j$.

**Solução:**

$$G_c(s)=\frac{K_d(s+z_1)(s+z_2)}s$$

O ganho multiplicador é $K_d$ (coeficiente de $s$ do PID), não $K_p$. Escolhe-se o zero em $-1$ para cancelar apenas o polo estável. Nunca se deve cancelar o polo instável em $+1$ para tentar obter estabilidade interna.

$$G_c(s)=\frac{K_d(s+1)(s+z_2)}s$$

$$G_{ma}(s)=\frac{K_d(s+1)(s+z_2)}{s(s+1)(s-1)}=\frac{K_d(s+z_2)}{s(s-1)}$$

**Condição de fase:**

```tikz
\begin{document}
\begin{tikzpicture}[x=1.200cm,y=1.200cm]
\draw[->] (-2.4,0) -- (2,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.6) -- (0,2.5) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-1,0) -- (-1,1.7320508075688772) -- (0,1.7320508075688772);
\fill[blue!70!black] (-1,1.7320508075688772) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-1,1.7320508075688772) {$ -1+j1{,}73 $};
\draw[red!75!black] (0,0) -- (-1,1.7320508075688772);
\draw[red!75!black] (1,0) -- (-1,1.7320508075688772);
\draw[teal!70!black] (-1.333333,0) -- (-1,1.7320508075688772);
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0 $};
\draw[red!75!black,thick] (1,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (1,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (1,0) {$ 1 $};
\draw[teal!70!black,thick,fill=white] (-1.333333,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-1.333333,0) {$ -z_2 $};
\end{tikzpicture}
\end{document}
```

$$\theta_0=180^\circ-\tan^{-1}\left(\frac{\sqrt3}{1}\right)$$

$$\theta_1=180^\circ-\tan^{-1}\left(\frac{\sqrt3}{2}\right)$$

Ângulos: $120^\circ$ e $139{,}1^\circ$, respectivamente.

$$\theta_{z_2}\equiv120^\circ+139{,}1^\circ+180^\circ\pmod{360^\circ}=79{,}1^\circ$$

$$z_2=1+\frac{\sqrt3}{\tan\theta_{z_2}}\approx1{,}3333$$

**Condição de módulo:**

$$K_d=\left.\frac{|s|\,|s-1|}{|s+z_2|}\right|_{s=-1+\sqrt3j}=3$$

Verificação exata: $s(s-1)+K_d(s+z_2)=s^2+2s+4$, portanto $K_d=3$ e $z_2=4/3$.

$$\boxed{G_c(s)=\frac{3(s+1)(s+4/3)}{s}=7+\frac4s+3s}$$

$$\boxed{K_p=7,\quad K_i=4,\quad K_d=3}$$

A função de transferência reduzida é $T(s)=(3s+4)/(s^2+2s+4)$ e o erro final ao degrau é nulo. O polinômio interno completo contém ainda o modo estável $-1$, cancelado na transferência nominal. Esse cancelamento é sensível a incertezas e não justifica chamar o par de estritamente dominante em toda a dinâmica interna.

### Exemplo adicional de PID com zeros iguais

Considere um sistema dado por:

$$G(s)=\frac1{s(s+4)(s+8)}$$

Considerando uma rampa unitária na entrada, projete um controlador PID de modo que a resposta tenha:

- Erro nulo.
- Polos dominantes $s=-2\pm2\sqrt3j$ .

**Solução:**

$$G_c(s)=\frac{K_d(s+z)^2}s$$

Condição de fase:

```tikz
\begin{document}
\begin{tikzpicture}[x=0.900cm,y=0.900cm]
\draw[->] (-9,0) -- (1,0) node[right] {$\mathrm{Re}$};
\draw[->] (0,-0.9) -- (0,4.5) node[above] {$\mathrm{Im}$};
\draw[dashed,gray] (-2,0) -- (-2,3.4641016151377544) -- (0,3.4641016151377544);
\fill[blue!70!black] (-2,3.4641016151377544) circle (2pt) node[above left] {$ s_d $};
\node[above right,font=\scriptsize,fill=white,inner sep=1pt] at (-2,3.4641016151377544) {$ -2+j3{,}46 $};
\draw[red!75!black] (-8,0) -- (-2,3.4641016151377544);
\draw[red!75!black] (-4,0) -- (-2,3.4641016151377544);
\draw[red!75!black] (0,0) -- (-2,3.4641016151377544);
\draw[teal!70!black] (-2.928203,0) -- (-2,3.4641016151377544);
\draw[red!75!black,thick] (-8,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-8,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-8,0) {$ -8 $};
\draw[red!75!black,thick] (-4,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (-4,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (-4,0) {$ -4 $};
\draw[red!75!black,thick] (0,0) ++(-3pt,-3pt) -- ++(6pt,6pt) (0,0) ++(-3pt,3pt) -- ++(6pt,-6pt);
\node[below=4pt,font=\scriptsize] at (0,0) {$ 0\ (\times 2) $};
\draw[teal!70!black,thick,fill=white] (-2.928203,0) circle (3pt);
\node[above left=3pt,font=\scriptsize] at (-2.928203,0) {$ -z\ (\times 2) $};
\end{tikzpicture}
\end{document}
```

$$2\angle(s+z)\equiv2\angle s+\angle(s+4)+\angle(s+8)+180^\circ\pmod{360^\circ}$$

$$\theta_0=120^\circ,\qquad\theta_{-4}=60^\circ,\qquad\theta_{-8}=30^\circ$$

$$2\theta_z\equiv510^\circ\equiv150^\circ\pmod{360^\circ}$$

Escolhendo $0<\theta_z<180^\circ$, segue $\theta_z=75^\circ$.

$$\boxed{z=2+\frac{2\sqrt3}{\tan75^\circ}\approx2{,}9282}$$

O cálculo do ganho e a conferência dos polos estão na continuação.

### PID com cancelamento de polo e zero — condição de fase e módulo

Revisão do exemplo anterior com cancelamento: a equação de fase deve ser interpretada módulo $360^\circ$. Com $z_2=4/3$ e $K_d=3$, a condição de módulo e a de fase são satisfeitas simultaneamente. O ganho proporcional é $K_p=7$, e não 3, pois

$$\frac{K_d(s+1)(s+z_2)}{s}=K_ds+K_d(1+z_2)+\frac{K_dz_2}{s}$$

$$\boxed{K_p=7,\quad K_i=4,\quad K_d=3}$$

### PID com zeros iguais (continuação)

**Exemplo:** considere um sistema dado por:

$$G(s)=\frac1{s(s+4)(s+8)}$$

Considerando uma rampa unitária na entrada, projete um controlador PID de modo que a resposta tenha:

- Erro nulo.
- Polos dominantes $s=-2\pm2\sqrt3j$.

**Solução:**

$$G_c(s)=\frac{K_d(s+z)^2}s,\qquad z=2+\frac{2\sqrt3}{\tan75^\circ}\approx2{,}928203$$

**Condição de módulo:**

$$G_{ma}(s)=\frac{K_d(s+z)^2}{s^2(s+4)(s+8)}$$

$$K_d=\left.\frac{|s|^2|s+4|\,|s+8|}{|s+z|^2}\right|_{s=-2+2\sqrt3j}\approx34{,}4752$$

Expandindo o PID:

$$G_c(s)=K_ds+2K_dz+\frac{K_dz^2}{s}$$

$$\boxed{K_d\approx34{,}4752,\quad K_p\approx201{,}9008,\quad K_i\approx295{,}6033}$$

O polinômio característico completo é $s^4+12s^3+(32+K_d)s^2+2K_dzs+K_dz^2$. Os polos são $-2\pm j3{,}4641$ e $-4\pm j1{,}5733$; todos são estáveis e o par especificado tem a menor taxa de decaimento. A malha é tipo 2, logo o erro final para rampa unitária é nulo.

### Implementação analógica do PID (continuação)

```tikz
\begin{document}
\begin{tikzpicture}[scale=.92]
\draw (3.05,-.68) -- (3.05,.68) -- (4.5,0) -- cycle;
\node at (3.25,.27) {$-$}; \node at (3.25,-.27) {$+$};
\draw (3.05,-.28) -- (2.6999999999999997,-.28) -- (2.6999999999999997,-.95);
\draw (2.4499999999999997,-.95) -- (2.9499999999999997,-.95) (2.53,-1.05) -- (2.8699999999999997,-1.05) (2.6199999999999997,-1.15) -- (2.78,-1.15);
\draw (7.2,-.68) -- (7.2,.68) -- (8.65,0) -- cycle;
\node at (7.4,.27) {$-$}; \node at (7.4,-.27) {$+$};
\draw (7.2,-.28) -- (6.8500000000000005,-.28) -- (6.8500000000000005,-.95);
\draw (6.6000000000000005,-.95) -- (7.1000000000000005,-.95) (6.68,-1.05) -- (7.0200000000000005,-1.05) (6.7700000000000005,-1.15) -- (6.93,-1.15);
\draw (0,.28) node[left] {$V_{in}$} -- (.4,.28);
\draw (0.400,0.280) -- (0.830,0.280) -- (0.991,0.395) -- (1.152,0.165) -- (1.314,0.395) -- (1.475,0.165) -- (1.636,0.395) -- (1.797,0.165) -- (1.959,0.395) -- (2.120,0.280) -- (2.550,0.280);\node[above=3pt] at (1.4749999999999999,0.4) {$ R_1 $};
\draw (2.55,.28) -- (3.05,.28);
\draw (.4,.28) -- (.4,1.05) (2.55,.28) -- (2.55,1.05);
\draw (0.4,1.05) -- (1.3949999999999998,1.05) (1.555,1.05) -- (2.55,1.05);\draw[thick] (1.3949999999999998,0.8500000000000001) -- (1.3949999999999998,1.25) (1.555,0.8500000000000001) -- (1.555,1.25);\node[above=3pt] at (1.4749999999999999,1.25) {$ C_1 $};
\fill (.4,.28) circle (1.3pt);\fill (2.55,.28) circle (1.3pt);
\draw (2.75,.28) -- (2.75,1.75) (4.65,0) -- (4.65,1.75);
\fill (2.75,.28) circle (1.3pt);
\draw (2.750,1.750) -- (2.960,1.750) -- (3.039,1.865) -- (3.117,1.635) -- (3.196,1.865) -- (3.275,1.635) -- (3.354,1.865) -- (3.433,1.635) -- (3.511,1.865) -- (3.590,1.750) -- (3.800,1.750);\node[above=3pt] at (3.275,1.87) {$ R_2 $};
\draw (3.8,1.75) -- (4.145,1.75) (4.305,1.75) -- (4.65,1.75);\draw[thick] (4.145,1.55) -- (4.145,1.95) (4.305,1.55) -- (4.305,1.95);\node[above=3pt] at (4.225,1.95) {$ C_2 $};
\draw (4.5,0) -- (4.9,0) -- (4.9,.28);
\draw (4.900,0.280) -- (5.270,0.280) -- (5.409,0.395) -- (5.548,0.165) -- (5.686,0.395) -- (5.825,0.165) -- (5.964,0.395) -- (6.103,0.165) -- (6.241,0.395) -- (6.380,0.280) -- (6.750,0.280);\node[above=3pt] at (5.825,0.4) {$ R $};
\draw (6.75,.28) -- (7.2,.28) (6.95,.28) -- (6.95,1.75) (8.85,0) -- (8.85,1.75);
\draw (6.950,1.750) -- (7.330,1.750) -- (7.473,1.865) -- (7.615,1.635) -- (7.757,1.865) -- (7.900,1.635) -- (8.042,1.865) -- (8.185,1.635) -- (8.327,1.865) -- (8.470,1.750) -- (8.850,1.750);\node[above=3pt] at (7.8999999999999995,1.87) {$ R $};
\draw (8.65,0) -- (9.45,0) node[right] {$V_{out}$};
\fill (4.65,0) circle (1.3pt);\fill (6.95,.28) circle (1.3pt);\fill (8.85,0) circle (1.3pt);
\node[font=\small] at (3.5,-1.55) {$1^\circ$ estagio};
\node[font=\small] at (7.65,-1.55) {$2^\circ$ estagio};
\end{tikzpicture}
\end{document}
```

Impedâncias:

$$Z_1(s)=\frac{R_1}{1+sR_1C_1}$$

$$Z_2(s)=\frac{1+sR_2C_2}{sC_2}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{\frac{1+sR_2C_2}{sC_2}}{\frac{R_1}{1+sR_1C_1}}=\frac{1+sR_2C_2}{sC_2}\frac{1+sR_1C_1}{R_1}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{1+sR_1C_1+sR_2C_2+R_1R_2C_1C_2s^2}{sR_1C_2}$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac1{sR_1C_2}+\frac{C_1}{C_2}+\frac{R_2}{R_1}+sR_2C_1$$

$$\frac{V_{out}(s)}{V_{in}(s)}=\frac{C_1}{C_2}+\frac{R_2}{R_1}+\frac1{sR_1C_2}+sR_2C_1$$

$$K_p=\frac{C_1}{C_2}+\frac{R_2}{R_1},\qquad K_i=\frac1{R_1C_2},\qquad K_d=R_2C_1$$

Na forma com constantes de tempo:

$$\boxed{\tau_i=\frac{K_p}{K_i}=K_pR_1C_2=R_1C_1+R_2C_2}$$

$$\boxed{\tau_d=\frac{K_d}{K_p}=\frac{R_2C_1}{C_1/C_2+R_2/R_1}}$$


## Conferência dos projetos por resposta temporal

A tabela distingue a solução geométrica (polos desejados) da verificação de desempenho do modelo completo. Os números são aproximados, calculados com `scipy.signal.step` em malha fechada, com condições iniciais nulas, amostragem temporal de 0,001 s e faixa medida em relação ao valor final. O erro final foi verificado pelo teorema do valor final após conferir a estabilidade. As alternativas numéricas são exemplos de soluções para limites máximos, não os únicos ganhos possíveis nem garantias de robustez para a planta real.

| Projeto | Controlador | $M_p$ | $t_s$ | Erro ao degrau | Parecer |
| --- | --- | ---: | ---: | ---: | --- |
| Avanço — original (ganhos refinados) | $4{,}16(s+2)/(s+5{,}6)$ | 27,40% | 2,05 s (2%) | 0 | Não atende |
| Avanço — alternativa | $26(s+2{,}8)/(s+56)$ | 14,34% | 1,95 s (2%) | 0 | Atende a limites de 16% e 2 s |
| Atraso | $(s+0{,}19)/(s+0{,}01)$ | 0% | 27,62 s (2%) | 5% | Reduz o erro; cauda lenta |
| P — primeiro exemplo (original) | $0{,}93$ | 12,40% | 9,63 s (2%) | 0 | Não atende |
| P — primeiro exemplo (revisado) | $0{,}5$ | 0,66% | 9,23 s (2%) | 0 | Atende |
| P — segundo exemplo | $20{,}4$ | 9,76% | 1,18 s (2%) | 19,69% | Atende aos limites transitórios |
| PD — original (ganhos refinados) | $2{,}5+0{,}15s$ | 31,30% | 0,97 s (2%) | 0 | Não atende |
| PD — alternativa | $1+0{,}28s$ | 5,16% | 0,73 s (2%) | 0 | Atende a limites de 25% e 1 s |
| PI — original (ganhos refinados) | $0{,}744+1{,}632/s$ | 1,51% | 1,33 s (5%) | 0 | Não atende |
| PI — alternativa | $1{,}7+2{,}5/s$ | 0,04% | 0,74 s (5%) | 0 | Atende a limites de 0,63% e 1,5 s |

Nos projetos com rampa, verifica-se separadamente o erro final. Não se aplica diretamente o sobressinal percentual de um degrau à saída de uma rampa.
