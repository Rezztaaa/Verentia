---
title: "The harmonic oscillator"
description: "How a linear restoring force produces periodic motion and energy exchange."
category: "Physics / Mechanics"
level: introductory
references:
  - openstax-oscillator
draft: false
---

An ideal frictionless mass–spring system with a restoring force proportional to displacement is one of the fundamental models of physics. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. Equation of motion

Newton’s second law and Hooke’s law give:

<div class="equation-row" id="eq-movimiento" data-equation>
  <div class="equation" data-tex="m\ddot x=-kx" data-display="true">m ẍ = −kx</div>
  <a class="equation-number" href="#eq-movimiento" aria-label="Equation 1">(1)</a>
</div>

With mass m in kg and stiffness k in N/m, the general solution for positive k and m is:

<div class="equation-row" id="eq-solucion" data-equation>
  <div class="equation" data-tex="x(t)=A\cos(\omega t+\varphi),\qquad \omega=\sqrt{k/m}" data-display="true">x(t) = A cos(ωt + φ); ω = √(k/m)</div>
  <a class="equation-number" href="#eq-solucion" aria-label="Equation 2">(2)</a>
</div>

The period is T = 2π/ω. The initial phase and amplitude are determined by the initial conditions.

## 2. Conservation of energy

The system exchanges kinetic and elastic potential energy without changing its total mechanical energy:

<div class="equation-row" id="eq-energia" data-equation>
  <div class="equation" data-tex="E=\frac12m\dot x^2+\frac12kx^2=\frac12kA^2" data-display="true">E = ½mv² + ½kx² = ½kA²</div>
  <a class="equation-number" href="#eq-energia" aria-label="Equation 3">(3)</a>
</div>

For m = 1 kg, k = 4 N/m, and A = 0.5 m, the angular frequency is 2 rad/s, the period is π s, and the energy is 0.5 J. At the turning points, velocity is zero; at equilibrium, its magnitude is maximal.

## 3. Experiment

<a class="primary" href="/laboratorio.html#oscilador" hreflang="es">Explore the ideal oscillator (Spanish) ↗</a>

The model excludes damping, external forces, and nonlinear response. It is a useful approximation near many stable equilibria.

## Connections with other areas of physics

Coupled oscillations can transmit disturbances. Explore [how waves propagate](/en/articles/ondas/).
