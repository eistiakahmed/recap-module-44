import useInputField from "../../Hook/UseInputField/useInputField";

const HookField = () => {
  
  const [name, nameOnChange] = useInputField('');
  const [email, emailOnChange] = useInputField("");

  const handleSubmit = e => { 
    e.preventDefault();
    console.log("submit", name, email )
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" onChange={nameOnChange} defaultValue={name}/>
        <br />
        <input type="email" name="" placeholder="Email" onChange={emailOnChange} defaultValue={email}/>
        <br />
        <input type="submit" value="Submit " />
      </form>
    </div>
  );
};

export default HookField;