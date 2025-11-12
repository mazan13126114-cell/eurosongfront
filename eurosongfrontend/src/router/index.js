//import createRouter and createWebHistory from vue-router
import { createRouter, createWebHistory } from 'vue-router';
import PageArtists from "../pages/Artists.vue";
import PageSongs from "../pages/Songs.vue";
import PageRanking from "../pages/Ranking.vue";
import PageVoting from "../pages/Voting.vue";
import PageHome from "../pages/Home.vue";


const routes = [
    { 
        path: '/', 
        name: 'home', 
        component: PageHome 
    },
    {   path: '/artists',   
        name: 'artists',
        component: PageArtists 
    },
    {
        path: '/ranking',
        name: 'ranking',
        component: PageRanking
    },
    {   path: '/songs',   
        name: 'songs',
        component: PageSongs 
    },
    {   path: '/voting',   
        name: 'voting',
        component: PageVoting       
    }
];
export const router = createRouter({
    history: createWebHistory(),
    routes
});