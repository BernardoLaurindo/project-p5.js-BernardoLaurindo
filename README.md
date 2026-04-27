# Guia Regenerativo — Cópia em p5.js

## Imagem

![Pintura geométrica com raios triangulares nas cores verde, azul e amarelo irradiando de um ponto central](./assets/Composição.jpg)

> Link para a obra original: [Composição (c. 1973)](https://www.catalogodasartes.com.br/obra/PceGDe/)

---

## Obra

| Campo  | Informação                          |
|--------|-------------------------------------|
| **Nome**  | Composição                       |
| **Autor** | Max Bill                 |
| **Ano**   | c. 1973                         |
| **Técnica** | Serigrafia            |

---

## Estrutura de arquivos

```
/
├── index.html           # Página principal — carrega p5.js e o sketch
├── bernardoLaurindo.js  # Sketch p5.js com a cópia da pintura e animação
└── README.md            # Este arquivo
```

---

## Animação

A animação é ativada quando o cursor do usuário passa sobre o canvas.

- **Trigger:** hover do mouse sobre o canvas
- **Efeito:** os raios triangulares giram em torno do ponto de convergência central
- **Aceleração:** a velocidade aumenta progressivamente ao entrar no canvas usando interpolação linear (`lerp`), criando uma sensação orgânica de arranque suave
- **Desaceleração:** ao sair do canvas, a rotação desacelera gradualmente até parar por completo, sem cortes bruscos
- **Cursor:** muda para `pointer` (mão) durante o hover para sinalizar interatividade
- **Responsividade:** o canvas redimensiona automaticamente para `min(windowWidth, windowHeight)`, mantendo a proporção quadrada da obra original em qualquer tela