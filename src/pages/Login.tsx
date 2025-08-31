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
  MDBIcon
} from 'mdb-react-ui-kit';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

function Login() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
          'http://localhost:8075/lostandfound/api/v1/auth/signin',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
          }
      );

      if (response.ok) {
        let data: any = null;

        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          data = await response.json();
        } else {
          const text = await response.text();
          console.log("Backend returned plain text:", text);
          data = { message: text };
        }

        console.log("Login response:", data);


        if (data?.token) {
          localStorage.setItem("token", data.token);
        }


        setUser({
          id: data.id || data.user?.id || null,
          name: data.name || data.user?.name || username,
          email: data.email || data.user?.email || "",
        });

        navigate("/UserDashboard");
      } else {
        const errorText = await response.text();
        console.error("Login failed:", errorText);
        setError("Invalid username or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Login failed. Please try again.");
    }
  };


  return (
      <MDBContainer fluid>
        <MDBCard className='text-black m-5' style={{ borderRadius: '25px' }}>
          <MDBCardBody>
            <MDBRow>
              <MDBCol
                  md='10'
                  lg='6'
                  className='order-2 order-lg-1 d-flex flex-column align-items-center'
              >
                <p className='text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4'>
                  Login
                </p>

                <form onSubmit={handleLogin} className='w-75'>
                  <div className='d-flex flex-row align-items-center mb-4'>
                    <MDBIcon fas icon='user me-3' size='lg' />
                    <MDBInput
                        label='Username'
                        id='form1'
                        type='text'
                        className='w-100'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                  </div>

                  <div className='d-flex flex-row align-items-center mb-4'>
                    <MDBIcon fas icon='lock me-3' size='lg' />
                    <MDBInput
                        label='Password'
                        id='form2'
                        type='password'
                        className='w-100'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                  </div>

                  {error && <p className='text-danger mb-3'>{error}</p>}

                  <MDBBtn type='submit' className='mb-4' size='lg'>
                    Login
                  </MDBBtn>
                </form>

                <p className='small mb-4 pb-lg-2'>
                  <a className='text-muted' href='#!'>
                    Forgot password?
                  </a>
                </p>
                <p>
                  Don't have an account?{' '}
                  <a href='#!' className='link-info'>
                    Register here
                  </a>
                </p>
              </MDBCol>


              <MDBCol
                  md='10'
                  lg='6'
                  className='order-1 order-lg-2 d-flex align-items-center'
              >
                <MDBCardImage
                    src='https://img.freepik.com/free-vector/hand-drawn-no-data-concept_52683-127818.jpg?semt=ais_hybrid&w=740'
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

export default Login;
