<script>
  /** @type {number[]} */
  let count = $state([])

  //let total = $derived(count.reduce((a, b) => a + b, 0))
  let total = $derived.by(() => {
    let total = 0;
    for (let i = 0; i < count.length; i++){
      total += count[i];
    }
    return total;
  })

  function increment() {
    count.push(22)
  }

  $inspect(count).with((type, values) => {
    console.log(type, values); 
  })
</script>

<h1>{count.join(" + ") || "0"} = {total}</h1>
<button onclick={increment}>Increment</button>
