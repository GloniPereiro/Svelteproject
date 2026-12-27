<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  const { data } = $props();
  // dodawanie
  /** @param {string} newProject */
  const Click = (newProject) => {
    projects.push({ name: newProject, id: crypto.randomUUID() });
  };

  // usuwanie
  /** @param {string} projectId */
  const Delete = (projectId) => {
    projects = projects.filter((project) => project.id != projectId);
  };
</script>

<AddProject {Click} />
<ProjectList projects={data.projects} {Delete} />
