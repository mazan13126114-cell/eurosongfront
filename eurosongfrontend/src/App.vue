<script setup>
import { ref } from 'vue';
import Counter from './components/Counter.vue';

//data
let students = ref([
 {
    name: 'Raja',
    value: 10
  },
  {
    name: 'Collin',
    value: 5
  },
  {
    name: 'Mazan',
    value: 15
  }
]);
</script>

<template>
    <div>
      <nav>
        <RouterLink to="/">Home</RouterLink> |
        <RouterLink to="/songs">Songs</RouterLink> |
        <RouterLink to="/artists">Artists</RouterLink> |
        <RouterLink to="/ranking">Ranking</RouterLink> |
        <RouterLink to="/voting">Voting</RouterLink>
      </nav>
       <RouterView />
    </div>
</template>