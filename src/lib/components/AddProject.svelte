<script lang="ts">
  import { enhance } from "$app/forms";
</script>

<form method="POST" {@attach enhance()} action="?/create">
  <input name="projectName" maxlength="50" />
  <button type="submit"> Dodaj </button>
</form>
