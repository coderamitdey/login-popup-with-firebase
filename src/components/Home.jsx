import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();
githubProvider.addScope("user:email");

const Home = () => {
  const [user, setUser] = useState(null);

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGithubSignIn = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        console.log(result.user);
        const loggedInUser = result.user;
        if (!loggedInUser.email) {
          if (loggedInUser.providerData) {
            const gitProvider = loggedInUser.providerData.find(
              (p) => p.providerId === "github.com"
            );

            if (gitProvider && gitProvider.email) {
              loggedInUser.email = gitProvider.email;
            }
          }
        }
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("Sign out done");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h2>This is home</h2>

      {user ? (
        <button onClick={handleSignOut}>Sign Out</button>
      ) : (
        <div>
          <div>
            <button onClick={handleGoogleSignIn}>Sign in with Google</button>
            <button onClick={handleGithubSignIn}>Sign in with GitHub</button>
          </div>
        </div>
      )}

      {user && (
        <div>
          <h3>Name: {user.displayName}</h3>
          <h3>Email: {user.email}</h3>
          {user.photoURL ? (
            <img src={user.photoURL} alt="" />
          ) : (
            <p>No photo available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
