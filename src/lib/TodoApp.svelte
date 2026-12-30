<script>

    import Todo from "../lib/Todo.svelte"
    import EditTodo from "./EditTodo.svelte";

    /** @type {{ id: number, name: string }[]} */
    let data = $state([])
    let nextId = 0
    let todoName = $state('')
    /** @type {number | null} */
    let editingId = $state(null)

    /** @param {SubmitEvent} event */
    function add(event) {
        event.preventDefault()
        const name = todoName.trim()
        if (!name) return

        data.push({
            id: nextId++,
            name,
        })
        todoName = ''
    }

    /** @param {number} todoId */
    function remove(todoId) {
        data = data.filter((todo) => todo.id !== todoId)
    }

    /** @param {number} todoId @param {string} name */
    function onEdit(todoId, name) {
        data = data.map((todo) => todo.id === todoId ? { ...todo, name } : todo)
        editingId = null
    }
</script>

<form onsubmit={add}>
    <input type="text" bind:value={todoName}>
    <button type="submit">Add</button>
</form>

<ul>
   {#each data as todo (todo.id)}
      <li>
       {#if editingId === todo.id}
         <EditTodo id={todo.id} bind:name={todo.name} onedit={onEdit}/>
        {:else}
         <Todo {...todo}/>
         <button type="button" onclick={() => editingId = todo.id}>Edit</button>
         <button type="button" onclick={() => remove(todo.id)}>Remove</button>
        {/if}
      </li>
   {/each}
</ul>

<style>
    :global {
           .save-button {
        padding: 0.55rem 1rem;
        border: 0;
        border-radius: 0.5rem;
        background: #15803d;
        color: white    ;
        font: inherit;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 2px 5px rgb(0 0 0 / 15%);
        transition: background-color 150ms ease, transform 150ms ease, box-shadow 150ms ease;
    }

    .save-button:hover {
        background: #166534;
        box-shadow: 0 4px 9px rgb(0 0 0 / 20%);
        transform: translateY(-1px);
    }

   
    }
</style>