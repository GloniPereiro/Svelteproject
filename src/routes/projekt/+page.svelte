<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  const { data } = $props();
</script>

<AddProject />
<ProjectList projects={data.projects} />
