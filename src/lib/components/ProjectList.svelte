<script>
  const { projects } = $props();
</script>

Lista:
<ul>
  {#each projects as project (project.id)}
    <li>
      {project.name}
      <form method="POST" action="?/delete">
        <input type="hidden" name="projectId" value={project.id} />
        <button type="submit"> Usuń </button>
      </form>
    </li>
  {/each}
</ul>
