<template>
  <img
    class="restaurant-image"
    src="./images/restaurant.png"
    alt="restaurant"
  />
  <h1 class="restaurant-title">La table</h1>
  <div class="trait"></div>

  <p class="restaurant-description">Restaurant Gastronomique</p>

  <div class="card">
    <div class="container">
      <h2 class="card-title">Réserver une table</h2>
      <p class="card-description">
        Complétez le formulaire ci-dessous <br />pour réserver une table
      </p> <br>

      <div v-if="success" style="text-align: center; color: #4caf50; margin-bottom: 20px; font-size: 18px;">
        Réservation confirmée avec succès !
      </div>
      <div v-if="errorMsg" style="text-align: center; color: red; margin-bottom: 20px;">
        {{ errorMsg }}
      </div>

      <form class="reservation-form" @submit.prevent="submitForm">
        <div class="form-group">
          <label for="name">Nom<span>*</span></label><br />
          <input
            type="text"
            id="name"
            name="name"
            v-model="user.name"
            placeholder="Votre nom complet"
            required
          />
        </div>
        <div class="form-group">
          <label for="email">Email<span>*</span></label><br />
          <input
            type="email"
            id="email"
            name="email"
            v-model="user.email"
            placeholder="example@gmail.com"
            required
          />
        </div>
        <div class="form-group">
          <label for="phone">Téléphone<span>*</span></label><br />
          <input
            type="tel"
            id="phone"
            name="phone"
            v-model="user.phone"
            placeholder="+33 6 12 34 56 78"
            required
          />
        </div>
        <div class="form-group">
          <label for="date">Date de réservation<span>*</span></label><br />
          <input type="datetime-local" id="date" name="date" v-model="user.date" :min="minDate" required />
        </div>
        <div class="form-group">
          <label for="people">Nombre de personnes<span>*</span></label><br />
          <select name="people" id="people" class="form-select" v-model="user.number_person" required>
            <option value="1">1 personne</option>
            <option value="2">2 personnes</option>
            <option value="3">3 personnes</option>
            <option value="4">4 personnes</option>
            <option value="5">5 personnes</option>
            <option value="6">6 personnes</option>
            <option value="7">7 personnes</option>
            <option value="8">8 personnes</option>
            <option value="9">9 personnes</option>
            <option value="10">10 personnes</option>
          </select>
        </div>
        <div class="form-group">
          <button type="submit">Confirmer la réservation</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import "./styles/reservation.css";
import axios from "axios";

import { ref } from "vue";

export default {
  name: "Reservation",
  setup() {
    const user = ref({
      name: '',
      email: '',
      phone: '',
      date: '',
      number_person: ''
      // ...
    });
    const success = ref(false);
    const errorMsg = ref('');

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const minDate = now.toISOString().slice(0, 16);

    function submitForm() {
      success.value = false;
      errorMsg.value = '';
      axios.post('http://localhost:3000/api/users', user.value)
        .then((res) => {
          console.log(res.data);
          success.value = true;
          user.value = {
            name: '',
            email: '',
            phone: '',
            date: '',
            number_person: ''
          };
        })
        .catch((error) => {
          errorMsg.value = error.response?.data?.message || error.message;
        });
    }

    return {
      user,
      success,
      errorMsg,
      submitForm,
      minDate
    };
  }
};
</script>
