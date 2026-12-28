<script>
      /** @type {{id: number | string, name: string, done: boolean}}*/
    const {id, name, done} = $props ();

    /** @type {Record<string, string>}*/
    const emojis = {
        "1": "👻",
        "2": "👀",
        "3": "👽",
        "4": "🤺",

    }
    const emoji = $derived (emojis[id]);

    $inspect(emoji);
</script>

{emoji}

{#if done}
<strike>{id} - {name}</strike>
{:else}
  {id} - {name}
{/if}