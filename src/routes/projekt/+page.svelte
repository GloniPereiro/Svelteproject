<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  // lista mockup projektów
  let projects = $state([
    { name: "CMS", id: "1" },
    { name: "PAI", id: "2" },
    { name: "Sieci", id: "3" },
  ]);
  // funkcja dodawania projektu do listy
  /** @param {string} newProject */
  // linia wyżej dodane przez bota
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
<ProjectList {projects} {Delete} />
