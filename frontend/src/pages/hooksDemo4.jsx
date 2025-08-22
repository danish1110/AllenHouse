
function HookDemo4()
{
  const d = {email:'demo@mail.com',gender:'Male'}
  return(
    <>
      <h1>Hook Demo 4</h1>
      <CompA name="Virat" age='45'  />

      <CompA userData={d}  />
    </>
  )
}

function CompA(props)
{
  console.log(props);
  
  return(
    <>
        <h3>Comp A</h3>
        <p>
          
        </p>

    </>
  )
}


export default HookDemo4