import React, { useState } from 'react';

const ControlField = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(name, email, password);

    //! when click submit btn alert show
    if (password.length < 6) {
      setError('6 characters or longer password needed!!');
    } else {
      setError('');
    }
  };

  const handleNameOnChange = (e) => {
    e.preventDefault();
    setName(e.target.value);
    console.log(e.target.value);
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

  const handleEmail = (event) => {
    event.preventDefault();
    console.log(event.target.value);
    setEmail(event.target.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleNameOnChange} name="name" placeholder='Name' defaultValue={name} />
        <br />
        <input
          type="email"
          name="email"
          onChange={handleEmail}
          defaultValue={email}
          placeholder="Email"
          required
        />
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
      <p style={{ color: 'red' }}>
        <small>{error}</small>
      </p>
    </div>
  );
};

export default ControlField;
