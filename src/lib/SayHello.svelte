<script>
    let person = $state({
        firstName: "",
        lastName: ""
    })
    let greeting = $state("")

    function sayHello() {
        greeting = `Hello ${person.firstName} ${person.lastName}`
    }
</script>

<div>
    <input type="text" bind:value={person.firstName} placeholder="First Name"> <br/>
    <input type="text" bind:value={person.lastName} placeholder="Last Name"> <br/>
    <button onclick={sayHello}>Say Hello</button>
    <h1>{greeting}</h1>
     </div>