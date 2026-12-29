<script>
  import { enhance } from "$app/forms";
  import Button from "./Button.svelte";
  import Input from "./Input.svelte";

  const { projects } = $props();
</script>

Lista Projektów:
<ul>
  {#each projects as project (project.id)}
    <li>
      {project.name}
      <form method="POST" {@attach enhance()}>
        <input type="hidden" name="projectId" value={project.id} />
        <Button formAction="?/delete" buttonText="Usuń projekt" />
      </form>
      <form method="POST" {@attach enhance()}>
        <input type="hidden" name="projectId" value={project.id} />

        <Input
          inputText="Zmień nazwe"
          type="text"
          what="projectName"
          maxLength="50"
          placeholder="nowa Nazwa123"
          required="required"
        />
        <Button formAction="?/rename" buttonText="Zmień nazwe" />
      </form>
    </li>
  {/each}
</ul>
