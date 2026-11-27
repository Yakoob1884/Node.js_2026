<script>
    let {weapon, damage} = $props()

    function resetDamage() {
        damage = 0
    }

</script>

<!--
    Why write components with Pascal case?

    1. Easy to differentiate is a component and what is plain html when used as a tag
    2. Historical reason: components used to be classes

-->

<h4>Weapons</h4>
<p>{weapon}</p>
<p>{damage}</p>
<button onclick={() => damage++}>Increase damage</button>
<button onclick={resetDamage}>Reset damage</button>
