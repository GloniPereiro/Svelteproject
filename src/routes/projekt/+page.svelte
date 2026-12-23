<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";

  let projects = $state([
    { name: "CMS", id: "1" },
    { name: "PAI", id: "2" },
    { name: "Sieci", id: "3" },
  ]);
  /** @param {string} newProject */
  // linia wyżej dodane przez bota
  const click = (newProject) => {
    projects.push({ name: newProject, id: crypto.randomUUID() });
  };
</script>

<AddProject {click} />
<ProjectList {projects} />
