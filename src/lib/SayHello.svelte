<script>
    let person = $state.raw({
        firstName: "",
        lastName: ""
    })
    let firstName = $state("")
    let lastName = $state("")
   

    function sayHello() {
        person = {
            firstName: firstName,
            lastName: lastName

        }
    }
</script>

<div>
    <input type="text" bind:value={person.firstName} placeholder="First Name"> <br/>
    <input type="text" bind:value={person.lastName} placeholder="Last Name"> <br/>
    <button onclick={sayHello}>Say Hello</button>
    <h1>Hello {person.firstName} {person.lastName}</h1>
     </div>