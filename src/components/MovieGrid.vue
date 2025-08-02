<template>
  <div class="movie-grid">
    <router-link
      v-for="movie in movies"
      :key="movie.id"
      :to="`/movie/${movie.id}`"
      class="movie-card"
    >
      <img
        v-if="movie.poster_path"
        :src="`https://image.tmdb.org/t/p/w500${movie.poster_path}`"
        :alt="movie.title"
        class="movie-poster"
      />
      <div class="movie-title">{{ movie.title }}</div>
      <div class="movie-rating">⭐ {{ movie.vote_average.toFixed(1) }} / 10</div>
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  movies: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.movie-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}
.movie-card {
  background: #222;
  color: #fff;
  padding: 0.5rem;
  border-radius: 8px;
  width: 150px;
  text-align: center;
  text-decoration: none;
  transition: transform 0.2s;
}
.movie-card:hover {
  transform: scale(1.05);
}
.movie-poster {
  width: 100%;
  border-radius: 6px;
  margin-bottom: 0.5rem;
}
.movie-title {
  font-weight: bold;
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
}
.movie-rating {
  color: #ffd700;
  font-size: 0.85rem;
}
</style>
