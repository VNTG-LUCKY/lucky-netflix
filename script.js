const API_KEY = '3451f716a48299c6887d973164c69fac';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const moviesGrid = document.getElementById('movies-grid');

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        moviesGrid.innerHTML = '<div class="loading">영화를 불러오는 중...</div>';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            moviesGrid.innerHTML = '<div class="error">영화를 찾을 수 없습니다.</div>';
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        moviesGrid.innerHTML = '<div class="error">영화를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.</div>';
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image';
    
    const title = movie.title || '제목 없음';
    const popularity = movie.popularity ? Math.round(movie.popularity * 10) / 10 : 0;
    
    card.innerHTML = `
        <img src="${posterPath}" alt="${title}" class="movie-poster" 
             onerror="this.src='https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image'">
        <div class="movie-info">
            <h3 class="movie-title">${title}</h3>
            <p class="movie-popularity">인기도 : ${popularity}</p>
        </div>
    `;
    
    // 카드 클릭 이벤트 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 선택:', title);
        // 여기에 상세 페이지로 이동하는 로직을 추가할 수 있습니다
    });
    
    return card;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', fetchMovies);


