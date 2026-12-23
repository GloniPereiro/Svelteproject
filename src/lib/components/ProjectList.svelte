<script>
  const { projects, Delete } = $props();
</script>

Lista:
<ul>
  {#each projects as project (project.id)}
    <li>
      {project.name}<button onclick={() => Delete(project.id)}> Usuń </button>
    </li>
  {/each}
</ul>
