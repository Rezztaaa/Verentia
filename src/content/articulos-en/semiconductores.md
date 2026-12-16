---
title: "How semiconductors work"
description: "Energy bands, charge carriers, and the control of conductivity through doping."
category: "Materials / Electronics"
level: introductory
references:
  - openstax-bands
  - openstax-doping
draft: false
---

The electronic structure of a crystal is organized into energy bands. In a semiconductor, an energy gap separates the valence band from the conduction band. Thermal excitation can create conduction electrons and valence-band holes. <a class="citation" href="#ref-1" id="cite-1">[1]</a>

## 1. Charge carriers and conductivity

Electrons and holes carry electric current. In the linear drift regime, for a homogeneous, isotropic material, conductivity is:

<div class="equation-row" id="eq-conductividad" data-equation>
  <div class="equation" data-tex="\sigma=q(n\mu_n+p\mu_p)" data-display="true">σ = q(nμₙ + pμₚ)</div>
  <a class="equation-number" href="#eq-conductividad" aria-label="Equation 1">(1)</a>
</div>

q is the magnitude of the elementary charge, n and p are concentrations in m⁻³, and mobilities are expressed in m²/(V·s). Conductivity is therefore in S/m.

## 2. Intrinsic semiconductors and doping

In an ideal intrinsic semiconductor at equilibrium, n = p = nᵢ. A donor dopant can supply electrons; an acceptor can generate holes. Electrons predominate in n-type material, and holes predominate in p-type material. <a class="citation" href="#ref-2" id="cite-2">[2]</a>

At thermal equilibrium in the nondegenerate regime, the mass action law is:

<div class="equation-row" id="eq-masas" data-equation>
  <div class="equation" data-tex="np=n_i^2" data-display="true">np = nᵢ²</div>
  <a class="equation-number" href="#eq-masas" aria-label="Equation 2">(2)</a>
</div>

If nᵢ = 10¹⁶ m⁻³ and n = 10²² m⁻³, then p = 10¹⁰ m⁻³. This is an idealized example of n-type material; it does not assume that n equals the donor concentration under all conditions.

## 3. From materials to devices

Joining p-type and n-type regions creates a junction whose charge distribution produces an internal electric field. This structure enables diodes and is part of many electronic devices. Actual behavior depends on temperature, mobility, recombination, and the degree of dopant ionization.

## Connections with other areas of physics

Beyond charge transport, electrons contribute to magnetic properties of solids. Read [the origin of ferromagnetism](/en/articles/ferromagnetismo/).
