<script>
  import { enhance } from "$app/forms";
</script>

<form method="POST" {@attach enhance()} action="?/create">
  <input name="projectName" />
  <button type="submit"> Dodaj </button>
</form>
