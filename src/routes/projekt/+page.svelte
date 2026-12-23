<!--------------------------------------------------------------------------------------------------->
<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";

  let projects = $state(["CMS", "PAI", "Sieci"]);
  const click = (newProject) => {
    projects.push(newProject);
  };
</script>

<AddProject {click} />
<ProjectList {projects} />
