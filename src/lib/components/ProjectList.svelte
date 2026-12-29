<script>
  import { enhance } from "$app/forms";
  import Button from "./Button.svelte";
  import Input from "./Input.svelte";

  const { projects } = $props();
</script>

<h2 class="text-lg font-semibold">Lista Projektów:</h2>
<ul class=" gap-3">
  {#each projects as project (project.id)}
    <li class="border rounded-lg p-4 bg-white flex flex-col gap-3">
      <div class="flex justify-between items-center">
        {project.name}
        <form method="POST" {@attach enhance()}>
          <input type="hidden" name="projectId" value={project.id} />
          <Button formAction="?/delete" buttonText="Usuń" color="red" />
        </form>
      </div>
      <form method="POST" {@attach enhance()} class="flex gap-2 items-end">
        <input type="hidden" name="projectId" value={project.id} />
        <div class="flex-1">
          <Input
            inputText="Zmień nazwe"
            type="text"
            what="projectName"
            maxLength="50"
            value={project.name}
            required="required"
          />
        </div>
        <Button formAction="?/rename" buttonText="Zmień nazwe" color="gray" />
      </form>
    </li>
  {/each}
</ul>
