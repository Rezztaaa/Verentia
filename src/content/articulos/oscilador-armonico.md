---
title: "El oscilador armónico"
description: "Cómo una fuerza restauradora lineal produce movimiento periódico e intercambio de energía."
category: Física / Mecánica
level: introductorio
references:
  - openstax-oscillator
draft: false
---

Un sistema masa-muelle ideal, sin rozamiento y con una fuerza restauradora proporcional al desplazamiento, constituye uno de los modelos fundamentales de la física. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. Ecuación de movimiento

La segunda ley de Newton y la ley de Hooke dan:

<div class="equation-row" id="eq-movimiento" data-equation>
  <div class="equation" data-tex="m\ddot x=-kx" data-display="true">m ẍ = −kx</div>
  <a class="equation-number" href="#eq-movimiento" aria-label="Ecuación 1">(1)</a>
</div>

Con masa m en kg y rigidez k en N/m, la solución general para k y m positivos es:

<div class="equation-row" id="eq-solucion" data-equation>
  <div class="equation" data-tex="x(t)=A\cos(\omega t+\varphi),\qquad \omega=\sqrt{k/m}" data-display="true">x(t) = A cos(ωt + φ); ω = √(k/m)</div>
  <a class="equation-number" href="#eq-solucion" aria-label="Ecuación 2">(2)</a>
</div>

El período es T = 2π/ω. La fase inicial y la amplitud se determinan mediante las condiciones iniciales.

## 2. Conservación de la energía

El sistema intercambia energía cinética y potencial elástica sin cambiar su energía mecánica total:

<div class="equation-row" id="eq-energia" data-equation>
  <div class="equation" data-tex="E=\frac12m\dot x^2+\frac12kx^2=\frac12kA^2" data-display="true">E = ½mv² + ½kx² = ½kA²</div>
  <a class="equation-number" href="#eq-energia" aria-label="Ecuación 3">(3)</a>
</div>

Para m = 1 kg, k = 4 N/m y A = 0,5 m, la frecuencia angular es 2 rad/s, el período π s y la energía 0,5 J. En los extremos la velocidad es cero; en el equilibrio alcanza su magnitud máxima.

## 3. Experimenta

<a class="primary" href="/laboratorio.html#oscilador">Explorar el oscilador ideal ↗</a>

El modelo no incluye amortiguamiento, fuerzas externas ni respuesta no lineal. Es una aproximación útil cerca de muchos equilibrios estables.

<!-- axiomera:enlaces-cientificos-v1 -->

## Conexiones con otras áreas de la física

Las oscilaciones acopladas pueden transmitir perturbaciones. Explora [cómo se propaga una onda](/ondas.html).

<!-- /axiomera:enlaces-cientificos-v1 -->
