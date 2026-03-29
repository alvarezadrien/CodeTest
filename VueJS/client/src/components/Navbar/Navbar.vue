<script setup>
import "./Navbar.css";
import { useNavbar } from "../../composables/useNavbar";

const { isOpen, isScrolled, toggle, close } = useNavbar();

const links = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': isScrolled }">
    <div class="container nav__inner">
      <!-- Brand : TOUT cliquable -->
      <RouterLink
        class="nav__brand"
        to="/"
        @click="close"
        aria-label="Retour à l'accueil"
      >
        <span class="nav__logo">◆</span>
        <span class="nav__name">MonVitrine</span>
      </RouterLink>

      <!-- Desktop links : chaque item = gros lien cliquable -->
      <nav class="nav__links" aria-label="Navigation principale">
        <RouterLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="nav__item"
          @click="close"
        >
          <span class="nav__itemInner">{{ l.label }}</span>
        </RouterLink>
      </nav>

      <!-- Burger : zone cliquable large -->
      <button
        class="nav__burger"
        type="button"
        @click="toggle"
        :aria-expanded="isOpen"
        aria-label="Ouvrir le menu"
      >
        <span class="nav__burgerLine"></span>
        <span class="nav__burgerLine"></span>
      </button>
    </div>

    <!-- Mobile overlay : cliquable pour fermer -->
    <div
      v-if="isOpen"
      class="nav__overlay"
      @click="close"
      aria-hidden="true"
    ></div>

    <!-- Mobile drawer : liens full width cliquables -->
    <div
      class="nav__drawer"
      :class="{ 'nav__drawer--open': isOpen }"
      role="dialog"
      aria-label="Menu mobile"
    >
      <div class="nav__drawerHeader">
        <span class="nav__drawerTitle">Menu</span>
        <button
          class="nav__close"
          type="button"
          @click="close"
          aria-label="Fermer le menu"
        >
          ✕
        </button>
      </div>

      <div class="nav__drawerLinks">
        <RouterLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="nav__drawerItem"
          @click="close"
        >
          <span class="nav__drawerItemInner">{{ l.label }}</span>
        </RouterLink>
      </div>

      <p class="nav__hint">Clique dehors ou appuie sur “Échap” pour fermer.</p>
    </div>
  </header>
</template>
