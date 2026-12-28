<script>
  let project = $state("");
</script>

<form method="POST" action="?/create">
  <input name="projectName" bind:value={project} />
  <button type="submit"> Dodaj </button>
</form>
