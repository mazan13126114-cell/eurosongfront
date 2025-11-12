<script setup>
//import lifecycle
import { onMounted ,ref} from 'vue';
// lifecycle
let artists = ref([]);
let newArtist = ref({name: ''});
onMounted(() => {
  fetch('http://localhost:3000/artists')
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      artists.value = data;
    });
});
onMounted(() => {
  getArtists();
});
const getArtists = () => {
 fetch('http://localhost:3000/artists')
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      artists.value = data;
    });
}
const addArtist = () => {
 fetch('http://localhost:3000/artists', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
      { name: newArtist.value.name }
    )
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      getArtists();
    });

}
const deleteArtist = (artistId) => {
   fetch(`http://localhost:3000/artists/${artistId}`, {
    method: 'DELETE'
  })
    .then((res) => res.json())
    .then((data) => {
   getArtists();
    });
}
</script>
<template>
  <div>
    <h1>Artists</h1>
    <ul>
      <li v-for="artist in artists" :key="artist.artist_id">
        {{ artist.name }}
        <button @click="deleteArtist(artist.artist_id)">Delete artist</button>
      </li>
    </ul>
    <h2>Create New Artist</h2>
    <label>Add new artist:</label>
    <input type="text" id="name" v-model="newArtist.name" />
    <button @click="addArtist">Create</button>
  </div>
</template>
 

