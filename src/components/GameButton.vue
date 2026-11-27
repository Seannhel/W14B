<template>
  <div>
    <button @click="play" :disabled="loading">
      Play Game
    </button>
    <p>{{ error }}</p>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  emits: ['result'],
  data() {
    return {
      loading: false,
      error: ''
    }
  },
  methods: {
    async play() {
      this.loading = true
      this.error = ''

      try {
        // Get a random number
        const res = await axios.get(
          'https://www.randomnumberapi.com/api/v1.0/randomnumber'
        )

        // Send number to GamePage
        this.$emit('result', res.data[0])
      } catch {
        this.error = 'Could not get number!'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>