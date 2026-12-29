<script>
  const {
    type,
    what,
    inputText,
    placeholder = "",
    required,
    maxLength,
    value = "",
  } = $props();
</script>

<div>
  <label for={what} class="block text-sm font-medium text-gray-700 mb-1">
    {inputText}
  </label>
  <input
    {type}
    id={what}
    name={what}
    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    {placeholder}
    {required}
    maxlength={maxLength}
    {value}
  />
</div>
