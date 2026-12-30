<script>
    let { id, name = $bindable(), onedit } = $props()

    function save() {
        onedit(id, name)
    }
</script>

{id} <input type="text" id={id} bind:value={name}>
<button class="save-button" type="button" onclick={save}>Save</button>

