<script lang="ts">
  import { enhance } from "$app/forms";
  import Input from "./Input.svelte";
  import Button from "./Button.svelte";
</script>

<div class="bg-white p-8 rounded-lg shadow-md w-full">
  <form method="POST" {@attach enhance()} class="flex gap-2 items-end">
    <div class="flex-1">
      <Input
        type="text"
        what="projectName"
        inputText="Nazwa Projektu"
        placeholder="Nazwa123"
        required="required"
        maxLength="50"
      />
    </div>
    <Button buttonText="Dodaj Projekt" formAction="?/create" />
  </form>
</div>
