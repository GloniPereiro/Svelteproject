<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  import { enhance } from "$app/forms";

  const { data, form } = $props();
</script>

<form method="post" action="?/signOut" {@attach enhance()}>
  <button>Sign out</button>
</form>

<AddProject />
<p style="color: red">{form?.message ?? ""}</p>

<ProjectList projects={data.projects} />
