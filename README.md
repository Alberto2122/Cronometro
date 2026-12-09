# Cronômetro

Cronômetro em HTML, CSS e JavaScript, feito para estudar os conceitos das três linguagens. Marca o tempo com precisão de décimos de segundo (MM:SS.d), sem depender de imagem: os próprios dígitos são o visual.

## Recursos

- **Contagem precisa:** o tempo é medido com `performance.now()`, então não acumula erro a cada intervalo.
- **Voltas:** o botão **Voltar** registra cada volta com o tempo da volta e o tempo total; a volta mais recente aparece no topo. O botão **Limpar voltas** esvazia a lista.
- **Atalhos de teclado:** `Espaço` inicia/pausa, `L` registra uma volta e `R` zera o cronômetro.
- **Botões com rótulo e estado:** Iniciar, Pausar, Voltar e Zerar mostram ícone e texto, e ficam desabilitados quando a ação não faz sentido (por exemplo, pausar antes de iniciar).
- **Responsivo:** layout centralizado que funciona no celular e no computador.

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

## Projeto de estudo

Projeto fictício, feito para treinar e testar conhecimento. Desenvolvido por Alberto Silva Magalhães.
