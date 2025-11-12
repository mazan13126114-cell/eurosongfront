<script setup>
import { ref } from 'vue';

//props
const props = defineProps({
    counterName: String,
    initialValue: Number
});

// Use the props instead of hardcoded values!
let counterValue = ref(props.initialValue || 0);
let disableDecrementButton = ref(props.initialValue <= 0);
let showDescription = ref(true);    

//methods
const disableDecrementLogic = () => {
    if (counterValue.value > 0) {
        disableDecrementButton.value = false;
    }
};

const increment = () => {
    counterValue.value += 1;
    disableDecrementLogic();
};

const decrement = () => {
    counterValue.value -= 1;
    if (counterValue.value > 0) {
        disableDecrementButton.value = false;
    } else {
        disableDecrementButton.value = true;
    }
};

const toggleDescription = () => {
    showDescription.value = !showDescription.value;
};  
</script>

<template>
    <div>
        <h2>{{ props.counterName }}</h2>
        <p v-if="showDescription">
            Has a value of {{ counterValue }}.
        </p>
        <button @click="increment">
            Add 1
        </button>
        <button @click="decrement" :disabled="disableDecrementButton">
            Subtract 1
        </button>
        <button @click="toggleDescription">
            Toggle Description
        </button>
    </div>
</template>