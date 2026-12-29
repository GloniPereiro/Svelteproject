<script lang="ts">
  import Button from "#lib/components/Button.svelte";
  import Input from "#lib/components/Input.svelte";

  import ErrorMessage from "#lib/components/ErrorMessage.svelte";

  import { enhance } from "$app/forms";
  import type { ActionData } from "./$types";
  let { form }: { form: ActionData } = $props();
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100">
  <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>
    <form
      method="POST"
      action="?/signInEmail"
      {@attach enhance()}
      class="flex flex-col gap-4"
    >
      <Input
        type="email"
        what="email"
        inputText="Adres Email"
        placeholder="mail@przykład.pl"
        required="required"
        maxLength="50"
      />
      <Input
        type="password"
        what="password"
        inputText="Hasło"
        placeholder="••••••••"
        required="required"
        maxLength="255"
      />
      <Button
        buttonText="Zaloguj"
        formAction="?/signInEmail"
        width="w-full"
        color="blue"
      />
      <p class="text-center text-sm text-gray-500 mt-6">Nie masz konta?</p>
      <Input
        type="text"
        what="name"
        inputText="Nazwa konta"
        placeholder="Michael Jordan"
        required=""
        maxLength="50"
      />
      <Button buttonText="Zarejestruj" formAction="?/signUpEmail" />
    </form>

    {#if form?.message}
      <ErrorMessage message={form?.message ?? ""} />
    {/if}
  </div>
</div>
