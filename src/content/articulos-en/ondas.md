---
title: "How do waves propagate?"
description: "A disturbance can travel through space without each point of the medium traveling with it."
category: "Physics / Waves"
level: introductory
references:
  - openstax-ondas-matematicas
  - openstax-ondas-viajeras
draft: false
---

Consider an ideal transverse wave on a string. Each point oscillates about its equilibrium position while the wave profile travels. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. The wave function

<div class="equation-row" id="eq-onda" data-equation>
  <div class="equation" data-tex="y(x,t)=A\sin(kx-\omega t+\varphi)" data-display="true">y(x,t) = A sin(kx − ωt + φ)</div>
  <a class="equation-number" href="#eq-onda" aria-label="Equation 1">(1)</a>
</div>

<dl><dt>A (m)</dt><dd>Displacement amplitude.</dd><dt>k (rad/m)</dt><dd>Wave number: 2π/λ.</dd><dt>ω (rad/s)</dt><dd>Angular frequency: 2πf.</dd><dt>φ (rad)</dt><dd>Initial phase.</dd><dt>x (m), t (s)</dt><dd>Position and time.</dd></dl>

<figure class="scientific-figure" id="fig-perfil-onda">
  <img src="/figuras/perfil-onda-en.svg" width="720" height="340" alt="Sinusoidal profile with amplitude 0.5 meters and wavelength 2 meters, from x = 0 to 4 meters." loading="lazy" />
  <figcaption><strong>Figure 1.</strong> Theoretical profile at t = 0 s, with A = 0.5 m, λ = 2 m and φ = 0. Calculated from the wave equation; not experimental data.</figcaption>
</figure>

<a href="#fig-perfil-onda">Figure 1</a> shows two spatial periods of the model.

## 2. Phase velocity

To follow a crest of <a href="#eq-onda" data-equation-ref="eq-onda">equation (1)</a>, keep its phase constant. If k and ω are positive, differentiating with respect to time gives k dx/dt − ω = 0.

<div class="equation-row" id="eq-fase" data-equation>
  <div class="equation" data-tex="v=\frac{\omega}{k}=\lambda f" data-display="true">v = ω/k = λf</div>
  <a class="equation-number" href="#eq-fase" aria-label="Equation 2">(2)</a>
</div>

This is the phase velocity of the profile, not the transverse velocity of a point on the string. <a class="citation" href="#ref-2" id="cite-2">[2]</a>

## 3. An example

Applying <a href="#eq-fase" data-equation-ref="eq-fase">equation (2)</a> with λ = 2 m and f = 3 Hz gives a phase velocity of 6 m/s. The amplitude does not enter this kinematic relationship.

<a class="primary" href="/laboratorio.html#ondas" hreflang="es">Explore the wave demonstration (Spanish) ↗</a>

The laboratory uses SI units and an ideal model; it does not represent experimental measurements.

## Connections with other areas of physics

Harmonic oscillation helps explain local periodic motion in many waves. Read [the harmonic oscillator](/en/articles/oscilador-armonico/).
