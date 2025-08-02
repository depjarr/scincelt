import axios from 'axios'

const apiKey = import.meta.env.VITE_TMDB_API_KEY
const baseUrl = 'https://api.themoviedb.org/3'

export const fetchPopularMovies = async (page = 1) => {
  const res = await axios.get(`${baseUrl}/movie/popular?api_key=${apiKey}&language=en-US&page=${page}`)
  return res.data
}

export const fetchUpcomingMovies = async (page = 1) => {
  const res = await axios.get(`${baseUrl}/movie/upcoming?api_key=${apiKey}&language=en-US&page=${page}`)
  return res.data
}

export const fetchNowPlayingMovies = async (page = 1) => {
  const res = await axios.get(`${baseUrl}/movie/now_playing?api_key=${apiKey}&language=en-US&page=${page}`)
  return res.data
}

export const fetchMovieDetail = async (id) => {
  const res = await axios.get(`${baseUrl}/movie/${id}?api_key=${apiKey}&language=en-US`)
  return res.data
}

export const fetchMovieVideos = async (movieId) => {
  const res = await axios.get(`${baseUrl}/movie/${movieId}/videos?api_key=${apiKey}&language=en-US`)
  return res.data
}
