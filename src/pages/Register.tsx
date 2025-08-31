import React, { useState } from 'react';
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBInput,
  MDBIcon,
  MDBCheckbox
} from 'mdb-react-ui-kit';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    repeatPassword: '',
    role: 1
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "role" ? Number(value) : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.repeatPassword) {
      alert("Passwords don't match!");
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/signup', {
        username: form.username,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        role: form.role // will be 1 or 2
      });

      console.log('Signup success:', response.data);
      alert("Signup successful!");
    } catch (err: any) {
      console.error('Signup error:', err.response || err);
      alert("Signup failed!");
    }
  };

  return (
      <MDBContainer fluid>
        <MDBCard className='text-black m-5' style={{ borderRadius: '25px' }}>
          <MDBCardBody>
            <MDBRow>
              <MDBCol md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center'>
                <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign Up</p>

                <form onSubmit={handleSubmit} className="w-100 px-4">
                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="user me-3" size='lg' />
                    <MDBInput label='Username' name="username" value={form.username} onChange={handleChange} type='text' className='w-100' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="id-card me-3" size='lg' />
                    <MDBInput label='First Name' name="firstName" value={form.firstName} onChange={handleChange} type='text' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="id-card me-3" size='lg' />
                    <MDBInput label='Last Name' name="lastName" value={form.lastName} onChange={handleChange} type='text' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="envelope me-3" size='lg' />
                    <MDBInput label='Email' name="email" value={form.email} onChange={handleChange} type='email' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="lock me-3" size='lg' />
                    <MDBInput label='Password' name="password" value={form.password} onChange={handleChange} type='password' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="key me-3" size='lg' />
                    <MDBInput label='Repeat Password' name="repeatPassword" value={form.repeatPassword} onChange={handleChange} type='password' required />
                  </div>

                  <div className="d-flex flex-row align-items-center mb-4">
                    <MDBIcon fas icon="user-shield me-3" size='lg' />
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="form-select"
                    >
                      <option value={1}>User</option>
                      <option value={2}>Admin</option>
                    </select>
                  </div>

                  <div className='mb-4'>
                    <MDBCheckbox name='flexCheck' id='flexCheckDefault' label='I agree to all statements in Terms of Service' required />
                  </div>

                  <MDBBtn type="submit" className='mb-4' size='lg'>Signup</MDBBtn>
                </form>
              </MDBCol>

              <MDBCol md='10' lg='6' className='order-1 order-lg-2 d-flex align-items-center'>
                <MDBCardImage
                    src='https://img.freepik.com/free-vector/hand-drawn-no-data-concept_52683-127823.jpg?semt=ais_hybrid&w=740&q=80'
                    alt='Lost and Found Illustration'
                    fluid
                />
              </MDBCol>
            </MDBRow>
          </MDBCardBody>
        </MDBCard>
      </MDBContainer>
  );
}

export default Register;
