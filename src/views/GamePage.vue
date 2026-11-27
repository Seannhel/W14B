<template>
  <div>
    <!-- Check if user is logged in -->
    <div v-if="loggedIn">
      <h1>Higher or Lower</h1>

      <ScoreBoard :wins="wins" :losses="losses"/>

      <GameButton @result="updateScore"/>

      <h2>{{ message }}</h2>

      <button @click="logout">Logout</button>
    </div>

    <div v-else>
      <h2>You must login first!</h2>
      <router-link to="/">Go to Login</router-link>
    </div>
  </div>
</template>

<script>
import ScoreBoard from '../components/ScoreBoard.vue'
import GameButton from '../components/GameButton.vue'

export default {
  components: {
    ScoreBoard,
    GameButton
  },
  data() {
    return {
      loggedIn: false,
      wins: 0,
      losses: 0,
      message: ''
    }
  },
  mounted() {
    // Load saved cookies
    this.loggedIn = !!this.$cookies.get('token')
    this.wins = Number(this.$cookies.get('wins')) || 0
    this.losses = Number(this.$cookies.get('losses')) || 0
  },
  methods: {
    updateScore(number) {
      // Check if player wins or loses
      if (number >= 50) {
        this.wins++
        this.message = number + ' - You win!'
      } else {
        this.losses++
        this.message = number + ' - You lose!'
      }

      // Save scores in cookies
      this.$cookies.set('wins', this.wins)
      this.$cookies.set('losses', this.losses)
    },
    logout() {
      // Remove token and return to login
      this.$cookies.remove('token')
      this.$router.push('/')
    }
  }
}
</script>