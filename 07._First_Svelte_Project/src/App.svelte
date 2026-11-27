<script>
  import Weapons from "./components/Weapons/Weapons.svelte"
  import Planets from "./components/Planets/Planets.svelte"
  
  const version = "First"
</script>

<h1>My {version} Svelte app</h1>

<h2>Under construction</h2>

<Weapons weapon="Scrimitar" damage={4}></Weapons>
<Planets></Planets>

<style>
  h1 {
    color: #420420;
  }
</style>