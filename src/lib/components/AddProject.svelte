<script>
  let project = $state("");
  let { Click } = $props();

  const addProject = () => {
    if (!project.trim().length) {
      alert("pole nie może być puste");
      return;
    }
    Click(project.trim());
    project = "";
  };
</script>

<form method="POST" action="?/create">
  <input name="projectName" bind:value={project} />
  <button type="submit"> Dodaj </button>
</form>
