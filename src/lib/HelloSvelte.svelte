<script>
       import Logo from "./Logo.svelte";

       const name = 'Svelte';

       const content = "<h3>Hello World</h3>"

     
</script>

<style>
    h1 {
        color: red;
        margin: 10;
    }
  
</style> 
     


<div class="header">
    <h1>Hello {name.toUpperCase()}!</h1>
 
</div>
{@html content}

<Logo/>
