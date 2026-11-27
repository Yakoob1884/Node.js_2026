<script>
    import Child from "../Child/Child.svelte";

    import { fridgeMessages } from "../../stores/fridgeMessagesStore.js"

    const {name, children} = $props()

    function wipeFridge() {
        fridgeMessages.wipe()
    }


    function handleShowLove(name = "") {
        console.log(`${name}, feel loved`)
    }

    const cookieJar = $state(["🍪", "🍪", "🍪", "🍪", "🍪", "🍪", "🍪", "🍪"])

    function handleEatCookie() {
        cookieJar.pop()
    }

    /* assignment
        create handleEatCookie and onEatCookie
        children should be able to eat a cookie
        only the parents should be the ones who have access
        when a child eats a cookie, it disapears from the cookie jar
    */

</script>

<h2>There's {cookieJar.length} in the cookie jar</h2>


<h1>Hi, i'm {name}</h1>

<button onclick={wipeFridge}>Wipe fridge</button>

{#each children as child (child.id)}
    <Child {...child} 
        onShowLove={handleShowLove} 
        onEatCookie={handleEatCookie} 
        bind:cookieCount={cookieJar.length}/>
{/each}