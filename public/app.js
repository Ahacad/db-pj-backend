// Global state
let episodes = [];
let currentEpisodeIndex = -1;
let selectedEpisodeIndex = 0;
let isPlaying = false;

// DOM elements
const audioPlayer = document.getElementById('audio-player');
const playerContainer = document.getElementById('player-container');
const episodesList = document.getElementById('episodes-list');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressBarContainer = document.querySelector('.progress-bar-container');
const currentTimeDisplay = document.getElementById('current-time');
const totalTimeDisplay = document.getElementById('total-time');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const trackList = document.getElementById('track-list');
const currentEpisodeDisplay = document.getElementById('current-episode-display');

// Fetch episodes from API
async function fetchEpisodes() {
    try {
        const response = await fetch('/api/episodes');
        if (!response.ok) {
            throw new Error('Failed to fetch episodes');
        }
        episodes = await response.json();
        renderEpisodes();
    } catch (error) {
        console.error('Error fetching episodes:', error);
        episodesList.innerHTML = '<div class="loading">Error loading episodes. Please try again later.</div>';
    }
}

// Render episodes list
function renderEpisodes() {
    if (episodes.length === 0) {
        episodesList.innerHTML = '<div class="loading">No episodes available yet.</div>';
        return;
    }

    episodesList.innerHTML = '';
    episodes.forEach((episode, index) => {
        const episodeItem = document.createElement('div');
        episodeItem.className = 'episode-item';
        if (index === selectedEpisodeIndex) {
            episodeItem.classList.add('selected');
        }

        episodeItem.innerHTML = `
            <div class="episode-number">${episode.episode_number}. ${episode.title}</div>
            <div class="episode-description">${episode.description || ''}</div>
        `;

        episodeItem.addEventListener('click', () => {
            selectEpisode(index);
        });

        episodesList.appendChild(episodeItem);
    });

    // Update selected episode on initial render
    if (selectedEpisodeIndex >= 0 && selectedEpisodeIndex < episodes.length) {
        updateSelectedEpisode();
    }
}

// Select an episode
function selectEpisode(index) {
    if (index < 0 || index >= episodes.length) return;

    selectedEpisodeIndex = index;
    updateSelectedEpisode();
}

// Update selected episode visual state
function updateSelectedEpisode() {
    const episodeItems = document.querySelectorAll('.episode-item');
    episodeItems.forEach((item, index) => {
        if (index === selectedEpisodeIndex) {
            item.classList.add('selected');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('selected');
        }
    });
}

// Load and play episode
function loadEpisode(index) {
    if (index < 0 || index >= episodes.length) return;

    currentEpisodeIndex = index;
    selectedEpisodeIndex = index;
    const episode = episodes[index];

    // Update player info
    playerTitle.textContent = `${episode.episode_number}. ${episode.title}`;
    playerArtist.textContent = episode.description || '';
    trackList.textContent = episode.track_listing || 'Track listing not available';
    currentEpisodeDisplay.textContent = episode.episode_number;

    // Load audio
    audioPlayer.src = episode.audio_url;
    audioPlayer.load();

    // Show player container
    playerContainer.classList.remove('hidden');

    // Update selected episode
    updateSelectedEpisode();

    // Auto-play
    playAudio();
}

// Play audio
function playAudio() {
    audioPlayer.play()
        .then(() => {
            isPlaying = true;
            playPauseBtn.textContent = '⏸ PAUSE';
        })
        .catch(error => {
            console.error('Error playing audio:', error);
            alert('Unable to play this episode. The audio file may not be available.');
        });
}

// Pause audio
function pauseAudio() {
    audioPlayer.pause();
    isPlaying = false;
    playPauseBtn.textContent = '▶ PLAY';
}

// Toggle play/pause
function togglePlayPause() {
    if (currentEpisodeIndex === -1) {
        // No episode loaded, load the selected one
        loadEpisode(selectedEpisodeIndex);
    } else {
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }
}

// Play next episode
function playNext() {
    const nextIndex = (currentEpisodeIndex + 1) % episodes.length;
    loadEpisode(nextIndex);
}

// Play previous episode
function playPrevious() {
    const prevIndex = currentEpisodeIndex - 1 >= 0 ? currentEpisodeIndex - 1 : episodes.length - 1;
    loadEpisode(prevIndex);
}

// Navigate episode selection
function navigateEpisode(direction) {
    let newIndex = selectedEpisodeIndex + direction;

    if (newIndex < 0) newIndex = 0;
    if (newIndex >= episodes.length) newIndex = episodes.length - 1;

    selectEpisode(newIndex);
}

// Format time in MM:SS
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Update progress bar
function updateProgress() {
    const { currentTime, duration } = audioPlayer;

    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        currentTimeDisplay.textContent = formatTime(currentTime);
        totalTimeDisplay.textContent = formatTime(duration);
    }
}

// Seek in audio
function seek(event) {
    const rect = progressBarContainer.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const seekTime = percentage * audioPlayer.duration;

    if (!isNaN(seekTime)) {
        audioPlayer.currentTime = seekTime;
    }
}

// Keyboard controls
function handleKeyPress(event) {
    // Prevent default for navigation keys
    const navigationKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '];
    if (navigationKeys.includes(event.key)) {
        event.preventDefault();
    }

    switch(event.key) {
        case ' ': // Space - play/pause
            togglePlayPause();
            break;
        case 'ArrowUp': // Up - previous episode in list
            navigateEpisode(-1);
            break;
        case 'ArrowDown': // Down - next episode in list
            navigateEpisode(1);
            break;
        case 'ArrowLeft': // Left - seek backward 10s
            if (audioPlayer.currentTime) {
                audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 10);
            }
            break;
        case 'ArrowRight': // Right - seek forward 10s
            if (audioPlayer.currentTime && audioPlayer.duration) {
                audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 10);
            }
            break;
        case 'n':
        case 'N': // N - next episode
            if (currentEpisodeIndex !== -1) {
                playNext();
            }
            break;
        case 'p':
        case 'P': // P - previous episode
            if (currentEpisodeIndex !== -1) {
                playPrevious();
            }
            break;
    }
}

// Event listeners
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', playPrevious);
nextBtn.addEventListener('click', playNext);
progressBarContainer.addEventListener('click', seek);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', playNext);
audioPlayer.addEventListener('loadedmetadata', () => {
    totalTimeDisplay.textContent = formatTime(audioPlayer.duration);
});

// Keyboard event listener
document.addEventListener('keydown', handleKeyPress);

// Initialize app
fetchEpisodes();
