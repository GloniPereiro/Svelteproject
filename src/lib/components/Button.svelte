<script>
  const { buttonText, formAction, color = "blue", width = "" } = $props();
  const colors = {
    blue: "focus:ring-blue-500 bg-blue-500 hover:bg-blue-600 text-white",
    gray: "focus:ring-indigo-500 bg-white text-gray-700 hover:bg-gray-50",
    red: "focus:ring-red-500 bg-red-600 hover:bg-red-700 text-white",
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
