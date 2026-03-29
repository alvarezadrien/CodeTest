<script setup>
import "./Contact.css";
import ContactForm from "../../components/ContactForm/ContactForm.vue";
</script>

<template>
  <section class="page">
    <div class="container">
      <h1>Contact</h1>
      <p class="muted">
        Formulaire front-only (pas d’envoi). Plus tard tu pourras brancher
        EmailJS si tu veux.
      </p>

      <div class="contact-wrap">
        <ContactForm />

        <aside class="contact-card">
          <h3>Infos</h3>
          <p><strong>Email :</strong> contact@exemple.com</p>
          <p><strong>Ville :</strong> Bruxelles</p>
          <p class="hint">Tu peux remplacer ces infos par les tiennes.</p>
        </aside>
      </div>
    </div>
  </section>
</template>
