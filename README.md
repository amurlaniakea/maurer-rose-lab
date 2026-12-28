<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Maurer Rose Lab 🌹

Simulador educativo interactivo de Rosas de Maurer — **HTML5 Canvas 2D, cero dependencias**, trilingüe (ES/EN/FR).

**Demo en vivo:** https://amurlaniakea.github.io/maurer-rose-lab/

![Maurer Rose Lab — captura del simulador](docs/screenshot.png)

## ¿Cómo funciona?

La Rosa de Maurer no es la curva polar r = sin(n·θ) en sí, sino el **camino que deja al recorrerla a pasos constantes**: se fijan 361 vértices (θ = 0°, 1°, …, 360°) y se unen con segmentos rectos. Como el paso angular (1°) y la frecuencia n no suelen ser conmensurables con el periodo, los segmentos se van desfasando y tejen una red simétrica de "hilos" entre la curva y el centro. Cambiar n o el paso d reordena esos hilos sin tocar la curva base: la geometría que ves es interferencia entre dos ritmos.

Controles: parámetros n y d, modos de color, animación, tema claro/oscuro y exportación PNG.

## Español (ES)

Red poligonal de 361 vértices y curva polar base r = sin(n·θ) con modos de color, animación y exportación PNG.

## English (EN)

Interactive Maurer Rose laboratory with 361-vertex polygonal network, base polar curve r = sin(n·θ), color modes, and PNG export.

## Français (FR)

Laboratoire interactif de roses de Maurer avec réseau polygonal à 361 sommets, courbe polaire r = sin(n·θ) et export PNG.

## Referencia científica / Reference / Référence

- Maurer, P. M. (1987). "A Rose is a Rose...". *The American Mathematical Monthly*, 94(7), 631-645. DOI: [10.2307/2322215](https://doi.org/10.2307/2322215) (JSTOR 2322215).

## Verificación / Verification

```bash
node --test tests/integrity.test.js
```

## Licencia

AGPL-3.0-or-later — texto íntegro en [LICENSE](LICENSE).

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)
