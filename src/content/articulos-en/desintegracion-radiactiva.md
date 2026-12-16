---
title: "The law of radioactive decay"
description: "From microscopic randomness to the exponential evolution of a nuclear population."
category: "Physics / Nuclear"
level: introductory
references:
  - openstax-decay
draft: false
---

We cannot predict when a particular nucleus will decay. In a collection of independent nuclei of the same radionuclide, a constant decay probability per unit time leads to a precise statistical law. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. From probability to the equation

The constant λ, in s⁻¹, characterizes the decay rate per nucleus. Over an infinitesimal interval dt, the probability of decay is λ dt to first order. The expected population N obeys:

<div class="equation-row" id="eq-tasa" data-equation>
  <div class="equation" data-tex="\frac{dN}{dt}=-\lambda N" data-display="true">dN/dt = −λN</div>
  <a class="equation-number" href="#eq-tasa" aria-label="Equation 1">(1)</a>
</div>

Separating variables and integrating between the initial time and t yields:

<div class="equation-row" id="eq-poblacion" data-equation>
  <div class="equation" data-tex="N(t)=N_0e^{-\lambda t}" data-display="true">N(t) = N₀ exp(−λt)</div>
  <a class="equation-number" href="#eq-poblacion" aria-label="Equation 2">(2)</a>
</div>

## 2. Half-life and activity

Half-life is the time required to halve the expected population. Activity is the expected decay rate, measured in becquerels (Bq = s⁻¹).

<div class="equation-row" id="eq-semivida" data-equation>
  <div class="equation" data-tex="T_{1/2}=\frac{\ln 2}{\lambda},\qquad \mathcal A(t)=\lambda N(t)" data-display="true">T½ = ln(2)/λ; activity = λN</div>
  <a class="equation-number" href="#eq-semivida" aria-label="Equation 3">(3)</a>
</div>

If there are initially 1000 nuclei and the half-life is 20 s, after 20 s an average of 500 nuclei remain and the activity is approximately 17.33 Bq. An individual realization may differ from that average.

## 3. Experiment

<a class="primary" href="/laboratorio.html#radiactividad" hreflang="es">Explore exponential decay (Spanish) ↗</a>

<a class="primary" href="/laboratorio.html#estadistica" hreflang="es">Compare random realizations (Spanish) ↗</a>

The model assumes a population without external input and a constant decay rate. Decay chains require coupled equations.

## Connections with other areas of physics

Nuclear stability is related to energy differences between nuclear states. Read [the Bethe–Weizsäcker mass formula](/en/articles/bethe-weizsaecker/). It estimates binding energies, not half-lives.
