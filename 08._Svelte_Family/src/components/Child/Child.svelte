<script>
    const { name, familySheep, isGirl, onShowLove, onEatCookie, cookieCount = $bindable()} = $props()

    import { fridgeMessages } from "../../stores/fridgeMessagesStore.js"

    let fridgeMessagesInput = $state("")

    function writeFridgeMessage(){
        // Equal solutions
        
        // fridgeMessages.set([...$fridgeMessages, {name, message: fridgeMessagesInput}])

        fridgeMessages.update((fridgeMessagesStoreValue) => {
            fridgeMessagesStoreValue.push({name, message: fridgeMessagesInput})
            return fridgeMessagesStoreValue
        })

        fridgeMessagesInput = ""
    }
    
</script>

<div 
    class={familySheep || "not-a-sheep"}
    class:is-girl={isGirl}
    class:is-boy={!isGirl}
>
    <h2>I am {name}</h2>

    <button onclick={() => onShowLove(name)}>Show Love</button>
    <button onclick={onEatCookie}>Eat a cookie</button>

    <input bind:value={fridgeMessagesInput}>
    <button onclick={writeFridgeMessage}>Write fridge message</button>
</div>

<style>
    .black-sheep h2 {
        color: blueviolet;
    }
    
    .grey-sheep h2{
        color: aquamarine;
    }

    .not-a-sheep h2 {
        color: greenyellow;
    }

    .is-girl {
        border: 0.3rem dashed blue;
    }

    .is-boy{
        border: 0.3rem dotted pink;
    }
</style>