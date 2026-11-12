import { createApp } from 'vue';
import GamePage from './views/GamePage.vue';
import { initTheme } from './composables/useTheme';
import './styles/global.scss';

initTheme('light');
createApp(GamePage).mount('#app');
