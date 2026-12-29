<script>
  import { enhance } from "$app/forms";

  const { projects } = $props();
</script>

Lista:
<ul>
  {#each projects as project (project.id)}
    <li>
      {project.name}
      <form method="POST" {@attach enhance()} action="?/delete">
        <input type="hidden" name="projectId" value={project.id} />
        <button type="submit"> Usuń </button>
      </form>
      <form method="POST" {@attach enhance()} action="?/rename">
        <input type="hidden" name="projectId" value={project.id} />
        <input type="text" name="projectName" maxlength="50" />
        <button type="submit">Zmień nazwe</button>
      </form>
    </li>
  {/each}
</ul>
