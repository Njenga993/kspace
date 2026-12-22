<template><svg class="kmark" viewBox="0 0 89.300 96" aria-hidden="true"><rect width="18" height="96" rx="4" /><path d="M66.6 0L86.3 0A3 3 0 0 1 88.773 4.698L59.039 48L88.773 91.302A3 3 0 0 1 86.3 96L66.6 96A3 3 0 0 1 64.127 94.698L33.227 49.698A3 3 0 0 1 33.227 46.302L64.127 1.302A3 3 0 0 1 66.6 0Z" /></svg></template>

<!-- The Kspace mark: a typing cursor beside a code bracket. The cursor blinks a few times, then rests. Pointing at it wakes it again. -->
<style scoped>
.kmark { flex: none; display: block; height: 22px; width: auto; } path { fill: currentColor; } rect { fill: var(--orange); animation: blink 1.100s 0.800s 4; } a:hover rect { animation: again 1.100s infinite; }
@keyframes blink { 0%, 50%, 100% { opacity: 1; } 51%, 99% { opacity: 0.100; } } @keyframes again { 0%, 50%, 100% { opacity: 1; } 51%, 99% { opacity: 0.100; } }
</style>
