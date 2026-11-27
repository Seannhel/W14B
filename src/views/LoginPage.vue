<template>
  <div>
    <h1>Login</h1>

    <!-- Login form -->
    <form @submit.prevent="login">
      <input v-model="email" placeholder="Email">
      <input v-model="password" type="password"
        placeholder="Password">
      <button>Login</button>
    </form>

    <p>{{ error }}</p>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      email: '',
      password: '',
      error: ''
    }
  },
  methods: {
    async login() {
      try {
        // Send login details to API
        const res = await axios.post(
          'https://reqres.in/api/login',
          {
            email: this.email,
            password: this.password
          }
        )

        // Save login token and open game
        this.$cookies.set('token', res.data.token)
        this.$router.push('/game')
      } catch {
        this.error = 'Login failed!'
      }
    }
  }
}
</script>