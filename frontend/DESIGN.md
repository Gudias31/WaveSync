---
name: WaveSync Technology
description: Estúdio de desenvolvimento web. Papel branco, marinho da logo, ciano da onda, modelos 3D.
colors:
  paper: "#f6f7fb"
  paper-pure: "#ffffff"
  navy: "#102050"
  navy-deep: "#0b1738"
  cyan: "#00b0e0"
  cyan-deep: "#0090b8"
  whatsapp: "#25d366"
typography:
  display:
    fontFamily: "Sora, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 3.2vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Sora, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 2.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Sora, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  pill: "999px"
spacing:
  section: "clamp(4.5rem, 9vw, 7.5rem)"
  container: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper-pure}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-secondary:
    backgroundColor: "{colors.paper-pure}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
---

## Overview

Landing de persuasão em papel branco. A marca vive no marinho `#102050` da placa da logo e no ciano `#00b0e0` da onda. Um único modelo WebGL: a onda da marca em fitas finas, contida num quadro branco no hero. Seed `a7c2e494`.

## Colors

Papel `#f6f7fb` no chão da página. Marinho em títulos, botão primário, placa de contato e rodapé. Ciano em modelos 3D, marcas de lista e o ponto da palavra WaveSync. WhatsApp permanece verde. Nunca gradiente no texto.

## Typography

Sora 400/500/600/800. Títulos navy, peso 800, tracking até `-0.035em`. Corpo em navy atenuado, medida ~62ch. Sem kicker acima de títulos.

## Layout

Container 1120px. Hero em duas colunas: texto à esquerda, quadro 3D à direita (empilha no celular). Sobre e Serviços em cards brancos iguais com ícone ciano. Processo em linha numerada. Fechamento em placa marinho.

## Elevation & Depth

Sombras curtas deslocadas, navy a 8–12% de opacidade. Sem vidro e sem blur. O volume vem dos modelos 3D.

## Shapes

Raios 12–20px em superfícies. Pílulas só em botões e o CTA do nav.

## Components

- Nav branco opaco, logo marinho, CTA navy.
- Botão primário navy. Secundário branco com borda. E-mail na placa: contorno claro. WhatsApp verde.
- `WaveStage`: Three.js via R3F só no hero, `dpr` limitado, fallback na logo ciano. Fitas finas, oscilação lenta, nunca por cima do texto.

## Do's and Don'ts

Do: manter o 3D real e contido, o papel branco e os dois azuis da logo.
Don't: 3D gigante ou espalhado, nó/hélice decorativos, fundo escuro, vidro, kicker, texto em gradiente, Plus Jakarta, roxo.
