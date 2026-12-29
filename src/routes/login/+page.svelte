<script lang="ts">
  import { enhance } from "$app/forms";
  import type { ActionData } from "./$types";
  let { form }: { form: ActionData } = $props();
</script>

<h1>Login</h1>
<form method="POST" action="?/signInEmail" {@attach enhance()}>
  <label for="email">Email</label>
  <input type="email" name="email" />
  <label for="password">Hasło</label>
  <input type="password" name="password" />
  <button>Zaloguj</button>
  <label>
    Nazwa konta (przy rejestracji)
    <input name="name" />
  </label>
  <button formaction="?/signUpEmail">Zarejestruj</button>
</form>
<p style="color: red">{form?.message ?? ""}</p>
