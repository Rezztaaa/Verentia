---
title: "La ley de desintegración radiactiva"
description: "Del azar microscópico a la evolución exponencial de una población nuclear."
category: Física / Nuclear
level: introductorio
references:
  - openstax-decay
draft: false
---

No podemos predecir cuándo se desintegrará un núcleo concreto. En un conjunto de núcleos independientes del mismo radionúclido, una probabilidad de desintegración constante por unidad de tiempo conduce a una ley estadística muy precisa. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. De la probabilidad a la ecuación

La constante λ, en s⁻¹, caracteriza la tasa de desintegración por núcleo. En un intervalo infinitesimal dt, la probabilidad de desintegración es λ dt a primer orden. La población esperada N obedece:

<div class="equation-row" id="eq-tasa" data-equation>
  <div class="equation" data-tex="\frac{dN}{dt}=-\lambda N" data-display="true">dN/dt = −λN</div>
  <a class="equation-number" href="#eq-tasa" aria-label="Ecuación 1">(1)</a>
</div>

Separando variables e integrando entre el instante inicial y t, obtenemos:

<div class="equation-row" id="eq-poblacion" data-equation>
  <div class="equation" data-tex="N(t)=N_0e^{-\lambda t}" data-display="true">N(t) = N₀ exp(−λt)</div>
  <a class="equation-number" href="#eq-poblacion" aria-label="Ecuación 2">(2)</a>
</div>


## 2. Semivida y actividad

La semivida es el tiempo necesario para reducir a la mitad la población esperada. La actividad es la tasa esperada de desintegraciones, medida en becquerel (Bq = s⁻¹).

<div class="equation-row" id="eq-semivida" data-equation>
  <div class="equation" data-tex="T_{1/2}=\frac{\ln 2}{\lambda},\qquad \mathcal A(t)=\lambda N(t)" data-display="true">T½ = ln(2)/λ; actividad = λN</div>
  <a class="equation-number" href="#eq-semivida" aria-label="Ecuación 3">(3)</a>
</div>

Si inicialmente hay 1000 núcleos y la semivida es 20 s, a los 20 s quedan 500 núcleos en promedio y la actividad es aproximadamente 17,33 Bq. Una realización individual puede diferir de ese promedio.

## 3. Experimenta

<a class="primary" href="/laboratorio.html#radiactividad">Explorar la ley exponencial ↗</a>

<a class="primary" href="/laboratorio.html#estadistica">Comparar realizaciones aleatorias ↗</a>

El modelo presupone una población sin aportes externos y una tasa constante. Las cadenas de desintegración requieren ecuaciones acopladas.

<!-- axiomera:enlaces-cientificos-v1 -->

## Conexiones con otras áreas de la física

La estabilidad nuclear está relacionada con las diferencias de energía entre estados nucleares. Consulta [la fórmula de Bethe-Weizsäcker](/bethe-weizsaecker.html), que estima energías de enlace y no vidas medias.

<!-- /axiomera:enlaces-cientificos-v1 -->
