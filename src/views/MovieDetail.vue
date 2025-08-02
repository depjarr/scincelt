<template>
  <div class="movie-detail bg-gray-900 text-white min-h-screen px-4 py-6">
    <div v-if="movie" class="max-w-4xl mx-auto">
      <div class="flex flex-col md:flex-row gap-6">
        <img
          :src="getImageUrl(movie.poster_path)"
          :alt="movie.title"
          class="w-full md:w-1/3 rounded-xl shadow-lg"
        />
        <div class="flex-1">
          <h1 class="text-4xl font-bold mb-2">{{ movie.title }}</h1>

          <!-- ⭐ Penanganan aman untuk rating -->
          <p
            v-if="movie.vote_average !== undefined && movie.vote_average !== null"
            class="text-yellow-400 font-semibold text-lg mb-4"
          >
            ⭐ {{ Number(movie.vote_average).toFixed(1) }} / 10
          </p>
          <span v-else class="text-gray-400 mb-4 block">Rating not available</span>

          <p class="text-gray-300 mb-2">
            <strong>Release Date:</strong> {{ movie.release_date }}
          </p>
          <p class="text-gray-200 mb-4">{{ movie.overview }}</p>

          <a
            v-if="trailerUrl"
            :href="trailerUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded transition duration-300"
          >
            🎬 Watch Trailer
          </a>
          <span v-else class="text-gray-400">Trailer not available</span>
        </div>
      </div>
    </div>
    <div v-else class="text-center text-white">Loading...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchMovieDetail, fetchMovieVideos } from '../tmdb'

const route = useRoute()
const movie = ref(null)
const trailerUrl = ref(null)

const getImageUrl = (path) =>
  path ? `https://image.tmdb.org/t/p/w500${path}` : ''

const loadMovie = async () => {
  const id = route.params.id

  try {
    const detail = await fetchMovieDetail(id)
    movie.value = detail
    console.log('Detail movie:', detail) // Debug (boleh dihapus nanti)

    const videoData = await fetchMovieVideos(id)
    const trailer = videoData.results.find(
      (v) => v.type === 'Trailer' && v.site === 'YouTube'
    )
    if (trailer) {
      trailerUrl.value = `https://www.youtube.com/watch?v=${trailer.key}`
    }
  } catch (error) {
    console.error('Gagal memuat detail film:', error)
  }
}

onMounted(() => {
  loadMovie()
})
</script>

<style scoped>
.movie-detail {
  background-color: #111;
}
</style>
