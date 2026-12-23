<script>
  let { projects } = $props();
</script>

Lista:
<ul>
  {#each projects as project (project.id)}
    <li>{project.name}</li>
  {/each}
</ul>
