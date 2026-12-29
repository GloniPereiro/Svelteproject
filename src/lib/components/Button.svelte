<script lang="ts">
  const { buttonText, formAction, color = "blue", width = "" } = $props();
  const colors: Record<string, string> = {
    blue: "focus:ring-blue-500 bg-blue-500 hover:bg-blue-600 text-white",
    gray: "focus:ring-indigo-500 bg-gray-300 text-gray-700 hover:bg-gray-200",
    red: "focus:ring-red-500 bg-red-600 hover:bg-red-700 text-white",
    white:
      "focus:ring-red-500 500 border border-gray-300 bg-white text-gray-800 hover hover:bg-gray-100",
  };
</script>

<button
  formaction={formAction}
  class="{width} {colors[
    color
  ]}  py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-opacity-50 transition duration-200"
>
  {buttonText}
</button>
