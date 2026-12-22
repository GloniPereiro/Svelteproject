
Lista:
<ul>
    {#each projects as project}
    <li>{project}</li>
    {/each}
</ul>

<script>
    let {projects} = $props();
</script>