<script setup>
import "./Home.css";
</script>

<template>
  <div class="home">
    <!-- HERO -->
    <section class="home-hero">
      <div class="container home-hero__inner">
        <div class="home-hero__content">
          <h1>Créer des sites modernes, clairs et efficaces</h1>

          <p class="home-hero__intro">
            Je conçois des sites vitrines modernes et performants, pensés pour
            mettre en valeur votre activité, votre image et votre message.
            Chaque projet est conçu avec soin, en mettant l’accent sur la
            lisibilité, le design et l’expérience utilisateur.
          </p>

          <p class="home-hero__intro">
            Ce site est un exemple de structure professionnelle réalisée avec
            Vue 3, sans backend, idéale pour un site vitrine évolutif.
          </p>

          <div class="home-hero__actions">
            <RouterLink to="/contact" class="btn btn--primary">
              Me contacter
            </RouterLink>
            <RouterLink to="/services" class="btn btn--secondary">
              Découvrir les services
            </RouterLink>
          </div>
        </div>

        <div class="home-hero__card">
          <h3>Pourquoi ce site ?</h3>
          <ul>
            <li>Structure claire et maintenable</li>
            <li>Navigation fluide avec Vue Router</li>
            <li>Design sobre et professionnel</li>
            <li>Aucune dépendance backend</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="home-section">
      <div class="container">
        <h2>Une approche simple et efficace</h2>

        <p class="home-text">
          Un site vitrine doit avant tout être clair, rapide à comprendre et
          agréable à parcourir. L’objectif n’est pas de surcharger l’interface,
          mais de guider l’utilisateur vers l’information essentielle.
        </p>

        <p class="home-text">
          Grâce à Vue 3, chaque partie du site est organisée en composants
          réutilisables, ce qui permet une évolution facile du projet : ajout de
          pages, nouvelles sections, ou intégration future d’un backend.
        </p>
      </div>
    </section>

    <!-- VALEURS -->
    <section class="home-section home-section--alt">
      <div class="container">
        <h2>Les valeurs mises en avant</h2>

        <div class="home-grid">
          <article class="home-card">
            <h3>Clarté</h3>
            <p>
              Une structure simple, des textes lisibles et une navigation
              intuitive pour une compréhension immédiate.
            </p>
          </article>

          <article class="home-card">
            <h3>Qualité</h3>
            <p>
              Un code propre, organisé et maintenable, respectant les bonnes
              pratiques modernes du développement front-end.
            </p>
          </article>

          <article class="home-card">
            <h3>Évolutivité</h3>
            <p>
              Le site est conçu pour évoluer facilement : nouvelles pages,
              nouvelles fonctionnalités, ou ajout d’un backend ultérieurement.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- CONCLUSION -->
    <section class="home-section">
      <div class="container">
        <h2>Un site vitrine pensé pour le futur</h2>

        <p class="home-text">
          Que ce soit pour un indépendant, une petite entreprise ou un projet
          personnel, un site vitrine bien conçu est un véritable outil de
          communication. Il permet de présenter son activité, de renforcer sa
          crédibilité et de donner une image professionnelle.
        </p>

        <p class="home-text">
          Ce projet démontre une base solide en Vue 3, prête à être enrichie
          selon les besoins.
        </p>
      </div>
    </section>
  </div>
</template>
