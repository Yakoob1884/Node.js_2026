<script>
    import { fridgeMessages } from "../../stores/fridgeMessagesStore.js"

    console.log($fridgeMessages)
</script>

<h3>~ (O_o) ~</h3>

{#each $fridgeMessages as {name, message}}
    <p>{name}: {message}</p>
{/each}

<slot></slot>

<div id="welcome-mat">
    Welcome
</div>

<style>
    #welcome-mat {
        font-size: 2em;
        height: 3em;
        border: 2px solid goldenrod;
    }
</style>s