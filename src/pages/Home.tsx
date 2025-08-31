import React from 'react';
import {
    MDBContainer,
    MDBInputGroup,
    MDBInput,
    MDBIcon,
    MDBBtn
} from 'mdb-react-ui-kit';

export default function Home() {
    return (
        <div
            className="flex flex-col items-center bg-white justify-start w-full min-h-screen p-4 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://img.freepik.com/free-vector/telecommuting-concept_23-2148489255.jpg?semt=ais_hybrid&w=740&q=80')",
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover'}}

        >

            <div className="w-full max-w-3xl mb-6">
                <MDBInputGroup>
                    <MDBInput label='Search' />
                    <MDBBtn rippleColor='light'>
                        <MDBIcon icon='search' />
                    </MDBBtn>
                </MDBInputGroup>
            </div>


            <MDBContainer fluid className="p-5 text-center bg-light-800 bg-opacity-75 rounded-lg shadow-lg mb-8 text-white">
                <h1 className="display-4 fw-bold text-4xl font-bold mb-4">Lost & Found Connect</h1>
                <p className="lead text-lg mx-auto w-75">
                </p>
            </MDBContainer>


            <div className="w-full max-w-4xl mx-auto my-5 p-4">
                <div
                    className="shadow-2-secondary rounded-lg mb-4 bg-cover bg-center text-black overflow-hidden"
                    style={{
                        backgroundImage:
                            "url('https://img.freepik.com/free-photo/lost-bag-airport-terminal-travel-problems-luggage-concept_53876-143508.jpg')",
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: 'cover'
                    }}
                >
                    <div className="p-5 bg-light bg-opacity-25 rounded-lg">
                        <h3 className="mb-4 text-center text-2xl font-semibold">About the App</h3>
                        <p className="text-base mb-4">
                            <strong>Lost & Found Connect</strong> is a simple and secure platform designed to help individuals and institutions manage lost and found items efficiently. Whether you’ve misplaced something or discovered an unattended item, this platform helps connect the right items with the right people.
                        </p>
                    </div>
                </div>


                <div className="shadow-sm bg-gray-800 bg-opacity-10 text-black rounded-lg">
                    <div className="p-4">
                        <h4 className="mt-5 mb-3 text-xl font-semibold">How to Use</h4>
                        <ol className="list-decimal list-inside space-y-2">
                            <li>
                                <strong>Create an Account or Log In:</strong> Access your personalized dashboard by logging in.
                            </li>
                            <li>
                                <strong>Report or View Items:</strong> Once logged in, you can report a lost/found item or browse others.
                            </li>
                            <li>
                                <strong>Track Status:</strong> Keep track of your reported items and claims in real-time.
                            </li>
                            <li>
                                <strong>Communicate Securely:</strong> Use the built-in messaging features to contact other users regarding items.
                            </li>
                        </ol>

                        <p className="mt-4 text-base">
                            This system is built to provide transparency and community support in reuniting people with their lost possessions.
                        </p>
                    </div>
                </div>
            </div>


            <footer className="text-center p-4 bg-gray-900 bg-opacity-75 text-white w-full mt-auto">
                © {new Date().getFullYear()} Lost & Found Connect — All rights reserved.
            </footer>
        </div>
    );
}
