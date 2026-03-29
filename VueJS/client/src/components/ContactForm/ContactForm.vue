<script setup>
import "./ContactForm.css";
import { ref } from "vue";

const form = ref({ name: "", email: "", message: "" });
const errors = ref({ name: "", email: "", message: "" });
const sent = ref(false);

function validate() {
  errors.value = { name: "", email: "", message: "" };

  if (!form.value.name.trim()) errors.value.name = "Nom requis";
  if (!/\S+@\S+\.\S+/.test(form.value.email))
    errors.value.email = "Email invalide";
  if (!form.value.message.trim()) errors.value.message = "Message requis";

  return !errors.value.name && !errors.value.email && !errors.value.message;
}

function submit() {
  sent.value = false;
  if (!validate()) return;

  sent.value = true;
  form.value = { name: "", email: "", message: "" };
}
</script>

<template>
  <form class="cform" @submit.prevent="submit">
    <div class="cform__row">
      <label class="cform__label">Nom</label>
      <input class="cform__input" v-model="form.name" placeholder="Votre nom" />
      <p v-if="errors.name" class="cform__error">{{ errors.name }}</p>
    </div>

    <div class="cform__row">
      <label class="cform__label">Email</label>
      <input
        class="cform__input"
        v-model="form.email"
        placeholder="Votre email"
      />
      <p v-if="errors.email" class="cform__error">{{ errors.email }}</p>
    </div>

    <div class="cform__row">
      <label class="cform__label">Message</label>
      <textarea
        class="cform__input"
        rows="4"
        v-model="form.message"
        placeholder="Votre message"
      ></textarea>
      <p v-if="errors.message" class="cform__error">{{ errors.message }}</p>
    </div>

    <button class="cform__btn" type="submit">Envoyer</button>

    <p v-if="sent" class="cform__success">
      Merci ! Message prêt (front-only) ✨
    </p>
  </form>
</template>
