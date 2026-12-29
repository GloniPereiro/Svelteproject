<script>
  import AddProject from "#lib/components/AddProject.svelte";
  import ProjectList from "#lib/components/ProjectList.svelte";
  import Button from "#lib/components/Button.svelte";
  import ErrorMessage from "#lib/components/ErrorMessage.svelte";
  import { enhance } from "$app/forms";

  const { data, form } = $props();
</script>

<div class="min-h-screen py-10 px-4 bg-gray-100">
  <div class="max-w-2xl mx-auto gap-6 flex flex-col">
    <header class="flex justify-between items-center">
      <h1 class="text-3xl font-bold">Moje Projekty</h1>

      <form method="post" action="?/signOut" {@attach enhance()}>
        <Button buttonText="Wyloguj" formAction="?/signOut" color="white" />
      </form>
    </header>
    {#if form?.message}
      <ErrorMessage message={form?.message ?? ""} />
    {/if}
    <AddProject />

    <ProjectList projects={data.projects} />
  </div>
</div>
