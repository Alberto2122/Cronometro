# Cronômetro

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Ao vivo](https://img.shields.io/badge/Ao%20vivo-Ver%20o%20site-16a34a?style=for-the-badge)](https://cronometro-red-nine.vercel.app/)

Cronômetro em HTML, CSS e JavaScript, feito para estudar os conceitos das três linguagens. Marca o tempo com precisão de décimos de segundo (MM:SS.d), sem depender de imagem: os próprios dígitos são o visual.

🌐 **Ver o site ao vivo:** https://cronometro-red-nine.vercel.app/

## Recursos

- **Contagem precisa:** o tempo é medido com `performance.now()`, então não acumula erro a cada intervalo.
- **Voltas:** o botão **Voltas** registra cada volta com o tempo da volta e o tempo total; a volta mais recente aparece no topo. O botão **Limpar voltas** esvazia a lista.
- **Atalhos de teclado:** `Espaço` inicia/pausa, `L` registra uma volta e `R` zera o cronômetro.
- **Botões com rótulo e estado:** Iniciar, Pausar, Voltas e Zerar mostram ícone e texto, e ficam desabilitados quando a ação não faz sentido (por exemplo, pausar antes de iniciar).
- **Responsivo:** layout centralizado que funciona no celular e no computador.

## Tecnologias

- HTML, CSS e JavaScript puros — sem build e sem dependências
- Fontes Inter e IBM Plex Mono, ícones Boxicons

## Como abrir

É só abrir o arquivo `index.html` no navegador — não precisa de servidor nem de instalação. Também dá para rodar com um servidor local, por exemplo:

```bash
python3 -m http.server
```

e abrir `http://localhost:8000`.

## Estrutura

- `index.html` — estrutura da página
- `assets/style.css` — estilos (paleta azul-marinho)
- `script.js` — lógica do cronômetro, das voltas e dos atalhos

## Autor

**Alberto Silva Magalhães** — Desenvolvedor Front-end

Projeto de estudo, feito para treinar e testar conhecimentos.

- Portfólio: https://portfolio-nine-pi-waynj794ce.vercel.app/
- GitHub: https://github.com/Alberto2122
- LinkedIn: https://www.linkedin.com/in/alberto-magalhães-699870262
