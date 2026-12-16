---
title: "¿Cómo se propaga una onda?"
description: "Una perturbación puede desplazarse por el espacio sin que cada punto del medio viaje con ella."
category: Física / Ondas
level: introductorio
references:
  - openstax-ondas-matematicas
  - openstax-ondas-viajeras
draft: false
---

Consideremos una onda transversal ideal en una cuerda. Cada punto oscila alrededor de su posición de equilibrio mientras el perfil de la onda se desplaza. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. La función de onda

<div class="equation-row" id="eq-onda" data-equation>
  <div class="equation" data-tex="y(x,t)=A\sin(kx-\omega t+\varphi)" data-display="true">y(x,t) = A sen(kx − ωt + φ)</div>
  <a class="equation-number" href="#eq-onda" aria-label="Ecuación 1">(1)</a>
</div>

<dl><dt>A (m)</dt><dd>Amplitud del desplazamiento.</dd><dt>k (rad/m)</dt><dd>Número de onda: 2π/λ.</dd><dt>ω (rad/s)</dt><dd>Frecuencia angular: 2πf.</dd><dt>φ (rad)</dt><dd>Fase inicial.</dd><dt>x (m), t (s)</dt><dd>Posición y tiempo.</dd></dl>

<figure class="scientific-figure" id="fig-perfil-onda">
  <img src="/figuras/perfil-onda.svg" width="720" height="340" alt="Perfil sinusoidal con amplitud de 0,5 metros y longitud de onda de 2 metros, entre x igual a 0 y 4 metros." loading="lazy" />
  <figcaption><strong>Figura 1.</strong> Perfil teórico a t = 0 s, con A = 0,5 m, λ = 2 m y φ = 0. Elaboración propia a partir de la ecuación de onda; no son datos experimentales.</figcaption>
</figure>

La <a href="#fig-perfil-onda">figura 1</a> muestra dos períodos espaciales del modelo.

## 2. Velocidad de fase

Para seguir una cresta de la <a href="#eq-onda" data-equation-ref="eq-onda">ecuación (1)</a>, mantenemos constante su fase. Si k y ω son positivos, al derivar respecto al tiempo obtenemos k dx/dt − ω = 0.

<div class="equation-row" id="eq-fase" data-equation>
  <div class="equation" data-tex="v=\frac{\omega}{k}=\lambda f" data-display="true">v = ω/k = λf</div>
  <a class="equation-number" href="#eq-fase" aria-label="Ecuación 2">(2)</a>
</div>

Esta es la velocidad de fase del perfil, no la velocidad transversal de un punto de la cuerda. <a class="citation" href="#ref-2" id="cite-2">[2]</a>

## 3. Un ejemplo

Aplicando la <a href="#eq-fase" data-equation-ref="eq-fase">ecuación (2)</a>, con λ = 2 m y f = 3 Hz, la velocidad de fase es 6 m/s. La amplitud no interviene en esta relación cinemática.

<a class="primary" href="/laboratorio.html#ondas">Explorar la demostración de ondas ↗</a>

El laboratorio utiliza unidades SI y un modelo ideal; no representa mediciones experimentales.

<!-- axiomera:enlaces-cientificos-v1 -->

## Conexiones con otras áreas de la física

La oscilación armónica permite entender el movimiento periódico local en muchas ondas. Consulta [el oscilador armónico](/oscilador-armonico.html).

<!-- /axiomera:enlaces-cientificos-v1 -->
