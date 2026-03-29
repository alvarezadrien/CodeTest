<script setup>
import "./Footer.css";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <span class="footer__logo">◆</span>
        <div>
          <strong>MonVitrine</strong>
          <p>Site vitrine Vue 3 — front only</p>
        </div>
      </div>

      <div class="footer__links">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/about">À propos</RouterLink>
        <RouterLink to="/services">Services</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </div>

      <p class="footer__copy">© {{ year }} — Tous droits réservés</p>
    </div>
  </footer>
</template>
