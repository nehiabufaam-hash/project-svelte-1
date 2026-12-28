<script>

    import Todo from "../lib/Todo.svelte"

    const data = $state([
        {
            id: 1,
            name:"belajar HTML",
            done: true
        },
        {
            id: 2,
            name:"belajar CSS",
            done: false
        },
        {
            id: 3,
            name:"belajar JavaScript",
            done: true
        },
        {
            id: 4,
            name:"belajar NodeJS",
            done: false
        },
    ])

    function remove(){
        data.shift();
    }
</script>
<button onclick={remove}>Remove</button>

<ul>
   {#each data as todo (todo.id)}
      <li>
        <Todo {...todo}/>
      </li>
   {/each}
</ul>