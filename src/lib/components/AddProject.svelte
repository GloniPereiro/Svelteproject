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

<input bind:value={project} />
<button onclick={addProject}> Dodaj </button>
