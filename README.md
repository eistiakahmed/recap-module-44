## Form Data Collect Systems

1. e.target.[name of the input field].value
## const SimpleForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(event.target.name.value);
    console.log(event.target.email.value);
    console.log(event.target.password.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter your name" />
        <br />
        <input type="email" name="email" placeholder="Enter your Email" />
        <br />
        <input type="password" name="password" placeholder="Enter Your Pass To Hack your Brain Power" />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default SimpleForm;

=================================================================================

2. use form action and formData in the action handler. formData.get("name of the input field")

## const FormAction = () => {
  const handleFormAction = (formData) => { 
    console.log(formData.get('name'))
    console.log(formData.get('email'))
  }
  return (
    <div>
      <form action={handleFormAction}>
         <input type="text" name="name" placeholder="Name"/> 
         <br />
         <input type="email" name="email" placeholder="Email"/>
         <br />
         <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default FormAction;

=================================================================================
3. Controlled component .one per each field.use state on change of the field. useful to dynamically handle error.

## import React, { useState } from 'react';

 const ControlField = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('submitted');

    //! when click submit btn alert show 
    if(password.length< 6){ 
      setError("6 characters or longer password needed!!")
    }else{
      setError("")
    }
  };

  const handlePasswordOnChange = (event) => {
    console.log(event.target.value);
    setPassword(event.target.value);
    //!  when typing show this alert 
    // if(password.length < 6){
    //   setError("Password must be 6 Characters or Longer")
    // }else{
    //   setError("")
    // }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" id="" placeholder="Email" required />
        <br />
        <input
          type="password"
          onChange={handlePasswordOnChange}
          defaultValue={password}
          placeholder="Password"
          required
        />
        <br />
        <input type="submit" value="submit" />
      </form>
      <p style={{color: "red"}}>
        <small>{error}</small>
      </p>
    </div>
  );
};

export default ControlField;

=================================================================================
3. (Alternative) Handle all controlled field on one state object
 

 * const [formData, setFormData] = useState({ 
 * name: "",
 * password: "",
 * phone: "",
 * });
=================================================================================
 4. uncontrolled using useRef

 ## import React, { useRef } from 'react';

* const UncontrolledField = () => {

 * const emailRef = useRef("");
 *  const passwordRef = useRef("");

 * const handleSubmit = (event) => { 
     event.preventDefault();
     const email = emailRef.current.value
     const password = passwordRef.current.value
     console.log(email, password)
  }

  // useRef() 
  return (
    <div>
      <form onSubmit={handleSubmit}> 
        <input ref={emailRef} type="email" name="" />
        <br />
        <input ref={passwordRef} type="password" name="" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default UncontrolledField;

=================================================================================


5. Hook Form by using Custom Hook



### 1. to fetch data
### 2. to keep track of weather the user is online, or 
### 3. to connect to a chat room 



// context API Learn today ==> 