
<input bind:value={project} />
<button onclick={click}> Dodaj </button>
<br/>
{project}

<ProjectList {projects}/>

<!--------------------------------------------------------------------------------------------------->
<script>
  import ProjectList from "#lib/components/ProjectList.svelte";

    let projects = $state(["CMS", "PAI", "Sieci"]);
    let project = $state("");
    const click=() =>{
        projects.push(project);
    }
</script>