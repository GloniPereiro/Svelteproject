<script>
  let project = $state("");
  let { click } = $props();

  const addProject = () => {
    if (!project.trim().length) {
      alert("pole nie może być puste");
      return;
    }
    click(project.trim());
    project = "";
  };
</script>

<input bind:value={project} />
<button onclick={addProject}> Dodaj </button>
