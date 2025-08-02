<template>
  <div class="movie-page px-4 py-6 text-white">
    <TabView v-model="activeTabIndex">
      <TabPanel header="Popular">
        <MovieGrid :movies="popularMovies" />
      </TabPanel>
      <TabPanel header="Now Playing">
        <MovieGrid :movies="nowPlayingMovies" />
      </TabPanel>
      <TabPanel header="Upcoming">
        <MovieGrid :movies="upcomingMovies" />
      </TabPanel>
    </TabView>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { fetchPopularMovies, fetchUpcomingMovies, fetchNowPlayingMovies } from '../tmdb'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import MovieGrid from '../components/MovieGrid.vue'

const popularMovies = ref([])
const upcomingMovies = ref([])
const nowPlayingMovies = ref([])
const activeTabIndex = ref(0)

const loadAll = async () => {
  try {
    const [popRes, upcRes, nowRes] = await Promise.all([
      fetchPopularMovies(1),
      fetchUpcomingMovies(1),
      fetchNowPlayingMovies(1),
    ])
    popularMovies.value = popRes.results
    upcomingMovies.value = upcRes.results
    nowPlayingMovies.value = nowRes.results
  } catch (error) {
    console.error('Gagal memuat data film:', error)
  }
}

onMounted(() => {
  loadAll()
})
</script>

<style scoped>
.movie-page {
  background-color: #111;
  min-height: 100vh;
}
</style>
