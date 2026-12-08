# Sistemas de Controle

Anotações e materiais práticos das disciplinas de **Sistemas de Controle I e II** do curso de Engenharia de Computação da Universidade Federal Rural do Semi-Árido (UFERSA).

O material reúne conceitos teóricos, demonstrações matemáticas, exemplos resolvidos, circuitos e diagramas de controle, transcritos das anotações de aula para Markdown. As equações são escritas em LaTeX e as figuras são reconstruídas em TikZ, sem utilizar recortes dos cadernos originais.

O repositório também reúne anotações, scripts MATLAB, exercícios e modelos Simulink para complementar o estudo teórico com aplicações práticas.

## Portal de estudos

[Acessar Sistemas de Controle](https://enthonyaraujo.github.io/control_systems/) — unidades, equações, diagramas e materiais MATLAB em uma interface de leitura com busca e índice.

## Conteúdo

### Sistemas de Controle I

| Unidade | Tópicos |
| :--- | :--- |
| [Unidade 1](controle-I/Unidade-1.md) | Introdução aos sistemas de controle, transformada de Laplace e modelagem de sistemas elétricos, mecânicos e eletromecânicos. |
| [Unidade 2](controle-I/Unidade-2.md) | Linearização, resposta no domínio do tempo, diagramas de blocos, fórmula de Mason e critério de Routh-Hurwitz. |
| [Unidade 3](controle-I/Unidade-3.md) | Erros em regime permanente, distúrbios, controle digital, transformada Z e critério de Jury. |

### Sistemas de Controle II

| Unidade | Tópicos |
| :--- | :--- |
| [Unidade 1](controle-II/Unidade-1.md) | Lugar geométrico das raízes (LGR), condições de módulo e fase, assíntotas e análise de estabilidade. |
| [Unidade 2](controle-II/Unidade-2.md) | Projeto de controladores por avanço e atraso de fase, controladores P, PI, PD e PID. |
| [Unidade 3](controle-II/Unidade-3.md) | Representação por variáveis de estado, controlabilidade, alocação de polos, observabilidade e observadores de estado. |

### MATLAB e Simulink

| Material | Conteúdo |
| :--- | :--- |
| [Anotações](matlab/anota%C3%A7%C3%B5es.md) | Anotações sobre MATLAB e Simulink aplicados a sistemas de controle. |
| [Códigos](matlab/codigos/) | 12 scripts introdutórios: operações básicas, variáveis, números complexos, vetores, matrizes, funções de transferência, frações parciais, polos e zeros, Laplace, resposta ao degrau, realimentação e conexões em série e paralelo. |
| [Listas de exercícios](matlab/materiais.md) | Resoluções computacionais das listas 1, 5, 6, 7 e 8, com scripts MATLAB, gráficos e modelos Simulink. |

Ao todo, a pasta `matlab/` reúne 25 arquivos MATLAB (`.m`) e 3 modelos Simulink (`.slx`), além das anotações e dos materiais de exercícios.

## Como acessar o material

- **Portal:** [acesse pelo navegador](https://enthonyaraujo.github.io/control_systems/). A página lê as versões geradas com SVG, sem alterar as fontes Obsidian.
- **GitHub:** acesse as unidades pelos links acima. Os 133 gráficos e diagramas já estão disponíveis em formato vetorial SVG.
- **Obsidian:** abra ou importe a pasta [`obsidian/`](obsidian/). Instale e ative o plugin comunitário [TikZJax](https://github.com/artisticat1/obsidian-tikzjax) para renderizar os diagramas diretamente no Markdown.
- **Ferramentas de IA:** utilize os arquivos de `obsidian/`, que preservam o texto, as equações e o código-fonte dos diagramas.
- **MATLAB e Simulink:** abra a pasta do exercício ou código desejado no MATLAB, execute os arquivos `.m` e abra os modelos `.slx` no Simulink. Alguns scripts podem requerer o Control System Toolbox ou o Symbolic Math Toolbox.

## Portal local e publicação

Para visualizar localmente, execute `python3 -m http.server 8000` na raiz e acesse `http://localhost:8000/`. Para publicar, configure **Settings → Pages → Source → GitHub Actions** e execute o workflow **Publicar portal de estudos** na aba Actions. Ele publica alterações da branch principal e é executado novamente após a geração bem-sucedida das unidades e diagramas pelo workflow de TikZ.

## Geração dos diagramas

Os arquivos em `obsidian/` são a fonte principal das anotações. O script [`render_tikz.py`](scripts/render_tikz.py) compila os blocos TikZ em SVG e gera as versões de leitura para o GitHub.

**Requisitos:** Python 3.10 ou superior, TeX Live (LaTeX, lmodern, TikZ, PGFPlots e standalone) e Poppler (`pdftocairo`).

Para gerar todas as unidades localmente:

```bash
python3 scripts/render_tikz.py --jobs 4
```

Para gerar somente uma disciplina:

```bash
python3 scripts/render_tikz.py --course controle-I --jobs 4
python3 scripts/render_tikz.py --course controle-II --jobs 4
```

A geração também é automatizada pelo [GitHub Actions](.github/workflows/render-tikz.yml) quando as fontes ou o script são alterados na branch padrão. O workflow pode ser executado manualmente na aba **Actions**. O commit automático dos arquivos gerados depende das permissões de escrita do repositório.

> Para atualizar o conteúdo, edite os arquivos da pasta `obsidian/`, não as versões geradas.

## Tecnologias

[Markdown](https://www.markdownguide.org/) · [LaTeX](https://www.latex-project.org/) · [TikZ/PGFPlots](https://pgfplots.sourceforge.net/) · [SVG](https://www.w3.org/Graphics/SVG/) · [Python](https://www.python.org/) · [Obsidian](https://obsidian.md/) · GitHub Actions · [MATLAB](https://www.mathworks.com/products/matlab.html) · Simulink

## Sobre o material

Repositório destinado ao estudo, à consulta e à prática dos conteúdos abordados em sala de aula. O material não substitui a bibliografia das disciplinas.
