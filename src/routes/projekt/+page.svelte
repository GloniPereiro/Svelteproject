<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  import { enhance } from "$app/forms";

  const { data } = $props();
</script>

<form method="post" action="?/signOut" {@attach enhance()}>
  <button>Sign out</button>
</form>

<AddProject />
<ProjectList projects={data.projects} />
