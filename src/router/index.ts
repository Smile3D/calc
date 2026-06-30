import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TileView from '@/views/TileView.vue'
import WallpaperView from '@/views/WallpaperView.vue'
import PaintView from '@/views/PaintView.vue'
import LaminateView from '@/views/LaminateView.vue'
import PlasterView from '@/views/PlasterView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/tile', component: TileView },
    { path: '/wallpaper', component: WallpaperView },
    { path: '/paint', component: PaintView },
    { path: '/laminate', component: LaminateView },
    { path: '/plaster', component: PlasterView },
  ],
})

export default router
