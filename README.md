# EpiGrafo

**Visualização interativa de dados em saúde: uma arquitetura em camadas para análise de redes de transmissão.**

O EpiGrafo é uma aplicação web que torna grandes volumes de dados epidemiológicos acessíveis e exploráveis por usuários não técnicos. A partir de dados reais de zoonoses de notificação compulsória no Brasil, o sistema une painéis analíticos descritivos a um **grafo relacional interativo** que revela a estrutura de transmissão entre hospedeiros, vetores e agentes patogênicos.

> Trabalho de Conclusão de Curso (TCC) — Engenharia de Computação, Universidade Tecnológica Federal do Paraná (UTFPR), Câmpus Cornélio Procópio.

---

## Sobre o projeto

Pesquisadores em áreas como a saúde pública dispõem de bases de dados extensas e estruturadas, mas que raramente estão disponíveis de forma amigável: a consulta é pouco intuitiva, faltam ferramentas de visualização adequadas e a interpretação exige conhecimento técnico elevado. O EpiGrafo ataca esse problema propondo uma arquitetura de visualização em camadas, generalizável e reaproveitável, tendo as zoonoses brasileiras como caso de aplicação.

A inspiração conceitual é o projeto *Zoonotic Web* (Complexity Science Hub / Vetmeduni Vienna), do qual o EpiGrafo herda a ideia de tratar a transmissão como uma teia de relações navegável, estendendo-a a dados de notificação de rotina (SINAN) e a uma arquitetura independente de domínio.

## Funcionalidades

- **Painéis analíticos por doença** — evolução anual de casos, sazonalidade mensal e distribuição por unidade federativa.
- **Grafo relacional de transmissão** — rede de hospedeiros, vetores e agentes patogênicos, com posicionamento emergente calculado por simulação de força (`d3.forceSimulation`).
- **Interatividade** — ao clicar em um nó, seus vizinhos diretos são destacados e os demais esmaecidos, isolando a sub-rede daquela entidade; os painéis respondem a filtros por doença e localidade.
- **Abordagem híbrida de proveniência** — relações com respaldo em dado oficial do SINAN são exibidas com arestas sólidas; relações estabelecidas por revisão de literatura, com arestas tracejadas, garantindo transparência sobre a origem de cada conexão.
- **Funcionamento offline** — fontes e a biblioteca D3 são servidas localmente, sem dependência de servidor ou de internet.

## Arquitetura em camadas

| Camada | Papel |
|--------|-------|
| **1 — Fontes de dados** | Dados tratados e modelados (casos humanos, espécies hospedeiras/vetoras, agentes patogênicos). |
| **2 — Painéis analíticos** | Cada fonte apresentada individualmente, em gráficos de barras, linha e barras ordenadas. |
| **3 — Grafo relacional** | Síntese das entidades e suas relações de transmissão em um grafo de força. |
| **4 — Interatividade e filtro** | Comportamento transversal: seleção de nós, destaque de vizinhança e filtragem dinâmica. |

## Dados

Os dados provêm dos microdados do **SINAN** (Sistema de Informação de Agravos de Notificação), do Ministério da Saúde, via DATASUS, para o período de **2022 a 2025**. Foram selecionadas **oito zoonoses** de ciclos de transmissão distintos: Dengue, Leptospirose, Raiva, Febre Maculosa, Hantavirose, Leishmaniose Visceral, Doença de Chagas e Leishmaniose Tegumentar.

O tratamento (obtenção dos microdados `.DBC`, conversão, limpeza, filtragem de casos confirmados e modelagem dimensional em esquema estrela no SQLite) foi conduzido em um *pipeline* Python separado; este repositório contém a **aplicação de visualização**, que consome os dados já agregados.

## Tecnologias

- **D3.js v7** — biblioteca principal de visualização
- **HTML5, CSS3 e JavaScript (ES6+)**
- **SVG** — renderização dos elementos visuais
- **Python** e **SQLite** — tratamento e modelagem dimensional dos dados (etapa anterior, fora deste repositório)

## Como executar

Por funcionar inteiramente no navegador, basta obter os arquivos e abrir a página inicial:

```bash
git clone https://github.com/GuilhermeRenato10/epigrafo.git
cd epigrafo
```

Em seguida, abra o arquivo `index.html` no navegador. Para melhor compatibilidade (evitando restrições de alguns navegadores ao protocolo `file://`), recomenda-se servir a pasta localmente:

```bash
python -m http.server 8000
```

e acessar `http://localhost:8000` no navegador.

## Estrutura do repositório

```
epigrafo/
├── index.html                 # Página inicial
├── pages/
│   ├── camada2-humanos.html    # Painel analítico — casos humanos
│   ├── camada2-animais.html    # Painel analítico — espécies hospedeiras/vetoras
│   ├── camada2-agentes.html    # Painel analítico — agentes patogênicos
│   └── camada3-grafo.html      # Grafo relacional de transmissão
├── data/
│   ├── dados.js                # Dados agregados consumidos pela aplicação
│   └── sidebar.js              # Navegação
├── css/
│   └── style.css               # Estilos
├── fonts/                      # Fontes (servidas localmente)
└── vendor/
    └── d3.v7.9.0.min.js        # Biblioteca D3.js
```

## Autoria

- **Autor:** Guilherme Renato Terra de Macedo
- **Orientador:** Prof. Francisco Pereira Junior
- **Instituição:** UTFPR — Câmpus Cornélio Procópio — Engenharia de Computação

## Licença

Projeto de caráter acadêmico. Sinta-se à vontade para estudar e adaptar o código, citando a fonte. Caso queira formalizar os termos de uso, considere adicionar uma licença de código aberto (por exemplo, a [MIT](https://choosealicense.com/licenses/mit/)).
