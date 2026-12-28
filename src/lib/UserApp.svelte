<script>

    import UserRow from "./UserRow.svelte";

const user = {
    id: "1",
    name: "ehan",
    address: "Bandung"
}
</script>

<table>
    <thead>
        <tr>
            <th>id</th>
            <th>Name</th>
            <th>Address</th>
        </tr>
    </thead>
    <tbody>
    <UserRow {...user}/>
    </tbody>
</table>