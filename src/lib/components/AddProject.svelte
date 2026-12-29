<script lang="ts">
  import { enhance } from "$app/forms";
  import Input from "./Input.svelte";
  import Button from "./Button.svelte";
</script>

<form method="POST" {@attach enhance()} class="">
  <Input
    type="text"
    what="projectName"
    inputText="Nazwa Projektu"
    placeholder="Nazwa123"
    required="required"
    maxLength="50"
  />
  <Button buttonText="Dodaj Projekt" formAction="?/create" />
</form>
